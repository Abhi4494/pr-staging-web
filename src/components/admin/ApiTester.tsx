// =========================================================================
// ApiTester — Postman-style request/response UI for /admin/api-tester.
// =========================================================================
//
// Why client component:
//   The entire surface is interactive — URL/method/headers/body inputs,
//   a send button, and a response panel with switchable tabs. Kept as a
//   single leaf so the parent server page can stay static-renderable
//   and we only ship JS for the form itself.
//
// What it does:
//   1. Collects URL, method, headers (key/value rows), and body from
//      the user.
//   2. POSTs the request shape to /api/admin/api-tester, our server-
//      side proxy (built specifically so CORS doesn't block testing
//      arbitrary URLs — same trick Postman uses by virtue of being
//      a native client).
//   3. Renders the proxy's response: status, duration, headers, body.
//      Body is pretty-printed when content-type looks like JSON;
//      otherwise rendered as raw text in a <pre>.
//
// Why no fancy state library:
//   This is a single-screen form with maybe 200 lines of state. useState
//   + a single useCallback for send() keeps the component readable and
//   avoids dragging Redux/Zustand into a tool that maybe a half-dozen
//   people will ever touch.
//
// Why we don't auto-format / validate the body:
//   The user is debugging. They might want to send deliberately
//   malformed JSON to see how an endpoint reacts. Auto-formatting
//   would fight them. We expose a "Format JSON" button as opt-in
//   instead.

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

// -------------------------------------------------------------------------
// Shape of a single header row in the UI. We keep an `id` per row so React
// can key the list reliably even when keys/values are edited or rows are
// reordered (mostly future-proofing — we don't reorder today).
// -------------------------------------------------------------------------
type HeaderRow = { id: string; key: string; value: string };

// HTTP methods the dropdown offers. Mirrors the proxy's ALLOWED_METHODS
// list — keep them in sync if either side changes.
const METHODS = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
] as const;
type Method = (typeof METHODS)[number];

// Shape returned by POST /api/admin/api-tester. Mirror of the
// NextResponse JSON in `src/app/api/admin/api-tester/route.ts`.
// We model success and error as a discriminated union so TS can narrow.
type ProxySuccess = {
  ok: true;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: string;
  truncated: boolean;
  contentType: string | null;
  durationMs: number;
  finalUrl: string;
};
type ProxyError = {
  ok: false;
  error: string;
  durationMs?: number;
};
type ProxyResponse = ProxySuccess | ProxyError;

// Stable id generator — Math.random is fine for UI keys (we don't
// persist these IDs or use them for anything security-sensitive).
function genId(): string {
  return Math.random().toString(36).slice(2, 10);
}

// Convert the rows array to the object the proxy expects. Empty-key
// rows are dropped silently — the UI leaves a blank row at the bottom
// to make adding new headers fast, and we don't want that ghost row
// turning into a `"": ""` header on the wire.
function rowsToObject(rows: HeaderRow[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const r of rows) {
    const k = r.key.trim();
    if (!k) continue;
    out[k] = r.value;
  }
  return out;
}

// Best-effort JSON pretty-print. Returns the original string on parse
// failure so the user can see exactly what came back. Used both for
// the response body display and the "Format JSON" button.
function tryPrettyJson(input: string): string {
  if (!input) return input;
  try {
    const parsed = JSON.parse(input);
    return JSON.stringify(parsed, null, 2);
  } catch {
    return input;
  }
}

// -------------------------------------------------------------------------
// JSON syntax highlighting for the response body.
// -------------------------------------------------------------------------
//
// Why we have our own tokenizer (not a library):
//   Pulling in a full syntax-highlighter (Prism / highlight.js / Shiki)
//   would ship 30-100 KB of JS for a tool that maybe a half-dozen
//   internal users will ever open. Our JSON shape is fixed and the
//   output of JSON.stringify(_, null, 2) is structurally predictable,
//   so a 30-line regex tokenizer covers everything we need.
//
// Token kinds emitted:
//   - "key"     — quoted string immediately followed by `:` (object key)
//   - "string"  — any other quoted string (object value, array element)
//   - "number"  — JSON numbers, including exponents
//   - "boolean" — literal `true` / `false`
//   - "null"    — literal `null`
//   - "punct"   — everything else (braces, brackets, commas, colons,
//                 whitespace, indentation). Rendered in the default body
//                 colour so structure stays visible without dominating.
//
// Design notes:
//   - The regex deliberately matches `"foo":` as ONE chunk so we can
//     tell key from value (no need for a stateful parser). We then
//     split that chunk so the trailing colon renders as punctuation —
//     keeps the colour scheme clean.
//   - Whitespace and structural tokens are picked up by the slice
//     between matches (the "fallthrough"), tagged "punct". This means
//     indentation, newlines, commas, braces, brackets all stay grouped
//     in single spans — no per-character span overhead.
//   - Strings inside the input have already passed through
//     JSON.stringify on our side OR are raw upstream output. Either
//     way they're valid JSON literal syntax, so the regex doesn't
//     need to handle weird control characters specially — the
//     `\\.|[^"\\]` alternation already covers escape sequences.
// -------------------------------------------------------------------------
type JsonTokenClass =
  | "key"
  | "string"
  | "number"
  | "boolean"
  | "null"
  | "punct";
type JsonToken = { text: string; cls: JsonTokenClass };

function tokenizeJson(json: string): JsonToken[] {
  const out: JsonToken[] = [];

  // Matches in order of preference:
  //   1. A quoted string optionally followed by `:` (key OR string value)
  //   2. A boolean / null literal
  //   3. A number (integer/decimal/exponent)
  // Everything in between matches is treated as "punct".
  const re =
    /("(?:\\.|[^"\\])*"(\s*:)?)|(\btrue\b|\bfalse\b|\bnull\b)|(-?\d+(?:\.\d+)?(?:[eE][+\-]?\d+)?)/g;

  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(json)) !== null) {
    // Flush any preceding plain text (whitespace, braces, brackets,
    // commas) as a single punct token. Grouping is fine — these
    // characters all want the same colour.
    if (m.index > last) {
      out.push({ text: json.slice(last, m.index), cls: "punct" });
    }
    const match = m[0];

    if (m[1]) {
      // Quoted string. If it ended with `:` it's an object key — emit
      // the quoted portion as "key" and the colon (plus any preceding
      // whitespace, of which there is none in JSON.stringify output)
      // as "punct" so the colon stays the default colour.
      if (match.endsWith(":")) {
        const colonIdx = match.lastIndexOf(":");
        const quoted = match.slice(0, colonIdx);
        out.push({ text: quoted, cls: "key" });
        out.push({ text: ":", cls: "punct" });
      } else {
        out.push({ text: match, cls: "string" });
      }
    } else if (m[3]) {
      out.push({
        text: match,
        cls: match === "null" ? "null" : "boolean",
      });
    } else if (m[4]) {
      out.push({ text: match, cls: "number" });
    }
    last = m.index + match.length;
  }
  // Trailing non-match (usually the closing brace + newline).
  if (last < json.length) {
    out.push({ text: json.slice(last), cls: "punct" });
  }
  return out;
}

// Map each token class to its Tailwind class string. Keys get bold +
// the primary purple (#6B46C1) so the eye lands on field names first
// when scanning a payload — that's the question you usually have
// when staring at an unfamiliar response shape.
// Colours chosen for AA contrast against the bg-gray-50 panel.
const TOKEN_CLASSNAME: Record<JsonTokenClass, string> = {
  key: "text-[#6B46C1] font-semibold",
  string: "text-[#047857]",      // emerald — string values
  number: "text-[#B45309]",      // amber-700 — numeric values
  boolean: "text-[#BE185D]",     // pink-700 — true/false
  null: "text-[#6B7280] italic", // gray — null
  punct: "text-[#4A5565]",       // default body grey for structure
};

// Renders a pretty-printed JSON string with per-token colours. Pure
// presentational — takes a string, returns spans. Whitespace from the
// input is preserved because the parent <pre> uses whitespace-pre.
function JsonHighlight({ text }: { text: string }) {
  // Tokenize once per text change; tokenize is cheap (one regex pass)
  // but we render this potentially every keystroke on the response
  // panel, so the memo is still worth it.
  const tokens = useMemo(() => tokenizeJson(text), [text]);
  return (
    <>
      {tokens.map((t, i) => (
        <span key={i} className={TOKEN_CLASSNAME[t.cls]}>
          {t.text}
        </span>
      ))}
    </>
  );
}

// Detect whether a content-type header suggests JSON. Used to decide
// whether to auto-pretty-print the response body. We accept
// `application/json`, `application/<vendor>+json`, and `text/json`.
function looksLikeJson(contentType: string | null): boolean {
  if (!contentType) return false;
  const lower = contentType.toLowerCase();
  return (
    lower.includes("application/json") ||
    lower.includes("+json") ||
    lower.includes("text/json")
  );
}

// Append query params to a URL string. Works for both absolute URLs
// AND path-only inputs (so it composes with the prependBaseUrl flag,
// which lets the user type just a path). We do this client-side
// rather than in the proxy because the URL is already a string we
// own here, and keeping the proxy contract narrow (single `url`
// field, no separate `params` field) is easier to reason about.
//
// Edge cases:
//   - Empty rows (no key) → silently skipped.
//   - URL already has a "?" → we use "&" as separator.
//   - URL has a fragment (#...) → we treat the fragment as part of
//     the URL; this is unusual in API calls so we don't bother
//     splitting and reassembling.
function buildUrlWithParams(
  url: string,
  params: ReadonlyArray<HeaderRow>,
): string {
  const usp = new URLSearchParams();
  let any = false;
  for (const p of params) {
    const k = p.key.trim();
    if (!k) continue;
    usp.append(k, p.value);
    any = true;
  }
  if (!any) return url;
  const sep = url.includes("?") ? "&" : "?";
  return url + sep + usp.toString();
}

// -------------------------------------------------------------------------
// Reserved variable name — the BASE-URL OVERRIDE.
// -------------------------------------------------------------------------
//
// Why it's a constant:
//   We special-case this one name in three places:
//     1. The env tab seeds it as a pinned default row that can't be
//        removed or renamed (just edited in its value).
//     2. The send() handler reads it to override the server-side
//        `NEXT_PUBLIC_LOCAL_BASE_URL` env var when prependBaseUrl is on.
//     3. The hydration effect ensures it always sits at the top of the
//        env list, even if a saved localStorage payload doesn't include
//        it.
//   Naming the literal once means renaming it later (if we ever support
//   more reserved overrides) is a single-line change.
//
// Priority rules:
//   - User leaves the value blank → proxy falls back to its own
//     process.env.NEXT_PUBLIC_LOCAL_BASE_URL (the .env file).
//   - User sets a non-empty value → client-side join happens HERE and
//     the proxy is asked NOT to prepend (we send the absolute URL).
//     This is the "more priority than env file" behavior the user
//     asked for.
const BASE_URL_VAR = "NEXT_PUBLIC_LOCAL_BASE_URL";

// -------------------------------------------------------------------------
// Client-side base-URL joiner. Mirrors the server-side helper in
// /api/admin/api-tester/route.ts — same trim/leading-slash rules so
// the URL the user sees in the response panel matches what we sent
// regardless of where the join happens.
// -------------------------------------------------------------------------
function joinBaseAndPath(base: string, suffix: string): string {
  // Strip trailing slashes off the base so we don't end up with
  // "https://api.example.com//v1/foo" when a user pasted the base with
  // a trailing slash. Empty result is treated as if no base were set.
  const trimmedBase = base.replace(/\/+$/, "");
  if (!trimmedBase) return suffix;
  if (!suffix) return trimmedBase;
  // Query-only suffix like "?foo=bar" attaches with no slash.
  if (suffix.startsWith("?")) return trimmedBase + suffix;
  // Path suffix — guarantee exactly one slash between segments.
  return trimmedBase + (suffix.startsWith("/") ? "" : "/") + suffix;
}

// -------------------------------------------------------------------------
// Variable interpolation (`{{varName}}` substitution).
// -------------------------------------------------------------------------
//
// Why this exists (2026-05-12):
//   API testing is repetitive: the SAME token / slug / id appears across
//   the URL, headers, AND body. Re-pasting it everywhere is friction.
//   Postman solved this with `{{varName}}` placeholders that resolve
//   from an environment dictionary. We mirror that — partly because
//   it's the right UX, partly because users coming from Postman already
//   know the syntax and won't need to learn ours.
//
// Where interpolation runs:
//   At send time, on EVERY user-supplied string field:
//     - URL
//     - param keys + values
//     - header keys + values
//     - body string (json / raw modes)
//     - form-field keys + values (form-data / url-encoded modes)
//   This means a variable can be referenced anywhere the user types,
//   matching Postman's behavior.
//
// Resolution rules:
//   - Pattern: `{{name}}` with optional whitespace inside the braces.
//   - Name is restricted to identifier-ish chars (letters, digits,
//     underscore, dot, dash) so we don't accidentally match things
//     like `{{` in a code snippet. If the name doesn't match the
//     allowed pattern, the literal `{{...}}` is left alone.
//   - Unknown names are left as the literal `{{name}}` in the output.
//     This is intentional — it makes typos visible in the response
//     panel (the user sees their template, not a silent empty string
//     in the request that produced a confusing 400).
//
// Why we DON'T resolve recursively:
//   If a variable's value itself contains `{{otherVar}}`, we leave it
//   alone. Recursive resolution opens a foot-gun (infinite loops for
//   self-referencing vars) and isn't a real need for an internal
//   debugger — if someone wants composition, they can compose at the
//   call site.
function interpolate(template: string, env: Record<string, string>): string {
  if (!template) return template;
  return template.replace(
    /\{\{\s*([A-Za-z_][\w.-]*)\s*\}\}/g,
    (match, name) =>
      Object.prototype.hasOwnProperty.call(env, name) ? env[name] : match,
  );
}

// Helper: interpolate every key AND value in a row list. Used for
// params, headers, and form fields so each gets the same treatment.
// Returns a new array; original rows are untouched.
function interpolateRows(
  rows: ReadonlyArray<HeaderRow>,
  env: Record<string, string>,
): HeaderRow[] {
  return rows.map((r) => ({
    id: r.id,
    key: interpolate(r.key, env),
    value: interpolate(r.value, env),
  }));
}

// Color the status-code chip based on the 1xx/2xx/3xx/4xx/5xx bucket.
// Pure presentation helper; centralized so we don't sprinkle ternaries
// in the JSX.
function statusColor(status: number): string {
  if (status >= 200 && status < 300) return "bg-green-100 text-green-900 border-green-200";
  if (status >= 300 && status < 400) return "bg-blue-100 text-blue-900 border-blue-200";
  if (status >= 400 && status < 500) return "bg-amber-100 text-amber-900 border-amber-200";
  if (status >= 500) return "bg-red-100 text-red-900 border-red-200";
  return "bg-gray-100 text-gray-900 border-gray-200";
}

function ApiTester() {
  // -----------------------------------------------------------------------
  // Form state. The defaults are chosen to make the first run feel
  // instant — the user can pick a method, paste a URL, and hit send
  // without touching headers/body.
  // -----------------------------------------------------------------------
  const [url, setUrl] = useState<string>("");
  const [method, setMethod] = useState<Method>("GET");
  const [headerRows, setHeaderRows] = useState<HeaderRow[]>([
    // One empty row visible by default — saves the "click add" step
    // for the common case where the user wants to add one header.
    { id: genId(), key: "", value: "" },
  ]);
  // Query-string params — same row shape as headers; rendered behind
  // a tab so it doesn't crowd the page until needed. We build the
  // final URL on send by joining these onto whatever the user typed
  // in the URL field (see buildUrlWithParams).
  const [paramRows, setParamRows] = useState<HeaderRow[]>([
    { id: genId(), key: "", value: "" },
  ]);
  const [body, setBody] = useState<string>("");
  // Form fields for form-data / url-encoded modes — same shape as
  // header rows so we can reuse the row-mutator pattern.
  const [bodyFormRows, setBodyFormRows] = useState<HeaderRow[]>([
    { id: genId(), key: "", value: "" },
  ]);
  // Body mode — JSON is default because almost every internal API
  // speaks JSON and the proxy auto-injects Content-Type: application/json
  // for it. form-data and url-encoded mirror Postman's body type
  // selector. "raw" is the escape hatch for unusual content types.
  // See the proxy route's ProxyRequest type for the wire shape.
  type BodyMode = "json" | "form-data" | "url-encoded" | "raw";
  const [bodyMode, setBodyMode] = useState<BodyMode>("json");
  const [attachAuthToken, setAttachAuthToken] = useState<boolean>(false);
  // When on, the URL field is treated as a path (e.g. "/api/v1/foo")
  // and joined server-side with NEXT_PUBLIC_LOCAL_BASE_URL. Saves the
  // user from re-typing the base every time they hit a backend route.
  const [prependBaseUrl, setPrependBaseUrl] = useState<boolean>(false);
  const [timeoutMs, setTimeoutMs] = useState<number>(30_000);

  // -----------------------------------------------------------------------
  // Request lifecycle state.
  //   - sending: request is in flight, disables the button.
  //   - response: most-recent proxy result (success or error).
  //   - activeTab: which response panel is showing.
  // -----------------------------------------------------------------------
  const [sending, setSending] = useState<boolean>(false);
  const [response, setResponse] = useState<ProxyResponse | null>(null);
  const [activeTab, setActiveTab] = useState<"body" | "headers">("body");

  // Which request-section tab is showing. Tabs replace the always-
  // visible Headers/Body sections — a Postman-style layout that keeps
  // the page calm when the user only needs a quick GET. Default to
  // "params" because that's the most common starting point for any
  // request, even GETs.
  //
  // "env" was added 2026-05-12 to host the persistent variable
  // dictionary — placed between Body and Auth so the order reads as
  // "what's in the request" → "things that affect every request".
  type RequestTab = "params" | "headers" | "body" | "env" | "auth";
  const [requestTab, setRequestTab] = useState<RequestTab>("params");

  // -----------------------------------------------------------------------
  // Environment variables — `{{varName}}` placeholders that get
  // substituted into URL/headers/params/body at send time.
  // -----------------------------------------------------------------------
  //
  // Why we persist these (and NOT the rest of the form):
  //   - Vars are reusable across many requests (an auth token used for
  //     20 different endpoints, a slug you test 50 times in a row).
  //     Re-typing them on every refresh would defeat the point.
  //   - URL / headers / body change per request and the user usually
  //     wants a clean slate after a refresh. Persisting those would
  //     get in the way.
  //
  // Storage details:
  //   - localStorage under key "apiTester:envRows".
  //   - We strip `id` before saving (it's a UI-only React-key and is
  //     regenerated on hydration) and drop rows whose key AND value
  //     are both empty (no point persisting blank scaffolding).
  //   - `envHydrated` exists so we don't immediately re-write
  //     localStorage with the initial-render placeholder on first
  //     mount — we only persist AFTER we've finished loading.
  //   - All localStorage access is wrapped in try/catch: browsers can
  //     throw on quota exceeded, private-mode restrictions, or when
  //     storage is disabled entirely.
  // -----------------------------------------------------------------------
  const ENV_STORAGE_KEY = "apiTester:envRows";
  // Initial state seeds the reserved BASE_URL_VAR row so it's already
  // visible on the very first render (before localStorage hydration
  // finishes). After hydration the row is preserved with whatever
  // value the user previously saved.
  const [envRows, setEnvRows] = useState<HeaderRow[]>([
    { id: genId(), key: BASE_URL_VAR, value: "" },
  ]);
  // Flag flips to true once we've attempted hydration from localStorage.
  // We gate the persistence effect on this so the very first effect run
  // (which fires with the initial placeholder rows BEFORE hydration
  // completes) doesn't overwrite a saved value with the default empty
  // row.
  const [envHydrated, setEnvHydrated] = useState<boolean>(false);

  // Hydrate env rows from localStorage on mount. Runs exactly once.
  // We deliberately keep the initial render's placeholder row so the
  // tab renders something even before hydration finishes; if storage
  // has values, they replace the placeholder synchronously on the
  // first effect tick.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ENV_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Array<{
          key: string;
          value: string;
        }>;
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Rebuild rows from storage…
          const restored = parsed.map((r) => ({
            id: genId(),
            key: typeof r.key === "string" ? r.key : "",
            value: typeof r.value === "string" ? r.value : "",
          }));
          // …then guarantee the reserved BASE_URL_VAR row is present
          // and pinned to the top. If it was already in storage, move
          // it to index 0 (preserving its saved value). If not, prepend
          // a fresh empty row so the user always has somewhere to put
          // the override.
          const existingIdx = restored.findIndex(
            (r) => r.key === BASE_URL_VAR,
          );
          if (existingIdx >= 0) {
            const [existing] = restored.splice(existingIdx, 1);
            restored.unshift(existing);
          } else {
            restored.unshift({ id: genId(), key: BASE_URL_VAR, value: "" });
          }
          setEnvRows(restored);
        }
      }
    } catch {
      // Quota / disabled storage / bad JSON — we'd rather render an
      // empty list than crash the page. The user can re-enter values.
    }
    setEnvHydrated(true);
  }, []);

  // Persist env rows on every change, but only after hydration so we
  // don't clobber stored values with the initial empty placeholder.
  // Strips the `id` field (regenerated on load anyway) and drops
  // rows that are entirely blank so the stored shape stays small.
  useEffect(() => {
    if (!envHydrated) return;
    try {
      const minimal = envRows
        .filter((r) => r.key.trim() !== "" || r.value.trim() !== "")
        .map(({ key, value }) => ({ key, value }));
      window.localStorage.setItem(ENV_STORAGE_KEY, JSON.stringify(minimal));
    } catch {
      // Storage is best-effort. If it fails we lose persistence but
      // the in-memory state still works for the rest of the session.
    }
  }, [envRows, envHydrated]);

  // Whether the current method even accepts a request body. fetch
  // silently drops body on GET/HEAD, so we hide the textarea to avoid
  // a confused "I typed a body and nothing happened" moment.
  const methodSupportsBody = method !== "GET" && method !== "HEAD";

  // Derived display string for the body panel — pretty-printed when
  // the response looks like JSON, otherwise the raw text. useMemo so
  // we don't re-parse on every render.
  const prettyBody = useMemo(() => {
    if (!response || !response.ok) return "";
    if (looksLikeJson(response.contentType)) return tryPrettyJson(response.body);
    return response.body;
  }, [response]);

  // In JSON mode, surface a non-blocking warning when the body fails
  // to parse. We still let the user send — they may be intentionally
  // testing how the upstream handles malformed JSON — but the hint
  // catches the much more common case of a stray comma / missing
  // quote that would otherwise produce a confusing 400/500 upstream.
  const jsonParseError = useMemo<string | null>(() => {
    if (bodyMode !== "json") return null;
    if (!body.trim()) return null;
    try {
      JSON.parse(body);
      return null;
    } catch (err) {
      return err instanceof Error ? err.message : "Invalid JSON";
    }
  }, [body, bodyMode]);

  // -----------------------------------------------------------------------
  // Header-row mutators. Each is a simple state setter. We keep them as
  // named handlers (not inline) so the JSX stays readable.
  // -----------------------------------------------------------------------
  const updateHeader = useCallback(
    (id: string, field: "key" | "value", next: string) => {
      setHeaderRows((rows) =>
        rows.map((r) => (r.id === id ? { ...r, [field]: next } : r)),
      );
    },
    [],
  );
  const addHeaderRow = useCallback(() => {
    setHeaderRows((rows) => [...rows, { id: genId(), key: "", value: "" }]);
  }, []);
  const removeHeaderRow = useCallback((id: string) => {
    setHeaderRows((rows) => {
      const next = rows.filter((r) => r.id !== id);
      // Always keep at least one empty row visible so the user has
      // somewhere to type. If they deleted the last row, replace it
      // with a fresh empty one.
      return next.length > 0 ? next : [{ id: genId(), key: "", value: "" }];
    });
  }, []);

  // Param-row mutators — same pattern as header rows. Separate state
  // because params live in the URL (?key=value) while headers live in
  // the request envelope; collapsing them into one list would be
  // confusing despite the shape similarity.
  const updateParamRow = useCallback(
    (id: string, field: "key" | "value", next: string) => {
      setParamRows((rows) =>
        rows.map((r) => (r.id === id ? { ...r, [field]: next } : r)),
      );
    },
    [],
  );
  const addParamRow = useCallback(() => {
    setParamRows((rows) => [...rows, { id: genId(), key: "", value: "" }]);
  }, []);
  const removeParamRow = useCallback((id: string) => {
    setParamRows((rows) => {
      const next = rows.filter((r) => r.id !== id);
      return next.length > 0 ? next : [{ id: genId(), key: "", value: "" }];
    });
  }, []);

  // Env-row mutators — same pattern as header/param rows. Updating
  // these triggers the persistence useEffect so changes flow through
  // to localStorage on every keystroke (debouncing would shave a few
  // writes but isn't needed for a personal-tool surface — writes are
  // synchronous and the saved blob stays small).
  const updateEnvRow = useCallback(
    (id: string, field: "key" | "value", next: string) => {
      setEnvRows((rows) =>
        rows.map((r) => (r.id === id ? { ...r, [field]: next } : r)),
      );
    },
    [],
  );
  const addEnvRow = useCallback(() => {
    setEnvRows((rows) => [...rows, { id: genId(), key: "", value: "" }]);
  }, []);
  const removeEnvRow = useCallback((id: string) => {
    setEnvRows((rows) => {
      // Refuse to remove the reserved BASE_URL_VAR row — it's a fixed
      // override slot. If something downstream still calls remove with
      // its id (shouldn't happen because the × button is hidden) we
      // silently no-op rather than blowing up.
      const target = rows.find((r) => r.id === id);
      if (target?.key === BASE_URL_VAR) return rows;
      const next = rows.filter((r) => r.id !== id);
      // Always keep at least one user row visible so there's somewhere
      // to type. The pinned BASE_URL_VAR row already counts as a row,
      // so we only need to backfill if the list goes empty (which can
      // only happen if BASE_URL_VAR somehow vanished — defensive).
      if (next.length === 0) {
        return [{ id: genId(), key: BASE_URL_VAR, value: "" }];
      }
      return next;
    });
  }, []);
  // Wipe-all-vars button. Asks first (low-friction prompt; we don't
  // need a fancy dialog for a confirmation). Resets to JUST the
  // pinned BASE_URL_VAR row (with empty value) so the override slot
  // is always available.
  const clearAllEnvRows = useCallback(() => {
    if (typeof window === "undefined") return;
    const ok = window.confirm(
      "Clear all variables? This cannot be undone.",
    );
    if (!ok) return;
    setEnvRows([{ id: genId(), key: BASE_URL_VAR, value: "" }]);
  }, []);

  // Body-form-row mutators — same pattern as header rows. Kept as a
  // separate state because mixing them would be confusing for the
  // future reader (different domain, different downstream encoding).
  const updateBodyFormRow = useCallback(
    (id: string, field: "key" | "value", next: string) => {
      setBodyFormRows((rows) =>
        rows.map((r) => (r.id === id ? { ...r, [field]: next } : r)),
      );
    },
    [],
  );
  const addBodyFormRow = useCallback(() => {
    setBodyFormRows((rows) => [...rows, { id: genId(), key: "", value: "" }]);
  }, []);
  const removeBodyFormRow = useCallback((id: string) => {
    setBodyFormRows((rows) => {
      const next = rows.filter((r) => r.id !== id);
      return next.length > 0 ? next : [{ id: genId(), key: "", value: "" }];
    });
  }, []);

  // -----------------------------------------------------------------------
  // Send handler. Builds the proxy payload, POSTs it, and stores the
  // typed result. Errors at the fetch layer (proxy unreachable / JSON
  // parse failure) surface as a synthetic ProxyError so the UI has a
  // single render path.
  // -----------------------------------------------------------------------
  const send = useCallback(async () => {
    // Trim before validating — users routinely paste URLs with a
    // leading/trailing space. Don't update state with the trimmed
    // version though; let them see their original input.
    const trimmed = url.trim();
    if (!trimmed) {
      setResponse({ ok: false, error: "Please enter a URL." });
      return;
    }
    setSending(true);
    setResponse(null);
    setActiveTab("body");

    // Build the env map ONCE here and re-use it for every interpolation
    // below — guarantees that all surfaces see the same variable values
    // even if the user (somehow) edits env rows mid-send.
    const envMap = rowsToObject(envRows);

    // Interpolate `{{varName}}` placeholders into every user-supplied
    // string before we even start composing the outgoing request. Doing
    // this client-side (not in the proxy) keeps the env dictionary
    // out of the wire payload entirely — values never leave the
    // browser unless the user explicitly typed them into a request
    // field that gets sent.
    const interpUrl = interpolate(trimmed, envMap);
    const interpParams = interpolateRows(paramRows, envMap);
    const interpHeaders = interpolateRows(headerRows, envMap);
    const interpBody = body.length > 0 ? interpolate(body, envMap) : body;
    const interpFormFields = interpolateRows(bodyFormRows, envMap);

    // Build the final URL by appending the Params-tab rows to whatever
    // the user typed. Done here (not on the server) because:
    //   - It keeps the proxy contract narrow — one `url` field, no
    //     parallel `params` field to keep in sync.
    //   - It composes naturally with `prependBaseUrl`: the proxy
    //     joins `base + path-with-query` exactly the same way it
    //     joins `base + path`.
    const urlWithParams = buildUrlWithParams(interpUrl, interpParams);

    // Base-URL override resolution.
    // If the user typed a value into the reserved NEXT_PUBLIC_LOCAL_BASE_URL
    // variable AND the prepend checkbox is on, we override the server's
    // env-file value by joining client-side here and telling the proxy
    // NOT to prepend (it would otherwise prepend its own env value on
    // top, doubling the base).
    //
    // Priority order (matches what the user asked for):
    //   1. envMap[BASE_URL_VAR] if non-empty  ← highest
    //   2. proxy's process.env.NEXT_PUBLIC_LOCAL_BASE_URL (fallback)
    //
    // When the variable IS used, we send an absolute URL and pass
    // prependBaseUrl: false so the proxy treats it as already-absolute.
    const overrideBase = (envMap[BASE_URL_VAR] || "").trim();
    const useOverride = prependBaseUrl && overrideBase.length > 0;
    const finalUrl = useOverride
      ? joinBaseAndPath(overrideBase, urlWithParams)
      : urlWithParams;
    const finalPrependBaseUrl = useOverride ? false : prependBaseUrl;
    try {
      const proxyRes = await fetch("/api/admin/api-tester", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: finalUrl,
          method,
          headers: rowsToObject(interpHeaders),
          // For methods that don't accept a body, send null so the
          // proxy doesn't waste time on the value.
          // For json/raw modes the body string is what gets sent.
          // For form-data/url-encoded modes the server reads
          // `formFields` instead — but we still null the string so the
          // wire shape is unambiguous.
          body:
            methodSupportsBody &&
            (bodyMode === "json" || bodyMode === "raw") &&
            interpBody.length > 0
              ? interpBody
              : null,
          formFields:
            methodSupportsBody &&
            (bodyMode === "form-data" || bodyMode === "url-encoded")
              ? // Mirror the proxy's contract: it drops empty-key rows
                // silently, so we don't bother filtering here.
                interpFormFields.map(({ key, value }) => ({ key, value }))
              : [],
          bodyMode,
          attachAuthToken,
          prependBaseUrl: finalPrependBaseUrl,
          timeoutMs,
        }),
      });
      // The proxy ALWAYS returns JSON (even on validation failure).
      // If parsing fails, something is very wrong upstream.
      const json = (await proxyRes.json()) as ProxyResponse;
      setResponse(json);
    } catch (err) {
      setResponse({
        ok: false,
        error: err instanceof Error ? err.message : "Unknown error",
      });
    } finally {
      setSending(false);
    }
  }, [
    url,
    method,
    headerRows,
    paramRows,
    body,
    bodyMode,
    bodyFormRows,
    envRows,
    methodSupportsBody,
    attachAuthToken,
    prependBaseUrl,
    timeoutMs,
  ]);

  // If the user is sitting on the Body tab and switches to a method
  // that doesn't carry a body (GET/HEAD), jump to Params so the
  // request panel isn't showing an unreachable surface.
  useEffect(() => {
    if (requestTab === "body" && !methodSupportsBody) {
      setRequestTab("params");
    }
  }, [requestTab, methodSupportsBody]);

  // Non-empty row counts for the tab badges. Tiny derived values;
  // useMemo would be overkill, so they're plain expressions.
  const paramCount = paramRows.filter((r) => r.key.trim()).length;
  const headerCount = headerRows.filter((r) => r.key.trim()).length;
  const envCount = envRows.filter((r) => r.key.trim()).length;

  // "Format JSON" button — pretty-prints the body textarea in place.
  // Silently no-ops on parse failure (we keep the user's text rather
  // than alerting; the body display below already shows what the
  // server saw).
  const formatBody = useCallback(() => {
    setBody((b) => tryPrettyJson(b));
  }, []);

  return (
    <div className="space-y-6">
      {/* ================================================================
          REQUEST PANEL
          ================================================================
          Top row: method dropdown + URL input + Send button laid out
          in a single horizontal strip. This is the highest-traffic
          part of the UI — quick-paste and go.
       ================================================================ */}
      <section className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex flex-col sm:flex-row gap-2 p-4 border-b border-gray-200">
          {/* Method dropdown — narrow, fixed width. */}
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value as Method)}
            disabled={sending}
            className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm font-medium text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
          >
            {METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          {/* URL input — grows to fill remaining width. */}
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              // Enter-to-send convenience. The user is paste-and-go;
              // forcing a mouse trip to the Send button is friction.
              if (e.key === "Enter" && !sending) send();
            }}
            placeholder={
              prependBaseUrl
                ? "/api/v1/things  (joined with NEXT_PUBLIC_LOCAL_BASE_URL)"
                : "https://api.example.com/v1/things"
            }
            disabled={sending}
            className="flex-1 px-3 py-2 rounded-md border border-gray-300 bg-white text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
          />

          {/* Send button — primary action. Loading state mirrors the
              revalidate buttons so the visual language is consistent. */}
          <button
            type="button"
            onClick={send}
            disabled={sending || !url.trim()}
            className="inline-flex items-center justify-center gap-2 bg-[#6B46C1] text-white text-sm font-medium px-5 py-2 rounded-md hover:bg-[#5B3AA8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {sending ? (
              <>
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Sending…
              </>
            ) : (
              <>Send</>
            )}
          </button>
        </div>

        {/* --------------------------------------------------------------
            Tab strip — Postman-style. Replaces the previously always-
            visible Headers + options sections so the request panel
            stays calm when the user only needs a quick GET.

              Params           query-string key/value rows (default)
              Headers          request-header key/value rows
              Body             body editor (JSON / Form Data / URL-encoded / Raw)
                               — disabled when method doesn't carry a body
              Auth & Settings  attach-token, prepend-base-url, timeout

            Count badge appears on Params / Headers when the user has
            non-empty rows — mirrors Postman's affordance for "there
            is stuff in this tab even though you're not looking at it".
         -------------------------------------------------------------- */}
        <div className="flex flex-wrap items-center gap-1 px-4 pt-3 border-b border-gray-200">
          {([
            { key: "params", label: "Params", count: paramCount } as const,
            { key: "headers", label: "Headers", count: headerCount } as const,
            { key: "body", label: "Body", count: null } as const,
            { key: "env", label: "Variables", count: envCount } as const,
            { key: "auth", label: "Auth & Settings", count: null } as const,
          ]).map((t) => {
            const isActive = requestTab === t.key;
            const isDisabled = t.key === "body" && !methodSupportsBody;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => !isDisabled && setRequestTab(t.key)}
                disabled={isDisabled || sending}
                className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  isActive
                    ? "border-[#6B46C1] text-[#6B46C1]"
                    : "border-transparent text-[#4A5565] hover:text-[#101828]"
                } ${isDisabled ? "opacity-40 cursor-not-allowed" : ""}`}
                title={
                  isDisabled
                    ? `${method} requests don't carry a body`
                    : undefined
                }
              >
                {t.label}
                {t.count !== null && t.count > 0 && (
                  <span
                    className={`ml-1.5 inline-flex items-center justify-center text-[10px] font-semibold leading-none px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[#6B46C1] text-white"
                        : "bg-gray-200 text-[#4A5565]"
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ==============================================================
            Tab content — only one panel rendered at a time.
            State for ALL tabs persists across switches because the
            row arrays live in the parent. Switching tabs is purely
            cosmetic.
         ============================================================== */}

        {/* ---------- Params tab ---------- */}
        {requestTab === "params" && (
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-[#101828]">
                Query Params
              </h3>
              <button
                type="button"
                onClick={addParamRow}
                disabled={sending}
                className="text-xs font-medium text-[#6B46C1] hover:text-[#5B3AA8] disabled:opacity-60"
              >
                + Add row
              </button>
            </div>
            <div className="space-y-2">
              {paramRows.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-[1fr_2fr_auto] gap-2"
                >
                  <input
                    type="text"
                    value={row.key}
                    onChange={(e) =>
                      updateParamRow(row.id, "key", e.target.value)
                    }
                    placeholder="Param name"
                    disabled={sending}
                    className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
                  />
                  <input
                    type="text"
                    value={row.value}
                    onChange={(e) =>
                      updateParamRow(row.id, "value", e.target.value)
                    }
                    placeholder="Value"
                    disabled={sending}
                    className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => removeParamRow(row.id)}
                    disabled={sending}
                    aria-label="Remove param"
                    className="px-2 py-2 rounded-md border border-gray-300 bg-white text-sm text-gray-500 hover:bg-gray-50 disabled:opacity-60"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#4A5565]">
              Params are appended to the URL as the query string before
              sending. Keys and values are URL-encoded automatically.
            </p>
          </div>
        )}

        {/* ---------- Headers tab ---------- */}
        {requestTab === "headers" && (
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-[#101828]">Headers</h3>
              <button
                type="button"
                onClick={addHeaderRow}
                disabled={sending}
                className="text-xs font-medium text-[#6B46C1] hover:text-[#5B3AA8] disabled:opacity-60"
              >
                + Add row
              </button>
            </div>
            <div className="space-y-2">
              {headerRows.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-[1fr_2fr_auto] gap-2"
                >
                  <input
                    type="text"
                    value={row.key}
                    onChange={(e) =>
                      updateHeader(row.id, "key", e.target.value)
                    }
                    placeholder="Header name"
                    disabled={sending}
                    className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
                  />
                  <input
                    type="text"
                    value={row.value}
                    onChange={(e) =>
                      updateHeader(row.id, "value", e.target.value)
                    }
                    placeholder="Value"
                    disabled={sending}
                    className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => removeHeaderRow(row.id)}
                    disabled={sending}
                    aria-label="Remove header"
                    className="px-2 py-2 rounded-md border border-gray-300 bg-white text-sm text-gray-500 hover:bg-gray-50 disabled:opacity-60"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------- Variables tab ----------
            Persistent `{{varName}}` dictionary. Stored in localStorage
            so values survive a page refresh — the one piece of the
            form we deliberately keep across sessions, since vars are
            reusable across many requests while URL/body change per
            call. Substitution happens client-side in `send()` before
            the proxy payload is built; see `interpolate()` JSDoc for
            the resolution rules.
         ---------- */}
        {requestTab === "env" && (
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-[#101828]">
                Environment Variables
              </h3>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={clearAllEnvRows}
                  disabled={sending || envCount === 0}
                  className="text-xs font-medium text-red-600 hover:text-red-700 disabled:opacity-40"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  onClick={addEnvRow}
                  disabled={sending}
                  className="text-xs font-medium text-[#6B46C1] hover:text-[#5B3AA8] disabled:opacity-60"
                >
                  + Add row
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {envRows.map((row) => {
                // The reserved BASE_URL_VAR row gets a slightly
                // different treatment:
                //   - Key field is read-only (the name is fixed; it
                //     drives a special server-side behavior).
                //   - × delete button is hidden so the override slot
                //     can't be removed by accident.
                //   - A small "(default)" tag appears next to the
                //     key so it's obvious why this row behaves
                //     differently.
                const isReserved = row.key === BASE_URL_VAR;
                return (
                  <div
                    key={row.id}
                    className="grid grid-cols-[1fr_2fr_auto] gap-2 items-start"
                  >
                    <div className="relative">
                      <input
                        type="text"
                        value={row.key}
                        onChange={(e) =>
                          updateEnvRow(row.id, "key", e.target.value)
                        }
                        readOnly={isReserved}
                        placeholder="Variable name (e.g. authToken)"
                        disabled={sending}
                        spellCheck={false}
                        title={
                          isReserved
                            ? "Reserved variable — overrides NEXT_PUBLIC_LOCAL_BASE_URL from the .env file when prepend is on"
                            : undefined
                        }
                        className={`w-full px-3 py-2 rounded-md border text-sm font-mono placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60 ${
                          isReserved
                            ? "border-amber-300 bg-amber-50 text-[#101828] cursor-not-allowed"
                            : "border-gray-300 bg-white text-[#101828]"
                        }`}
                      />
                      {isReserved && (
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-wide text-amber-700 bg-amber-100 border border-amber-200 rounded px-1.5 py-0.5">
                          default
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      value={row.value}
                      onChange={(e) =>
                        updateEnvRow(row.id, "value", e.target.value)
                      }
                      placeholder={
                        isReserved
                          ? "https://your-base.example.com  (overrides .env)"
                          : "Value"
                      }
                      disabled={sending}
                      spellCheck={false}
                      className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm font-mono text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
                    />
                    {/* Hide the × button for the reserved row by
                        rendering an empty placeholder of the same
                        width — keeps the grid aligned. */}
                    {isReserved ? (
                      <div aria-hidden className="w-[34px]" />
                    ) : (
                      <button
                        type="button"
                        onClick={() => removeEnvRow(row.id)}
                        disabled={sending}
                        aria-label="Remove variable"
                        className="px-2 py-2 rounded-md border border-gray-300 bg-white text-sm text-gray-500 hover:bg-gray-50 disabled:opacity-60"
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-3 text-xs text-[#4A5565] space-y-1">
              <p>
                Reference variables anywhere in the request using{" "}
                <code className="bg-gray-100 px-1.5 py-0.5 rounded font-mono">
                  {"{{varName}}"}
                </code>{" "}
                — URL, params, headers, body, and form fields are all
                substituted at send time.
              </p>
              <p>
                Variables are saved in your browser&apos;s localStorage and
                persist across page refreshes. Unknown names are left
                as the literal{" "}
                <code className="bg-gray-100 px-1.5 py-0.5 rounded font-mono">
                  {"{{name}}"}
                </code>{" "}
                in the request so typos stay visible.
              </p>
              <p>
                <span className="font-medium text-amber-700">Reserved:</span>{" "}
                if you set a value for{" "}
                <code className="bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded font-mono">
                  NEXT_PUBLIC_LOCAL_BASE_URL
                </code>{" "}
                and the &ldquo;Prepend&rdquo; checkbox in Auth &amp; Settings
                is on, it overrides the value from the server&apos;s .env
                file. Leave it blank to fall back to the .env value.
              </p>
              {envHydrated ? null : (
                <p className="italic text-gray-400">Loading saved variables…</p>
              )}
            </div>
          </div>
        )}

        {/* ---------- Auth & Settings tab ----------
            Hosts the previously-inline options row: attach-token
            checkbox, prepend-base-url checkbox, timeout input. Moved
            into a tab to keep the main view clean per user request
            ("show this option for header only when user selects a
            btn otherwise hide it"). */}
        {requestTab === "auth" && (
          <div className="p-4 border-b border-gray-200 space-y-3 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={attachAuthToken}
                onChange={(e) => setAttachAuthToken(e.target.checked)}
                disabled={sending}
                className="rounded border-gray-300 text-[#6B46C1] focus:ring-[#6B46C1]"
              />
              <span className="text-[#4A5565]">
                Attach{" "}
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  x-auth-token
                </code>{" "}
                from env (NEXT_PUBLIC_API_KEY)
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={prependBaseUrl}
                onChange={(e) => setPrependBaseUrl(e.target.checked)}
                disabled={sending}
                className="rounded border-gray-300 text-[#6B46C1] focus:ring-[#6B46C1]"
              />
              <span className="text-[#4A5565]">
                Prepend{" "}
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
                  NEXT_PUBLIC_LOCAL_BASE_URL
                </code>{" "}
                to the URL (absolute URLs pass through untouched)
              </span>
            </label>
            <label className="flex items-center gap-2">
              <span className="text-[#4A5565] min-w-[8rem]">Timeout (ms)</span>
              <input
                type="number"
                min={1000}
                max={60000}
                step={1000}
                value={timeoutMs}
                onChange={(e) =>
                  setTimeoutMs(Number(e.target.value) || 30000)
                }
                disabled={sending}
                className="w-32 px-2 py-1 rounded-md border border-gray-300 bg-white text-sm text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
              />
            </label>
          </div>
        )}

        {/* ---------- Body tab ----------
            Visible only when both (a) the user clicked the Body tab
            and (b) the method actually accepts a body. The tab strip
            also disables the Body tab for GET/HEAD so the two checks
            agree, but we re-check here to be safe against state
            races (e.g. user clicked Body, then switched method). */}
        {requestTab === "body" && methodSupportsBody && (
          <div className="p-4">
            {/* Top row: section title + body-type dropdown + Format
                button (JSON mode only). The dropdown replaces the
                JSON/Raw tab pair — four options now (JSON, Form Data,
                URL-encoded, Raw), so a select is more compact than a
                row of buttons. */}
            <div className="flex items-center justify-between mb-3 gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-medium text-[#101828]">Body</h3>
                <select
                  value={bodyMode}
                  onChange={(e) => setBodyMode(e.target.value as BodyMode)}
                  disabled={sending}
                  className="px-2.5 py-1 rounded-md border border-gray-300 bg-white text-xs font-medium text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
                >
                  <option value="json">JSON</option>
                  <option value="form-data">Form Data (multipart)</option>
                  <option value="url-encoded">URL-encoded</option>
                  <option value="raw">Raw</option>
                </select>
              </div>
              {/* Format JSON only makes sense in JSON mode — in Raw
                  mode the content could be anything, and in the
                  form-* modes there's no body textarea to format. */}
              {bodyMode === "json" && (
                <button
                  type="button"
                  onClick={formatBody}
                  disabled={sending || !body}
                  className="text-xs font-medium text-[#6B46C1] hover:text-[#5B3AA8] disabled:opacity-40"
                >
                  Format JSON
                </button>
              )}
            </div>

            {/* ----- Body editor surface — textarea OR key/value rows
                depending on bodyMode. Same state lives in `body`
                (string) or `bodyFormRows` (array); they're independent
                so switching modes doesn't destroy the other one's
                content, only what we send. ----- */}
            {(bodyMode === "json" || bodyMode === "raw") && (
              <>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={
                    bodyMode === "json"
                      ? '{\n  "key": "value"\n}'
                      : "Raw body text — set Content-Type yourself"
                  }
                  disabled={sending}
                  rows={10}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 bg-white font-mono text-xs text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60 resize-y"
                />
                {bodyMode === "json" ? (
                  <>
                    <p className="mt-2 text-xs text-[#4A5565]">
                      <code className="bg-gray-100 px-1.5 py-0.5 rounded">
                        Content-Type: application/json
                      </code>{" "}
                      is set automatically.
                    </p>
                    {jsonParseError && (
                      <p className="mt-1.5 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded px-2 py-1.5">
                        <span className="font-medium">
                          Heads up — body is not valid JSON:
                        </span>{" "}
                        {jsonParseError}. You can still send it; the
                        upstream will probably 400/500.
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-2 text-xs text-[#4A5565]">
                    Raw body text is sent verbatim with no header
                    help. Remember to set the matching{" "}
                    <code className="bg-gray-100 px-1.5 py-0.5 rounded">
                      Content-Type
                    </code>{" "}
                    header in the Headers tab.
                  </p>
                )}
              </>
            )}

            {(bodyMode === "form-data" || bodyMode === "url-encoded") && (
              <>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-[#4A5565]">
                    Fields are encoded as{" "}
                    {bodyMode === "form-data"
                      ? "multipart/form-data (boundary set by fetch)"
                      : "application/x-www-form-urlencoded"}
                  </span>
                  <button
                    type="button"
                    onClick={addBodyFormRow}
                    disabled={sending}
                    className="text-xs font-medium text-[#6B46C1] hover:text-[#5B3AA8] disabled:opacity-60"
                  >
                    + Add row
                  </button>
                </div>
                <div className="space-y-2">
                  {bodyFormRows.map((row) => (
                    <div
                      key={row.id}
                      className="grid grid-cols-[1fr_2fr_auto] gap-2"
                    >
                      <input
                        type="text"
                        value={row.key}
                        onChange={(e) =>
                          updateBodyFormRow(row.id, "key", e.target.value)
                        }
                        placeholder="Field name"
                        disabled={sending}
                        className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
                      />
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) =>
                          updateBodyFormRow(row.id, "value", e.target.value)
                        }
                        placeholder="Value"
                        disabled={sending}
                        className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B46C1] focus:border-[#6B46C1] disabled:opacity-60"
                      />
                      <button
                        type="button"
                        onClick={() => removeBodyFormRow(row.id)}
                        disabled={sending}
                        aria-label="Remove field"
                        className="px-2 py-2 rounded-md border border-gray-300 bg-white text-sm text-gray-500 hover:bg-gray-50 disabled:opacity-60"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </section>

      {/* ================================================================
          RESPONSE PANEL
          ================================================================
          Hidden until the first request completes. The discriminated
          union on ProxyResponse keeps the two branches type-safe.
       ================================================================ */}
      {response && (
        <section className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex flex-wrap items-center gap-3 p-4 border-b border-gray-200">
            <h2 className="font-heading text-lg font-medium text-[#101828]">
              Response
            </h2>

            {response.ok ? (
              <>
                {/* Status chip — color reflects 2xx/3xx/4xx/5xx bucket. */}
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium ${statusColor(
                    response.status,
                  )}`}
                >
                  {response.status} {response.statusText}
                </span>
                <span className="text-xs text-[#4A5565]">
                  {response.durationMs} ms
                </span>
                {response.truncated && (
                  <span className="text-xs px-2 py-1 rounded bg-amber-50 text-amber-900 border border-amber-200">
                    Body truncated at 2 MB
                  </span>
                )}
                {response.finalUrl && (
                  <span className="text-xs text-[#4A5565] truncate max-w-full">
                    <span className="font-medium">Final URL:</span>{" "}
                    <code className="bg-gray-100 px-1.5 py-0.5 rounded">
                      {response.finalUrl}
                    </code>
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium bg-red-100 text-red-900 border-red-200">
                  Request failed
                </span>
                {typeof response.durationMs === "number" && (
                  <span className="text-xs text-[#4A5565]">
                    {response.durationMs} ms
                  </span>
                )}
              </>
            )}
          </div>

          {response.ok ? (
            <>
              {/* Tabs — Body / Headers. Tiny enough that a real Tabs
                  abstraction would be more code than it saves. */}
              <div className="flex gap-1 px-4 pt-3 border-b border-gray-200">
                <button
                  type="button"
                  onClick={() => setActiveTab("body")}
                  className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                    activeTab === "body"
                      ? "border-[#6B46C1] text-[#6B46C1]"
                      : "border-transparent text-[#4A5565] hover:text-[#101828]"
                  }`}
                >
                  Body
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("headers")}
                  className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                    activeTab === "headers"
                      ? "border-[#6B46C1] text-[#6B46C1]"
                      : "border-transparent text-[#4A5565] hover:text-[#101828]"
                  }`}
                >
                  Headers ({Object.keys(response.headers).length})
                </button>
              </div>

              <div className="p-4">
                {activeTab === "body" && (
                  // <pre> + whitespace-pre-wrap so long lines wrap
                  // instead of forcing horizontal scroll. Monospace
                  // because JSON/text bodies are far more readable
                  // in a fixed-width font.
                  //
                  // When the response content-type looks like JSON we
                  // route the body through <JsonHighlight> for per-
                  // token syntax colours (keys bold + purple, strings
                  // green, numbers amber, etc.). For anything else
                  // (HTML, plain text, XML, binary-as-text) we render
                  // the raw string so we don't accidentally regex-
                  // colour something that isn't JSON.
                  <pre className="text-xs font-mono text-[#101828] whitespace-pre-wrap break-all bg-gray-50 border border-gray-200 rounded p-3 max-h-[60vh] overflow-auto">
                    {prettyBody ? (
                      looksLikeJson(response.contentType) ? (
                        <JsonHighlight text={prettyBody} />
                      ) : (
                        prettyBody
                      )
                    ) : (
                      <span className="text-[#4A5565] italic">
                        (empty response body)
                      </span>
                    )}
                  </pre>
                )}
                {activeTab === "headers" && (
                  <div className="text-xs font-mono">
                    {Object.keys(response.headers).length === 0 ? (
                      <p className="text-[#4A5565] italic">
                        (no response headers)
                      </p>
                    ) : (
                      <ul className="divide-y divide-gray-200 border border-gray-200 rounded">
                        {Object.entries(response.headers).map(([k, v]) => (
                          <li
                            key={k}
                            className="grid grid-cols-[200px_1fr] gap-3 px-3 py-2"
                          >
                            <span className="font-medium text-[#101828] truncate">
                              {k}
                            </span>
                            <span className="text-[#4A5565] break-all">
                              {v}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            // Error branch — proxy reached, but the upstream failed
            // (timeout, DNS, TLS, etc.) OR the proxy itself rejected
            // the request (bad URL, disallowed method).
            <div className="p-4">
              <p className="text-sm text-red-900 bg-red-50 border border-red-200 rounded p-3">
                <span className="font-medium">Error:</span> {response.error}
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default ApiTester;
