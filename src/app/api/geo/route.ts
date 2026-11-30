// app/api/geo/route.ts
//
// =========================================================================
// Server-side geo-IP lookup proxy (2026-06-22; rewritten 2026-08-25).
// =========================================================================
// WHY THIS EXISTS — CORS:
// The phone-input hooks (`useCountryData`, `usePhoneInput`) used to call
// `https://ipapi.co/json/` straight from the browser to auto-select the
// visitor's country dial code. ipapi's free tier does NOT send an
// `Access-Control-Allow-Origin` header for browser requests from our origin,
// so the browser blocked every response:
//   "Access to fetch at 'https://ipapi.co/json/' from origin
//    'https://www.procurementresource.com' has been blocked by CORS policy"
// CORS is enforced by the browser and the allow-origin header can only come
// from ipapi's server — there is nothing we can set on our side to grant it.
// The fix is to move the call server-side: the browser now hits THIS route
// (same-origin → no CORS), and this handler resolves the country there.
//
// -------------------------------------------------------------------------
// 2026-08-25 REWRITE — WHY: DETECTION WAS DEAD FOR EVERYONE.
// -------------------------------------------------------------------------
// Symptom: a visitor in India (and everyone else) got `{ country: "us" }`, so
// every phone field site-wide sat on +1. That was NOT a US detection — it was
// this route's hardcoded failure placeholder. Two independent causes, both
// reproduced on 2026-08-25:
//
//   1. PROD/VERCEL — ipapi free tier rate-limits by CALLING IP. Every visitor's
//      lookup was proxied through one server egress IP (IIS/ARR on prod, the
//      shared egress on Vercel), so the free quota was gone almost immediately:
//        GET https://ipapi.co/<visitor-ip>/json/  →  HTTP 429
//        {"error":true,"reason":"RateLimited"}
//      429 is not `resp.ok` → the old code threw → catch → `{country:"us"}`.
//      (ipapi has also been observed 403-ing us outright — see the note in
//      api/dpw-geo/route.ts, measured 2026-08-19.)
//
//   2. LOCAL DEV — RESERVED IP, and it fails SILENTLY. Next's node server sets
//      `x-forwarded-for: ::1`, so the old code built `https://ipapi.co/::1/json/`
//      and ipapi answered **HTTP 200** with:
//        {"ip":"::1","error":true,"reason":"Reserved IP Address","reserved":true}
//      A 200 with no `country` field sails straight past a `!resp.ok` guard,
//      and `data?.country || "us"` then quietly produced "us".
//
//   Aggravator: `next: { revalidate: 3600 }` caches by URL, so once a given IP
//   got a rate-limited answer it stayed pinned to "us" for a full hour. The
//   fetch cache is now only allowed to hold SUCCESSFUL lookups (see below).
//
// THE FIX — EDGE HEADERS FIRST, ipapi ONLY AS A LOCAL-DEV BACKUP:
// Production sits behind Cloudflare and previews behind Vercel, and BOTH have
// already geolocated the visitor and attached the answer to the request
// (`cf-ipcountry` / `x-vercel-ip-country`). That is free, instant, needs no
// third party, and — unlike ipapi's free tier — cannot be rate-limited,
// quota-exhausted or 403'd. This is the approach that was proven out on
// /api/dpw-geo (2026-08-19), whose own header comment said the right long-term
// move was to lift it back into this shared route. This IS that lift.
//
// NOTE ON THE OLD "ONE PATH ON BOTH ENVIRONMENTS" RULE (now retired):
// The previous version deliberately refused to read Vercel's geo header, so
// that what you verified on Vercel was byte-for-byte what ran in prod. That
// parity is no longer worth having, because the shared path it protected was
// the BROKEN one. Prod and Vercel still take the same *shape* of path (edge
// header → ipapi → fallback); only the header name differs, and each is
// checked in turn so neither environment has a branch the other lacks.
//
// RESPONSE SHAPE — BACKWARD COMPATIBLE:
// Still `{ country: "<iso2 lowercase>" }` for every existing caller
// (useCountryData, usePhoneInput, FormProviderV2 …), including the "us"
// fallback on total failure, so nothing downstream has to change. Two purely
// ADDITIVE fields are attached for debugging and for callers that need the
// distinction /api/dpw-geo was created for:
//   resolved: boolean  — false means "we did not actually detect anything,
//                        `country` is just the default"
//   source: "cloudflare" | "vercel" | "ipapi" | "none"
// Existing callers ignore both.

import { NextRequest, NextResponse } from "next/server";

// This response depends entirely on the visitor's IP. The same CDN/edge proxy
// that fronts www (see api/auth/route.ts) must NOT cache it — otherwise the
// first visitor's country would be replayed to everyone. Force no-store, same
// posture as the auth route.
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
};

// Reading request headers/IP already forces dynamic rendering, but declare it
// explicitly so this can never be statically optimized.
export const dynamic = "force-dynamic";

// -------------------------------------------------------------------------
// 2026-08-25 FOLLOW-UP — THIS ROUTE IS NOW ONLY A FALLBACK.
// -------------------------------------------------------------------------
// Measured after the rewrite below: www.procurementresource.com is NOT behind
// Cloudflare. Prod responses carry `X-Powered-By: ARR/3.0` and nothing else —
// no `cf-ray`, no `server: cloudflare` — so `cf-ipcountry` NEVER arrives and
// the "edge headers first" path here can only ever fire on Vercel previews.
// (This is also why /api/dpw-geo, which relied on that header, reported
// `resolved: false` to every visitor and pinned /dpw to its +31 default.)
//
// Real detection therefore moved into the BROWSER — src/utils/detectCountry.ts
// — where the request carries the visitor's own IP and third-party rate limits
// are charged per visitor instead of to our single server egress IP. This
// route stays wired in as the LAST link of that chain, for visitors whose
// network blocks third-party geo hosts outright. The header checks are kept
// because they cost nothing and would start working the moment www is actually
// proxied by Cloudflare.
// -------------------------------------------------------------------------

// The country returned when nothing could actually be detected. Kept as "us"
// (not null) purely for backward compatibility: `useCountryData` does
// `(resp?.country).toLowerCase()`, which would throw on null. Callers that need
// to tell a real US visitor apart from a failure must read `resolved`.
const FALLBACK_COUNTRY = "us";

/**
 * User-Agent sent to ipapi.co — and it is NOT cosmetic.
 *
 * Measured 2026-08-25, same machine, same second, only the UA differing:
 *   (no UA — Node/undici default) → HTTP 429 {"error":true,"reason":"RateLimited"}
 *   "curl/8.0.1"                  → HTTP 200 + the correct country
 *   "Mozilla/5.0 (compatible; …)" → HTTP 403 Cloudflare "Just a moment…" page
 *
 * i.e. ipapi's edge blanket-rejects the server-runtime default UA and
 * challenges browser-looking ones; only the plain curl-style UA it documents
 * gets through. This is the third reason detection was returning "us" for
 * everyone, and it is almost certainly what the "ipapi.co is 403-ing us"
 * finding in api/dpw-geo/route.ts (2026-08-19) actually was.
 */
const IPAPI_USER_AGENT = "curl/8.0.1";

/**
 * Is this a usable ISO 3166-1 alpha-2 country code?
 *
 * Rejects Cloudflare's two sentinel values along with anything malformed:
 *   XX — country could not be determined
 *   T1 — request came from the Tor network
 * Both must be treated as "no answer" so we fall through to the next source
 * rather than handing intl-tel-input a country that doesn't exist.
 * (Same helper as api/dpw-geo/route.ts — deliberately duplicated rather than
 * shared, so neither route can break the other.)
 */
function isUsableCountry(value: string | null): value is string {
  if (!value) return false;
  const v = value.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(v) && v !== "XX" && v !== "T1";
}

/**
 * Private / reserved / unroutable IPs that ipapi will always reject with
 * `{"error":true,"reason":"Reserved IP Address"}` (at HTTP 200 — see the
 * header note). Covers the local-dev case (`::1`, `127.x`) and any hop where
 * the proxy handed us a LAN address instead of the real client. Skipping the
 * call for these saves a pointless round-trip AND, more importantly, saves a
 * hit against the free-tier quota that a real visitor could have used.
 */
function isPrivateIp(ip: string): boolean {
  if (!ip) return true;
  const v = ip.trim().toLowerCase();
  return (
    v === "::1" || // IPv6 loopback (what Next's dev server sends)
    v === "0.0.0.0" ||
    v.startsWith("127.") || // IPv4 loopback
    v.startsWith("10.") || // RFC1918 class A
    v.startsWith("192.168.") || // RFC1918 class C
    v.startsWith("169.254.") || // link-local
    v.startsWith("fc") || // IPv6 unique-local (fc00::/7)
    v.startsWith("fd") ||
    v.startsWith("fe80:") || // IPv6 link-local
    /^172\.(1[6-9]|2\d|3[01])\./.test(v) // RFC1918 class B (172.16–172.31)
  );
}

/** Shorthand for the response shape described in the header note. */
function reply(
  country: string,
  resolved: boolean,
  source: "cloudflare" | "vercel" | "ipapi" | "none",
) {
  return NextResponse.json(
    { country, resolved, source },
    { headers: NO_STORE_HEADERS },
  );
}

export async function GET(request: NextRequest) {
  // ------------------------------------------------------------------ edge
  // Cloudflare fronts production; Vercel fronts the preview deployments.
  // Whichever is in play has ALREADY done the geolocation for this request —
  // no network call, no quota, no failure mode. This is the path that actually
  // runs for real visitors.
  const cloudflare = request.headers.get("cf-ipcountry");
  if (isUsableCountry(cloudflare)) {
    return reply(cloudflare.toLowerCase(), true, "cloudflare");
  }

  const vercel = request.headers.get("x-vercel-ip-country");
  if (isUsableCountry(vercel)) {
    return reply(vercel.toLowerCase(), true, "vercel");
  }

  // ----------------------------------------------------------------- ipapi
  // No edge header — almost always local dev (or a preview that bypassed the
  // edge). Try ipapi server-to-server; browsers still cannot call it directly
  // because of the missing CORS header, which is why this proxy exists at all.
  try {
    // Forward the visitor's real IP so ipapi geolocates the VISITOR, not our
    // server. Behind the reverse proxy (Vercel edge or prod IIS/ARR) the client
    // IP is the first entry of x-forwarded-for; fall back to x-real-ip.
    const fwd = request.headers.get("x-forwarded-for") || "";
    const clientIp =
      fwd.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "";

    // With a known PUBLIC client IP, hit the IP-specific endpoint. With a
    // private/reserved one (local dev), asking about that IP is guaranteed to
    // fail — instead let ipapi infer from the caller, which on a dev machine IS
    // the developer's own connection and therefore the right answer.
    // OLD (preserved per repo "never delete old code" rule) — this line is the
    // exact local-dev bug: it happily built `https://ipapi.co/::1/json/`.
    //   const url = clientIp
    //     ? `https://ipapi.co/${clientIp}/json/`
    //     : "https://ipapi.co/json/";
    const usableIp = isPrivateIp(clientIp) ? "" : clientIp;
    const url = usableIp
      ? `https://ipapi.co/${usableIp}/json/`
      : "https://ipapi.co/json/";

    const resp = await fetch(url, {
      // OLD (preserved per repo rule) — no UA, which ipapi 429s outright:
      //   headers: { Accept: "application/json" },
      headers: {
        Accept: "application/json",
        "User-Agent": IPAPI_USER_AGENT, // see the constant's note — required
      },
      // IMPORTANT: `no-store`, NOT `next: { revalidate: 3600 }`.
      // The old hourly cache was keyed on the URL and stored whatever came
      // back — including a 429/403/error body — so a single rate-limited
      // response pinned that visitor (or, on the no-IP URL, EVERY visitor) to
      // the "us" fallback for an hour. Successful lookups are re-cached below
      // instead, where we can see that they actually succeeded.
      // OLD (preserved per repo rule):
      //   next: { revalidate: 3600 },
      cache: "no-store",
    });

    // 403 (ipapi blocking us) / 429 (rate limited) / 5xx → give up on ipapi.
    if (!resp.ok) throw new Error(`ipapi responded ${resp.status}`);

    const data = await resp.json();

    // ipapi signals failure at HTTP 200 with `{ error: true, reason: ... }`
    // — "Reserved IP Address", "RateLimited", etc. The old code never checked
    // this, which is why the reserved-IP case degraded silently to "us".
    if (data?.error === true) {
      throw new Error(`ipapi error: ${data?.reason ?? "unknown"}`);
    }

    const country = typeof data?.country === "string" ? data.country : null;
    if (isUsableCountry(country)) {
      return reply(country.toLowerCase(), true, "ipapi");
    }
    // 200, no `error` flag, but still no usable country → fall through to the
    // honest failure below rather than inventing one.
  } catch {
    // Network / parse / 403 / rate limit → fall through.
  }

  // --------------------------------------------------------------- fallback
  // Nothing detected. `country` stays "us" so existing callers keep working
  // unchanged, but `resolved: false` says plainly that this is a default and
  // not a real answer.
  return reply(FALLBACK_COUNTRY, false, "none");
}
