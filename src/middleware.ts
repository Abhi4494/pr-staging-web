import { NextRequest, NextResponse } from "next/server";

// OLD (preserved per memory rule): const BASE_URL = process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
// Middleware runs on the server for EVERY request, never in a browser, so
// this is a safe unconditional swap to the internal shortcut when configured
// (falls back to the public URL when unset, e.g. local dev / Vercel preview).
// 2026-09-08 outage-fix — see src/lib/axios/apiClient.ts for the full story.
const BASE_URL =
  process.env.ADMIN_API_INTERNAL_URL || process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

// ─────────────────────────────────────────────────────────────────────────────
// REDIRECT-LOOKUP CACHE (2026-06-29 — site-wide TTFB fix, perf/lcp-lab-experiments)
// ─────────────────────────────────────────────────────────────────────────────
// WHY THIS EXISTS:
//   This middleware runs on EVERY non-static request (see matcher below) and
//   used to make a BLOCKING POST to `master/get-redirect-url` on the backend
//   before falling through to NextResponse.next(). Measured: that backend call
//   has a ~2s floor (even a 281-byte response takes ~2s — it's per-request
//   latency, not payload). So every navigation — INCLUDING ISR cache HITs —
//   paid ~1.3–3s in front of an otherwise-instant cache.
//
//   PROOF (localhost prod build, same machine/cache):
//     • /napes-… (in SKIP_REDIRECT_ROUTES → bypassed the await) → TTFB ~8ms
//     • /resource-center/<slug> (ran the await)                 → TTFB 1.3–2.5s
//     • / (homepage, ran the await)                             → TTFB 3.0–3.2s
//   The ONLY difference is this redirect await. And for any VALID current URL
//   the backend returns 500 "No data found" after ~2s — i.e. the lookup is
//   100% wasted work on ~all real traffic (legacy redirects only exist for
//   old/dead URLs).
//
// THE FIX:
//   Memoize the lookup in a module-level Map with a TTL + an LRU cap, and
//   NEGATIVE-cache the "no redirect" result (the common path). After warm-up,
//   nearly every request skips the backend entirely → warm TTFB collapses from
//   ~1.3–3s to the ~8ms cache-serve baseline, site-wide. The existing 3s
//   timeout + fail-open is preserved as the safety net, so behaviour on a miss
//   is byte-identical to before.
//
// PERSISTENCE / RUNTIME:
//   Middleware runs in the Edge runtime. On self-hosted prod (`next start`, a
//   long-lived single node process — Vercel is staging-only here) the Edge
//   middleware executes IN-PROCESS, so this module-level Map persists across
//   requests. On a multi-worker prod each worker warms its own copy (first hit
//   per URL per worker pays the cost, then warm) — correctness identical, only
//   warm-up cost scales with worker count.
//
// FRESHNESS / CACHE-BUST:
//   A newly-added redirect won't take effect until its TTL (30 min) expires —
//   UNLESS busted. Because Edge-middleware memory CANNOT be cleared from a Node
//   route handler (separate runtime/memory), the bust is handled HERE: a hit to
//   REDIRECT_PURGE_PATH clears this Map directly (see the purge block in
//   middleware()). The external Project Admin tool's Revalidate panel fires
//   that endpoint (the in-repo /admin/revalidate hub was removed 2026-07-07 —
//   the tooling now lives in the standalone project-admin app).
//
// REVERSIBILITY:
//   To return to the old always-call behaviour, replace getRedirectCached(...)
//   with a direct fetchRedirectUrlEdge(...) call. The original (pre-cache)
//   middleware body is preserved verbatim in the comment block at the bottom of
//   this file per the repo "never delete old code" rule.
// ─────────────────────────────────────────────────────────────────────────────

// TTL for BOTH positive (real redirect) and negative ("no redirect") entries.
// 30 min per the 2026-06-29 sign-off; the purge hook covers "need it now".
const REDIRECT_CACHE_TTL_MS = 30 * 60 * 1000;
// Hard cap on distinct cached URLs — bounds memory on the long tail. Oldest
// (least-recently-used) entry is evicted when the cap is hit. 5,000 URLs of
// short strings is a few hundred KB — negligible.
const REDIRECT_CACHE_MAX_ENTRIES = 5000;

// value: the resolved redirect target, or null for "no redirect for this URL".
// exp:   epoch-ms after which the entry is stale and re-fetched.
type RedirectCacheEntry = { value: string | null; exp: number };

// Module-level cache. Map preserves INSERTION ORDER, which we exploit for LRU:
// the first key returned by keys() is the oldest. cacheGet() re-inserts on read
// to mark an entry most-recently-used.
const redirectCache = new Map<string, RedirectCacheEntry>();

// Read-through with TTL + LRU "touch". Returns the entry if fresh, else
// undefined (caller will fetch). Date.now() is available in the Edge runtime.
function cacheGet(key: string): RedirectCacheEntry | undefined {
  const entry = redirectCache.get(key);
  if (!entry) return undefined;
  if (Date.now() > entry.exp) {
    // Stale → drop so the caller re-fetches and the slot is freed.
    redirectCache.delete(key);
    return undefined;
  }
  // LRU touch: delete + re-set moves this key to the end (newest) of the
  // Map's insertion order, so it won't be the next eviction victim.
  redirectCache.delete(key);
  redirectCache.set(key, entry);
  return entry;
}

// Write-through with LRU eviction. Caches BOTH hits and misses (value=null).
function cacheSet(key: string, value: string | null): void {
  // Evict the oldest entry if we're at the cap (and not just overwriting).
  if (
    redirectCache.size >= REDIRECT_CACHE_MAX_ENTRIES &&
    !redirectCache.has(key)
  ) {
    const oldestKey = redirectCache.keys().next().value;
    if (oldestKey !== undefined) redirectCache.delete(oldestKey);
  }
  redirectCache.set(key, { value, exp: Date.now() + REDIRECT_CACHE_TTL_MS });
}

// ─────────────────────────────────────────────────────────────────────────────
// Cache-bust endpoint. Hitting this path clears the in-memory redirect cache
// for the worker that serves the request. Handled inside middleware() because
// this Edge-runtime Map is NOT reachable from a Node route handler. The
// external Project Admin tool's Revalidate panel calls this after a redirect
// is edited so the change goes live without waiting for the 30-min TTL.
//
// SECURITY: if REVALIDATE_TOKEN is set in the environment, the caller must
// supply it (?token=… or the x-revalidate-token header) — otherwise the purge
// is rejected. With no token configured (local/staging) it's open, matching the
// existing posture of the sibling /api/revalidate/* routes. Set REVALIDATE_TOKEN
// in production so a random caller can't clear the cache (mild DoS / cache
// stampede). Multi-worker note: an HTTP bust reaches ONE worker; the 30-min TTL
// bounds staleness on the others (or call repeatedly / set a shorter TTL).
const REDIRECT_PURGE_PATH = "/api/revalidate/redirects";
const PURGE_SECRET = process.env.REVALIDATE_TOKEN;

async function fetchRedirectUrlEdge(url: string): Promise<string | null> {
  try {
    const controller = new AbortController();
    // 3-second timeout to prevent middleware from hanging
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const response = await fetch(`${BASE_URL}master/get-redirect-url`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": API_KEY || "",
      },
      body: JSON.stringify({ old_url: url }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) return null;

    const data = await response.json();

    if (data?.statusCode === 200 && data?.data?.NewUrl) {
      return data.data.NewUrl;
    }

    return null;
  } catch {
    // Timeout, network error, or any other failure — just pass through
    return null;
  }
}

// Cached wrapper around fetchRedirectUrlEdge. Serves from the in-memory Map
// when fresh (zero backend calls — the hot path), otherwise fetches once and
// caches the result (hit OR miss). Fail-open semantics are unchanged: a backend
// error resolves to null (cached as a miss) → NextResponse.next().
async function getRedirectCached(url: string): Promise<string | null> {
  const cached = cacheGet(url);
  if (cached !== undefined) {
    return cached.value;
  }
  const value = await fetchRedirectUrlEdge(url);
  cacheSet(url, value);
  return value;
}

/** Routes that should bypass the redirect-lookup entirely */
const SKIP_REDIRECT_ROUTES = [
  "/napes-2026-procurement-resource-claight",
  // DPW copy of the above (2026-08-19). Same reasoning: it is a brand-new
  // campaign URL, so it can NEVER have a legacy redirect mapping — the
  // lookup would be a guaranteed miss costing ~2s of TTFB on a cold worker.
  "/dpw-2026-procurement-resource-claight",
  // User panel routes (forwarded to the panel project in next.config.ts) — no
  // legacy-redirect lookup and no URL normalisation for them (2026-11-24).
  "/account",
  "/accounts",
  "/dashboard",
  "/costmodel",
  "/price-trend-dashboard",
  "/panel-assets",
];

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // ── 0. Cache-bust hook ─────────────────────────────────────────────────
  // Handled here (not as a route handler) because this Edge-runtime Map can't
  // be cleared from a Node route. Clears the redirect cache for this worker.
  if (pathname === REDIRECT_PURGE_PATH) {
    if (PURGE_SECRET) {
      const token =
        req.nextUrl.searchParams.get("token") ||
        req.headers.get("x-revalidate-token");
      if (token !== PURGE_SECRET) {
        return NextResponse.json(
          { purged: false, error: "Unauthorized (bad or missing token)." },
          { status: 401 },
        );
      }
    }
    const cleared = redirectCache.size;
    redirectCache.clear();
    return NextResponse.json({
      purged: true,
      cleared,
      ttlMinutes: REDIRECT_CACHE_TTL_MS / 60000,
      timestamp: new Date().toISOString(),
    });
  }

  // ── 1. Skip the redirect lookup for internal/API + known local routes ───
  // /api/* are never legacy SEO URLs, so the lookup is pure waste there (this
  // also stops client-side /api/* calls — e.g. /api/auth — from paying the
  // redirect tax). SKIP_REDIRECT_ROUTES keeps its prior behaviour.
  if (
    pathname.startsWith("/api") ||
    SKIP_REDIRECT_ROUTES.some((route) => pathname.startsWith(route))
  ) {
    return NextResponse.next();
  }

  const hostUrl = process.env.NEXT_PUBLIC_APP_URL;

  const normalizedUrl = `${hostUrl}${pathname}${search}`;

  // ── 2. Cached redirect resolution (was: a blocking per-request fetch) ───
  // OLD (preserved per repo rule "never delete old code") — the pre-cache
  // version called the backend on EVERY request:
  //   const redirectUrl = await fetchRedirectUrlEdge(normalizedUrl);
  const redirectUrl = await getRedirectCached(normalizedUrl);

  if (redirectUrl) {
    return NextResponse.redirect(redirectUrl, 301);
  }

  return NextResponse.next();
}

// Middleware matcher — excludes static assets at the framework level.
// Next.js will NOT invoke the middleware function for any path matching
// the negative lookahead (static files, images, fonts, etc.)
// This eliminates the overhead of spinning up the function for every request.
//
// NOTE: /api is intentionally still MATCHED here (not excluded) so the
// REDIRECT_PURGE_PATH cache-bust endpoint runs through middleware. The
// pathname.startsWith("/api") guard inside middleware() skips the redirect
// lookup for all other /api/* paths, so they pay no penalty.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|woff|woff2|xml|json|txt)$).*)",
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// ORIGINAL middleware() body (pre-2026-06-29, preserved per repo rule). Made a
// blocking backend call on EVERY request — the site-wide TTFB tax this file's
// cache removes:
//
//   export async function middleware(req: NextRequest) {
//     const { pathname, search } = req.nextUrl;
//     if (SKIP_REDIRECT_ROUTES.some((route) => pathname.startsWith(route))) {
//       return NextResponse.next();
//     }
//     const hostUrl = process.env.NEXT_PUBLIC_APP_URL;
//     const normalizedUrl = `${hostUrl}${pathname}${search}`;
//     const redirectUrl = await fetchRedirectUrlEdge(normalizedUrl);
//     if (redirectUrl) {
//       return NextResponse.redirect(redirectUrl, 301);
//     }
//     return NextResponse.next();
//   }
// ─────────────────────────────────────────────────────────────────────────────
