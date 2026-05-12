// =========================================================================
// POST /api/admin/api-tester — server-side proxy for the API Tester UI.
// =========================================================================
//
// Why this exists (2026-05-12):
//   The /admin/api-tester page lets engineering/QA fire an arbitrary
//   HTTP request at any URL. A direct fetch from the browser would hit
//   CORS on most real targets, defeating the point. This route takes
//   the request shape from the UI, performs the fetch SERVER-SIDE, and
//   returns the response (status, headers, body, timing) for display.
//
// Why host-gated (same rule as the page):
//   The UI is hidden outside localhost / *.vercel.app, but the API
//   route is independently reachable — if we did not gate it, anyone
//   could POST here on the production hostname and use our server as
//   an open HTTP forwarder. Apply the same allow-list at the handler
//   so the proxy is only callable from environments where we accept
//   the risk.
//
// Why no auth beyond the host gate:
//   Mirrors the rest of /admin/* today. A real auth gate should land
//   before this ever sits behind a public URL.
//
// Request body shape (validated below):
//   {
//     url: string;                              // required, http(s) only
//     method?: string;                          // default "GET"
//     headers?: Record<string, string>;         // optional
//     body?: string | null;                     // raw string, optional
//     attachAuthToken?: boolean;                // inject NEXT_PUBLIC_API_KEY
//                                                  as `x-auth-token`
//     timeoutMs?: number;                       // default 30_000, max 60_000
//   }
//
// Response shape:
//   {
//     ok: true,
//     status: number,
//     statusText: string,
//     headers: Record<string, string>,
//     body: string,            // raw text — UI decides how to render
//     contentType: string | null,
//     durationMs: number,
//     finalUrl: string,        // after redirects
//   }
//   or
//   { ok: false, error: string, durationMs?: number }

import { NextRequest, NextResponse } from "next/server";
import { headers as nextHeaders } from "next/headers";

// -------------------------------------------------------------------------
// Host gate — copy of the rule in /admin/api-tester/page.tsx.
// Duplicated by design (see page.tsx for the "centralize later" note).
// -------------------------------------------------------------------------
function isAllowedHost(host: string | null): boolean {
  if (!host) return false;
  const lower = host.toLowerCase();
  if (
    lower.startsWith("localhost") ||
    lower.startsWith("127.0.0.1") ||
    lower.startsWith("0.0.0.0")
  ) {
    return true;
  }
  if (lower.endsWith(".vercel.app")) {
    return true;
  }
  return false;
}

// -------------------------------------------------------------------------
// Methods the proxy is willing to forward. Same set as the UI dropdown.
// Deliberately whitelisted so we never forward something exotic the
// runtime might mishandle (e.g. CONNECT, TRACE).
// -------------------------------------------------------------------------
const ALLOWED_METHODS = new Set([
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
]);

// Hop-by-hop / control headers we refuse to forward from the user's input
// to the upstream. Most of these are managed by fetch itself, and letting
// the caller override them either does nothing or breaks the request in
// confusing ways. Lower-cased for case-insensitive comparison.
const FORBIDDEN_FORWARD_HEADERS = new Set([
  "host",
  "connection",
  "content-length",
  "transfer-encoding",
  "upgrade",
  "expect",
  "te",
  "trailer",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
]);

// Hard cap on the response body we'll send back to the UI. Big binary
// downloads (images, PDFs) would blow up the JSON payload and crash the
// UI. 2 MB is generous for any sane API response; anything larger gets
// truncated with a marker so the user sees what happened.
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;

// Cap on per-request timeout. The UI default is 30s; we'll honor up to
// 60s but never longer — Vercel's serverless function ceiling will hit
// us first anyway, but enforce explicitly so a malformed body can't
// stall the proxy.
const MAX_TIMEOUT_MS = 60_000;

// Narrow `unknown` shapes to typed accessors. Kept inline (no zod)
// because the body is small and the validation rules are obvious.
// Form field entry — wire shape for multipart/form-data and
// x-www-form-urlencoded bodies. The UI ships these as a JSON array
// so we can serialize through the JSON-only proxy boundary; the
// server reconstructs the real FormData / URLSearchParams.
type FormField = { key: string; value: string };

type ProxyRequest = {
  url: string;
  method: string;
  headers: Record<string, string>;
  // Body source depends on bodyMode:
  //   "json" | "raw"          → `body` (string) is used
  //   "form-data" | "url-encoded" → `formFields` (array) is used
  body: string | null;
  formFields: FormField[];
  attachAuthToken: boolean;
  // When true, the URL field is treated as a path (e.g. "/api/v1/foo")
  // and joined with `NEXT_PUBLIC_LOCAL_BASE_URL` from the env. When
  // false (default), the URL must already be absolute. See
  // `joinBaseAndPath()` for the joining rules.
  prependBaseUrl: boolean;
  // Body mode — tells the proxy how to encode the outgoing body.
  //   "json" (default): take `body` verbatim, auto-inject
  //     `Content-Type: application/json` if the user did not set one.
  //     Fixes the "I typed JSON but got 500" footgun (default
  //     fetch sends as text/plain, which most backends reject).
  //   "form-data": build a FormData from `formFields` and let fetch
  //     set the multipart Content-Type WITH boundary. We do NOT
  //     inject Content-Type here — a user-supplied one would break
  //     the boundary, so we also drop any user-set Content-Type in
  //     this mode (with a note in the response would be nice but
  //     it's silent for now).
  //   "url-encoded": build a URLSearchParams from `formFields`,
  //     stringify, and auto-inject `application/x-www-form-urlencoded`.
  //   "raw": forward `body` verbatim, inject nothing. The user is
  //     responsible for Content-Type.
  bodyMode: "json" | "form-data" | "url-encoded" | "raw";
  timeoutMs: number;
};

// Set of bodyMode values the proxy accepts. Used both for validation
// and to keep the discriminant centralized.
const ALLOWED_BODY_MODES = new Set([
  "json",
  "form-data",
  "url-encoded",
  "raw",
]);

// Join a base URL (from env) with a user-supplied path. We do this
// manually instead of `new URL(path, base)` because:
//   - URL() drops the base's path when the second arg starts with "/"
//     (e.g. new URL("/v1/foo", "https://api.example.com/api") yields
//     "https://api.example.com/v1/foo", losing "/api"). Editorial /
//     QA often expect the base's path to be preserved.
//   - We want predictable single-slash boundaries without surprises.
// Result: exactly one "/" between the base (sans trailing slash) and
// the path (with leading slash forced).
function joinBaseAndPath(base: string, path: string): string {
  const trimmedBase = base.replace(/\/+$/, "");
  // Path may be "", "/", "foo", "/foo", "?x=1", etc. Anything that
  // doesn't start with "/" or "?" gets a "/" prepended so the join
  // always produces a well-formed URL.
  let suffix = path;
  if (!suffix) suffix = "/";
  else if (!suffix.startsWith("/") && !suffix.startsWith("?")) suffix = "/" + suffix;
  return trimmedBase + suffix;
}

// Parse + validate the incoming JSON body. Returns either the typed
// request or a NextResponse 400. Caller branches on `result instanceof
// NextResponse` to short-circuit on validation failure.
async function parseRequest(
  request: NextRequest,
): Promise<ProxyRequest | NextResponse> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }
  if (!raw || typeof raw !== "object") {
    return NextResponse.json(
      { ok: false, error: "Request body must be a JSON object." },
      { status: 400 },
    );
  }
  const obj = raw as Record<string, unknown>;

  // url — required. Must resolve to an http/https absolute URL, but
  // the user is allowed to supply a path-only value (e.g. "/api/v1/foo")
  // when `prependBaseUrl` is on. We let URL() do the heavy lifting on
  // format validation; the protocol check is what stops a caller from
  // probing `file://` or `ftp://` on the server.
  if (typeof obj.url !== "string" || obj.url.trim() === "") {
    return NextResponse.json(
      { ok: false, error: "Field `url` is required." },
      { status: 400 },
    );
  }
  const prependBaseUrl = obj.prependBaseUrl === true;
  // Compute the effective absolute URL string before parsing. When
  // `prependBaseUrl` is on AND the user did NOT type an absolute URL,
  // join with NEXT_PUBLIC_LOCAL_BASE_URL. Absolute URLs pass through
  // untouched even when the flag is on — least-surprise wins over
  // forcing a join that would mangle the user's input.
  const userUrlRaw = obj.url.trim();
  const userUrlLooksAbsolute = /^https?:\/\//i.test(userUrlRaw);
  let effectiveUrlString = userUrlRaw;
  if (prependBaseUrl && !userUrlLooksAbsolute) {
    const base = process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
    if (!base) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Cannot prepend base URL — NEXT_PUBLIC_LOCAL_BASE_URL is not set on the server.",
        },
        { status: 400 },
      );
    }
    effectiveUrlString = joinBaseAndPath(base, userUrlRaw);
  }
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(effectiveUrlString);
  } catch {
    return NextResponse.json(
      { ok: false, error: `Invalid URL: ${effectiveUrlString}` },
      { status: 400 },
    );
  }
  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    return NextResponse.json(
      { ok: false, error: "Only http and https URLs are allowed." },
      { status: 400 },
    );
  }

  // method — default GET; uppercase + whitelist.
  const methodRaw =
    typeof obj.method === "string" && obj.method.trim()
      ? obj.method.trim().toUpperCase()
      : "GET";
  if (!ALLOWED_METHODS.has(methodRaw)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Method ${methodRaw} is not allowed.`,
        allowedMethods: [...ALLOWED_METHODS],
      },
      { status: 400 },
    );
  }

  // headers — optional object of string→string. We coerce values to
  // string in case the UI ever sends numbers; null/undefined entries
  // are dropped. Forbidden headers are filtered later (so we can
  // still log them if needed).
  const headers: Record<string, string> = {};
  if (obj.headers && typeof obj.headers === "object") {
    for (const [k, v] of Object.entries(obj.headers as Record<string, unknown>)) {
      if (typeof k !== "string" || k.trim() === "") continue;
      if (v === null || v === undefined) continue;
      headers[k.trim()] = String(v);
    }
  }

  // body — string or null. We do NOT auto-parse JSON; the user types
  // whatever they want into the textarea and we forward it verbatim.
  // For GET/HEAD/OPTIONS the body is ignored by fetch anyway.
  const body =
    typeof obj.body === "string" && obj.body.length > 0 ? obj.body : null;

  // attachAuthToken — when true, inject `x-auth-token: NEXT_PUBLIC_API_KEY`
  // so the user doesn't have to copy/paste the env var. Convenience only;
  // does nothing if the env var is unset.
  const attachAuthToken = obj.attachAuthToken === true;

  // bodyMode — JSON is the default; unknown values collapse back to
  // JSON so a malformed UI never accidentally turns off the
  // Content-Type helper.
  const bodyModeCandidate =
    typeof obj.bodyMode === "string" ? obj.bodyMode : "json";
  const bodyMode = (
    ALLOWED_BODY_MODES.has(bodyModeCandidate) ? bodyModeCandidate : "json"
  ) as ProxyRequest["bodyMode"];

  // formFields — only meaningful for form-data / url-encoded modes,
  // but we validate unconditionally so a stale UI state doesn't blow
  // up the request. Each entry must have a non-empty `key`; rows
  // with empty keys are dropped silently (matches the UI's "ghost
  // row" pattern that leaves a blank row at the bottom for fast
  // appending).
  const formFields: FormField[] = [];
  if (Array.isArray(obj.formFields)) {
    for (const raw of obj.formFields) {
      if (!raw || typeof raw !== "object") continue;
      const r = raw as Record<string, unknown>;
      const k = typeof r.key === "string" ? r.key.trim() : "";
      if (!k) continue;
      const v = r.value == null ? "" : String(r.value);
      formFields.push({ key: k, value: v });
    }
  }

  // timeoutMs — clamp to [1_000, MAX_TIMEOUT_MS]. Anything else gets
  // the 30s default. We clamp the LOWER bound too so a user can't
  // accidentally configure a 0ms timeout that AbortController fires
  // before fetch even starts.
  let timeoutMs = 30_000;
  if (typeof obj.timeoutMs === "number" && Number.isFinite(obj.timeoutMs)) {
    timeoutMs = Math.min(MAX_TIMEOUT_MS, Math.max(1_000, Math.floor(obj.timeoutMs)));
  }

  return {
    url: parsedUrl.toString(),
    method: methodRaw,
    headers,
    body,
    formFields,
    attachAuthToken,
    prependBaseUrl,
    bodyMode,
    timeoutMs,
  };
}

// Build the outgoing headers object for the upstream fetch.
// Strips forbidden hop-by-hop headers and (optionally) injects
// x-auth-token from the env. Returns a plain object so the UI can
// also see exactly what we sent if we ever want to echo it back.
function buildOutgoingHeaders(req: ProxyRequest): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(req.headers)) {
    if (FORBIDDEN_FORWARD_HEADERS.has(k.toLowerCase())) continue;
    out[k] = v;
  }
  if (req.attachAuthToken) {
    const token = process.env.NEXT_PUBLIC_API_KEY;
    if (token) {
      // Don't overwrite an explicit user-supplied token — they may
      // be intentionally testing with a different one.
      const userHasToken = Object.keys(out).some(
        (k) => k.toLowerCase() === "x-auth-token",
      );
      if (!userHasToken) out["x-auth-token"] = token;
    }
  }
  // Body-mode-driven Content-Type handling. The rule per mode:
  //   json         → inject `application/json` if user didn't set one
  //                  (only when a non-empty body is being sent)
  //   form-data    → DROP any user-set Content-Type and inject nothing;
  //                  fetch sets `multipart/form-data; boundary=...`
  //                  itself when handed a FormData body. A stray
  //                  user Content-Type would break the boundary.
  //   url-encoded  → inject `application/x-www-form-urlencoded` if
  //                  user didn't set one
  //   raw          → leave the user's headers alone
  const userContentTypeKey = Object.keys(out).find(
    (k) => k.toLowerCase() === "content-type",
  );
  const userHasContentType = userContentTypeKey !== undefined;
  if (req.bodyMode === "json" && req.body) {
    if (!userHasContentType) out["Content-Type"] = "application/json";
  } else if (req.bodyMode === "form-data") {
    // Strip whatever the user set; fetch will install the right
    // multipart Content-Type with boundary based on the FormData body.
    if (userContentTypeKey) delete out[userContentTypeKey];
  } else if (req.bodyMode === "url-encoded" && req.formFields.length > 0) {
    if (!userHasContentType) {
      out["Content-Type"] = "application/x-www-form-urlencoded";
    }
  }
  return out;
}

// Build the outgoing fetch body based on bodyMode. Returns either a
// string (json/raw/url-encoded) or a FormData (form-data). Returns
// undefined when the method doesn't accept a body OR there's nothing
// to send.
function buildOutgoingBody(req: ProxyRequest): BodyInit | undefined {
  if (req.method === "GET" || req.method === "HEAD") return undefined;
  switch (req.bodyMode) {
    case "json":
    case "raw":
      return req.body ?? undefined;
    case "form-data": {
      if (req.formFields.length === 0) return undefined;
      const fd = new FormData();
      for (const f of req.formFields) fd.append(f.key, f.value);
      return fd;
    }
    case "url-encoded": {
      if (req.formFields.length === 0) return undefined;
      const usp = new URLSearchParams();
      for (const f of req.formFields) usp.append(f.key, f.value);
      return usp.toString();
    }
  }
}

// =========================================================================
// POST handler.
// =========================================================================
export async function POST(request: NextRequest) {
  // -----------------------------------------------------------------------
  // Host gate — see /admin/api-tester/page.tsx for the full reasoning.
  // The proxy must be independently gated; the page gate alone won't
  // protect a route that's discoverable by URL.
  // -----------------------------------------------------------------------
  const headerList = await nextHeaders();
  const host = headerList.get("host");
  const forwardedHost = headerList.get("x-forwarded-host");
  if (!isAllowedHost(host) && !isAllowedHost(forwardedHost)) {
    // Match the page behavior — 404 from production so the route looks
    // like it doesn't exist, rather than 401/403 which advertises that
    // *something* is there.
    return new NextResponse("Not Found", { status: 404 });
  }

  // -----------------------------------------------------------------------
  // Validate + normalize the request body.
  // -----------------------------------------------------------------------
  const parsed = await parseRequest(request);
  if (parsed instanceof NextResponse) return parsed;

  // -----------------------------------------------------------------------
  // Forward the request. Wrap fetch in AbortController so the configured
  // timeout actually fires (fetch has no built-in timeout).
  // -----------------------------------------------------------------------
  const outgoingHeaders = buildOutgoingHeaders(parsed);
  const controller = new AbortController();
  const timeoutHandle = setTimeout(() => controller.abort(), parsed.timeoutMs);
  const startedAt = Date.now();

  let upstream: Response;
  try {
    upstream = await fetch(parsed.url, {
      method: parsed.method,
      headers: outgoingHeaders,
      // Body construction is bodyMode-dependent (string for
      // json/raw/url-encoded, FormData for form-data). See
      // `buildOutgoingBody` for the per-mode rules.
      body: buildOutgoingBody(parsed),
      // Don't auto-follow infinitely — fetch defaults to following
      // redirects, which is what users expect from a Postman-like
      // tool. Leaving the default in place keeps the UI simple.
      redirect: "follow",
      signal: controller.signal,
      // Never use Next.js's data cache here — the user is debugging
      // and would be very surprised to see stale data from a previous
      // tester invocation.
      cache: "no-store",
    });
  } catch (err) {
    clearTimeout(timeoutHandle);
    const durationMs = Date.now() - startedAt;
    // AbortError → timeout. Anything else is a network / DNS / TLS
    // failure. Surface the message verbatim so the user can diagnose.
    const aborted =
      err instanceof Error &&
      (err.name === "AbortError" || err.message.includes("aborted"));
    return NextResponse.json(
      {
        ok: false,
        error: aborted
          ? `Request timed out after ${parsed.timeoutMs}ms`
          : err instanceof Error
            ? err.message
            : "Unknown network error",
        durationMs,
      },
      { status: 200 }, // 200 because the PROXY succeeded — the upstream failed.
    );
  }
  clearTimeout(timeoutHandle);
  const durationMs = Date.now() - startedAt;

  // -----------------------------------------------------------------------
  // Read the response body. Cap at MAX_RESPONSE_BYTES; if larger, we
  // stop reading and mark the result as truncated so the UI can warn.
  //
  // We read as ArrayBuffer first, then decode as UTF-8 text. Binary
  // responses come out as gibberish but that's acceptable — the user
  // can see the content-type and infer it's binary.
  // -----------------------------------------------------------------------
  let bodyText = "";
  let truncated = false;
  try {
    const reader = upstream.body?.getReader();
    if (reader) {
      const chunks: Uint8Array[] = [];
      let total = 0;
      // Stream until EOF or cap hit. The cap path is rare; most APIs
      // return well under 2 MB.
      // Disable eslint no-constant-condition — the loop exits via break.
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        if (!value) continue;
        if (total + value.byteLength > MAX_RESPONSE_BYTES) {
          // Take only what fits, mark truncated, stop reading.
          const remaining = MAX_RESPONSE_BYTES - total;
          if (remaining > 0) chunks.push(value.subarray(0, remaining));
          truncated = true;
          // cancel() releases the upstream connection promptly.
          await reader.cancel();
          break;
        }
        chunks.push(value);
        total += value.byteLength;
      }
      // Concatenate + decode as UTF-8. TextDecoder handles invalid
      // bytes by replacing them with U+FFFD, which is fine for a
      // debug tool.
      const merged = new Uint8Array(total + (truncated ? 0 : 0));
      let offset = 0;
      for (const c of chunks) {
        merged.set(c, offset);
        offset += c.byteLength;
      }
      bodyText = new TextDecoder("utf-8", { fatal: false }).decode(merged);
    } else {
      // Some runtimes return null body for HEAD/204 — handle gracefully.
      bodyText = "";
    }
  } catch (err) {
    // Reading the body can fail mid-stream (connection reset, etc.).
    // Surface what we got plus the read error.
    bodyText = `[proxy: error while reading response body — ${
      err instanceof Error ? err.message : String(err)
    }]`;
  }

  // Flatten response headers to a plain object. fetch's Headers
  // iterates as [name, value] in lowercase-name form, which is what
  // the UI wants for case-insensitive lookup.
  const responseHeaders: Record<string, string> = {};
  upstream.headers.forEach((value, key) => {
    responseHeaders[key] = value;
  });

  return NextResponse.json({
    ok: true,
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
    body: bodyText,
    truncated,
    contentType: upstream.headers.get("content-type"),
    durationMs,
    finalUrl: upstream.url,
  });
}
