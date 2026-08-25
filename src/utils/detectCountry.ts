// src/utils/detectCountry.ts
//
// =========================================================================
// Client-side visitor country detection (2026-08-25).
// =========================================================================
// THE GOAL, stated by the user: "the priority is to correctly identify the
// user country every time — the default country is the LAST step when
// everything fails." Everything below is ordered by that rule.
//
// -------------------------------------------------------------------------
// WHY DETECTION WAS BROKEN BEFORE THIS FILE EXISTED
// -------------------------------------------------------------------------
// Every form on the site (and both /dpw pages) resolved the country through a
// SAME-ORIGIN SERVER PROXY — /api/geo, /api/dpw-geo — which then called
// ipapi.co server-to-server. Measured 2026-08-25, that path fails three
// different ways, and all three end at the same wrong answer:
//
//   1. ipapi rate-limits by CALLING IP. Every visitor's lookup went out of one
//      server egress IP, so the free quota was gone almost immediately:
//        HTTP 429 {"error":true,"reason":"RateLimited"}
//
//   2. ipapi blanket-rejects the server runtime's default User-Agent. Same
//      machine, same second, only the UA differing:
//        (Node/undici default) → 429      "curl/8.0.1" → 200 + right country
//        browser-looking UA    → 403 Cloudflare "Just a moment…"
//
//   3. THE EDGE HEADER WE FELL BACK ON DOES NOT EXIST IN PRODUCTION.
//      /api/dpw-geo (and, until now, /api/geo) read `cf-ipcountry`, assuming
//      Cloudflare fronts www. It does not — prod responses carry only
//      `X-Powered-By: ARR/3.0`, with NO `cf-ray` and NO `server: cloudflare`,
//      i.e. the domain is DNS-only / not proxied. So the header is never
//      present, `resolved` is always false, and /dpw sat on its +31 default
//      for every visitor on earth. That is the "+31 in India" report.
//
// -------------------------------------------------------------------------
// THE FIX — ASK FROM THE BROWSER, NOT FROM OUR SERVER
// -------------------------------------------------------------------------
// This is what our sibling site EMR (expertmarketresearch.com) has always
// done, and why its detection has never had this class of failure:
//
//     fetch("https://ipinfo.io/json")
//       .then(r => r.json())
//       .then(d => callback(d.country || "us"))
//
// Calling from the browser fixes causes 1–3 at once:
//   • The request carries the VISITOR's IP, so the provider geolocates the
//     right machine with no header-forwarding to get wrong.
//   • Rate limits are charged to the VISITOR's own IP, so one busy site can't
//     exhaust a shared quota — the exact thing that killed ipapi for us.
//   • It's a real browser request with a real browser UA, so nothing 403s it.
//   • No edge header, no proxy, no server hop.
//
// The original reason for the proxy — "ipapi omits Access-Control-Allow-Origin"
// — simply does not apply to these providers. Verified 2026-08-25, each returns
// `Access-Control-Allow-Origin: *` for our origin.
//
// WHY A CHAIN AND NOT JUST ipinfo: "correctly identify every time" means a
// single provider being down, blocked by an ad-blocker, or over quota must not
// end in the default. Each source below is independently CORS-open, keyless,
// and was verified returning the correct country from India on 2026-08-25.
// They are tried in order until one gives a usable ISO-3166-1 alpha-2 code.

/** Milliseconds any single provider gets before we move to the next one. */
const PER_SOURCE_TIMEOUT_MS = 2500;

/** sessionStorage key — see `readCache`. */
const CACHE_KEY = "pr_geo_country";

export interface DetectedCountry {
  /** Lowercase ISO2 (e.g. "in"), or null when nothing could be resolved. */
  country: string | null;
  /** Which source answered — for debugging; "none" when all failed. */
  source: string;
}

/**
 * A geo provider: a URL plus how to pull the country out of its response.
 * Ordered by preference. All four verified 2026-08-25 as: CORS `*`, no API
 * key, correct country.
 */
const SOURCES: Array<{
  name: string;
  url: string;
  pick: (data: unknown) => unknown;
}> = [
  {
    // EMR's provider — the one proven in production on our sibling site.
    name: "ipinfo",
    url: "https://ipinfo.io/json",
    pick: (d) => (d as { country?: unknown })?.country,
  },
  {
    // Tiny, fast, purpose-built country-only endpoint.
    name: "geojs",
    url: "https://get.geojs.io/v1/ip/country.json",
    pick: (d) => (d as { country?: unknown })?.country,
  },
  {
    // Minimal `{"ip":"…","country":"IN"}` — different infrastructure from the
    // two above, so a shared outage is unlikely to take all three.
    name: "country.is",
    url: "https://api.country.is/",
    pick: (d) => (d as { country?: unknown })?.country,
  },
  {
    // LAST network resort: our own same-origin proxy. Kept in the chain
    // because it is the only source that still works if the visitor's network
    // blocks third-party geo hosts outright (corporate proxies, some
    // ad-blockers). It answers `{ country, resolved, source }` — `resolved:
    // false` means it guessed, so treat that as no answer and let the caller
    // apply its own default.
    name: "api/geo",
    url: "/api/geo",
    pick: (d) => {
      const r = d as { country?: unknown; resolved?: unknown };
      return r?.resolved === false ? null : r?.country;
    },
  },
];

/**
 * Is this a usable ISO 3166-1 alpha-2 code?
 * Rejects Cloudflare's sentinels (XX = unknown, T1 = Tor) and anything
 * malformed, so we fall through to the next source instead of handing
 * intl-tel-input a country that doesn't exist.
 */
function isUsableCountry(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const v = value.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(v) && v !== "XX" && v !== "T1";
}

/**
 * Per-tab cache. The visitor's country cannot change mid-session, so once any
 * provider answers we stop hitting the network entirely — every subsequent
 * form on every subsequent page in the tab reads this. Keeps us far under any
 * free-tier limit and makes the dial code appear instantly on repeat views.
 * Wrapped in try/catch: sessionStorage throws in private mode / when site data
 * is blocked, and a broken cache must never break detection.
 */
function readCache(): string | null {
  try {
    const v = sessionStorage.getItem(CACHE_KEY);
    return isUsableCountry(v) ? v.toLowerCase() : null;
  } catch {
    return null;
  }
}

function writeCache(country: string): void {
  try {
    sessionStorage.setItem(CACHE_KEY, country);
  } catch {
    /* private mode / storage blocked — detection still works, just uncached */
  }
}

/**
 * In-flight de-duplication. /dpw mounts two phone inputs at once (the inline
 * form + the auto-opening modal) and a page can host several forms; without
 * this they would each start their own chain. One lookup per tab, shared.
 */
let inFlight: Promise<DetectedCountry> | null = null;

/** fetch() with a hard timeout, so one hanging provider can't stall the chain. */
async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PER_SOURCE_TIMEOUT_MS);
  try {
    return await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
      // No credentials to third parties, and never let the browser serve a
      // stale country from a previous network.
      credentials: "omit",
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Resolve the visitor's country, trying each source in order.
 *
 * NEVER throws and never invents an answer: `country` is null when every
 * source failed, which is the caller's cue to apply ITS OWN default (+1 for
 * the shared forms, +31 for /dpw). The default is the last step, not a
 * substitute for detection.
 */
export async function detectCountry(): Promise<DetectedCountry> {
  // SSR / non-browser — there is no visitor IP to geolocate here.
  if (typeof window === "undefined") return { country: null, source: "none" };

  const cached = readCache();
  if (cached) return { country: cached, source: "cache" };

  if (inFlight) return inFlight;

  inFlight = (async () => {
    for (const source of SOURCES) {
      try {
        const resp = await fetchWithTimeout(source.url);
        if (!resp.ok) continue; // 403 / 429 / 5xx → next provider
        const data = await resp.json();
        const raw = source.pick(data);
        if (isUsableCountry(raw)) {
          const country = raw.toLowerCase();
          writeCache(country);
          return { country, source: source.name };
        }
        // 200 but no usable country (error body, reserved IP, quota notice)
        // → fall through to the next provider rather than accepting it.
      } catch {
        // Network error, timeout/abort, CORS rejection, blocked by an
        // extension, unparseable body → just try the next one.
      }
    }
    // Every source failed. Say so honestly; the caller decides the default.
    return { country: null, source: "none" };
  })();

  try {
    return await inFlight;
  } finally {
    // Only successful lookups are cached, so clearing this lets a later form
    // retry after a transient total failure.
    inFlight = null;
  }
}
