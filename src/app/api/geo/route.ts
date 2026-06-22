// app/api/geo/route.ts
//
// =========================================================================
// Server-side geo-IP lookup proxy (2026-06-22).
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
// (same-origin → no CORS), and this handler calls ipapi server-to-server,
// where CORS does not apply.
//
// ONE PATH ON BOTH ENVIRONMENTS:
// Vercel (used to test changes before pushing) and the prod server run the
// EXACT same code here — both proxy ipapi. We deliberately do NOT special-case
// Vercel's `x-vercel-ip-country` header, so what you verify on Vercel is
// byte-for-byte what runs in prod.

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

export async function GET(request: NextRequest) {
  try {
    // Forward the visitor's real IP so ipapi geolocates the VISITOR, not our
    // server. Behind the reverse proxy (Vercel edge or prod) the client IP is
    // the first entry of x-forwarded-for; fall back to x-real-ip just in case.
    const fwd = request.headers.get("x-forwarded-for") || "";
    const clientIp =
      fwd.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "";

    // With a known client IP, hit the IP-specific endpoint; without one, let
    // ipapi infer from the caller (degrades to our server's region, but the
    // catch below already guards the worst case).
    const url = clientIp
      ? `https://ipapi.co/${clientIp}/json/`
      : "https://ipapi.co/json/";

    const resp = await fetch(url, {
      headers: { Accept: "application/json" },
      // Server-side cache keyed by URL (which includes the IP) — the same
      // visitor won't re-hit ipapi for an hour, easing the free-tier limit.
      next: { revalidate: 3600 },
    });

    if (!resp.ok) throw new Error(`ipapi responded ${resp.status}`);

    const data = await resp.json();
    const country = (data?.country || "us").toLowerCase();

    return NextResponse.json({ country }, { headers: NO_STORE_HEADERS });
  } catch {
    // Network / parse / rate-limit failure → safe default so the phone input
    // still initializes (mirrors the old in-hook `.catch(() => callback("us"))`).
    return NextResponse.json({ country: "us" }, { headers: NO_STORE_HEADERS });
  }
}
