// app/api/dpw-geo/route.ts
//
// =========================================================================
// Geo-IP lookup for the DPW landing pages ONLY (2026-08-19).
// =========================================================================
// WHY A SEPARATE ROUTE instead of using /api/geo:
//
// 1. /api/geo CANNOT REPORT FAILURE. On any error it returns
//    `{ country: "us" }` — a placeholder that is byte-identical to a genuine
//    US detection. A caller has no way to tell "the visitor is American" from
//    "the lookup broke". That distinction is the whole point here: these pages
//    must fall back to +31 (Netherlands/Amsterdam) when detection fails, and
//    +1 would be indistinguishable from a real answer.
//
// 2. ipapi.co IS CURRENTLY 403-ing US. Measured 2026-08-19: a direct request
//    to https://ipapi.co/json/ returns 403 Forbidden, and prod's /api/geo
//    consequently returns its `{ country: "us" }` placeholder to every single
//    visitor. Country detection is therefore effectively DEAD SITE-WIDE right
//    now — every phone field on every form shows +1 regardless of location.
//    That is a pre-existing problem on the shared route, NOT something these
//    pages introduced, and fixing it there is a separate call (see below).
//
// 3. The brief for this change was explicitly "dpw related pages not the
//    others", so /api/geo, useCountryData and FormProviderV2 are left exactly
//    as they are. Nothing outside the DPW pages calls this route.
//
// HOW THIS ONE ACTUALLY DETECTS — edge headers first, ipapi only as backup:
// Production sits behind Cloudflare and previews behind Vercel, and BOTH
// already resolve the visitor's country for us and attach it to the request
// (`cf-ipcountry` / `x-vercel-ip-country`). That is free, instant, needs no
// third party, and — unlike ipapi's free tier — cannot be rate-limited or
// quota-exhausted. ipapi stays as a fallback for local dev, where neither
// header exists.
//
// If this proves out, the same header-first approach is worth lifting into the
// shared /api/geo so every other form gets working detection back too. That is
// deliberately NOT done here.

import { NextRequest, NextResponse } from "next/server";

// Depends entirely on the visitor's IP — the CDN in front of www must never
// cache it, or the first visitor's country gets replayed to everyone. Same
// posture as /api/geo and /api/auth.
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
};

// Reading request headers already forces dynamic rendering; declare it anyway
// so this can never be statically optimized.
export const dynamic = "force-dynamic";

/**
 * Is this a usable ISO 3166-1 alpha-2 country code?
 *
 * Rejects Cloudflare's two sentinel values along with anything malformed:
 *   XX — country could not be determined
 *   T1 — request came from the Tor network
 * Both must be treated as "no answer" so the caller falls back rather than
 * trying to look up a country that doesn't exist.
 */
function isUsableCountry(value: string | null): value is string {
  if (!value) return false;
  const v = value.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(v) && v !== "XX" && v !== "T1";
}

/** Shorthand for the two response shapes below. */
function reply(
  country: string | null,
  resolved: boolean,
  source: "cloudflare" | "vercel" | "ipapi" | "none",
) {
  return NextResponse.json(
    { country, resolved, source },
    { headers: NO_STORE_HEADERS },
  );
}

export async function GET(request: NextRequest) {
  // ---------------------------------------------------------------- edge
  // Cloudflare fronts production; Vercel fronts the preview deployments.
  // Whichever is in play has already done the geolocation.
  const cloudflare = request.headers.get("cf-ipcountry");
  if (isUsableCountry(cloudflare)) {
    return reply(cloudflare.toLowerCase(), true, "cloudflare");
  }

  const vercel = request.headers.get("x-vercel-ip-country");
  if (isUsableCountry(vercel)) {
    return reply(vercel.toLowerCase(), true, "vercel");
  }

  // --------------------------------------------------------------- ipapi
  // No edge header — almost always local dev. Try ipapi server-to-server
  // (browsers can't call it directly: its free tier omits the CORS
  // allow-origin header, which is why /api/geo exists at all).
  try {
    // Forward the visitor's real IP so ipapi geolocates the VISITOR rather
    // than our server. Behind a reverse proxy the client IP is the first
    // entry of x-forwarded-for; x-real-ip is the backstop.
    const forwarded = request.headers.get("x-forwarded-for") || "";
    const clientIp =
      forwarded.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "";

    const url = clientIp
      ? `https://ipapi.co/${clientIp}/json/`
      : "https://ipapi.co/json/";

    const resp = await fetch(url, {
      headers: { Accept: "application/json" },
      // Cached server-side by URL (which includes the IP), so a returning
      // visitor doesn't re-hit ipapi for an hour — it is the free tier and it
      // is already rejecting us (see the header note).
      next: { revalidate: 3600 },
    });

    if (!resp.ok) throw new Error(`ipapi responded ${resp.status}`);

    const data = await resp.json();
    const country = typeof data?.country === "string" ? data.country : null;

    if (isUsableCountry(country)) {
      return reply(country.toLowerCase(), true, "ipapi");
    }
    // 200 but no usable country (reserved / private / unroutable IP, or a
    // rate-limit body) — falls through to the honest failure below.
  } catch {
    // Network / parse / 403 / rate limit — falls through.
  }

  // -------------------------------------------------------------- failure
  // The honest answer, and the entire reason this route exists: `country:
  // null` with `resolved: false` says "I don't know", so the caller applies
  // its OWN default (+31) instead of inheriting a hardcoded US.
  return reply(null, false, "none");
}
