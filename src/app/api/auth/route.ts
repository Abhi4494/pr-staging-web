// app/api/auth/route.ts

import { NextRequest, NextResponse } from "next/server";

// =========================================================================
// "Always fresh" auth check (2026-06-19).
// =========================================================================
// This response is per-user — it depends entirely on the request's
// `.AspNetCore.Cookies` cookie. With no cache directive, the GET issued by
// `useAuth()` was cacheable by the browser AND by the edge/CDN layer that
// fronts www (the same proxy that serves the legacy .NET app on this domain).
// A logged-OUT response ({ isLoggedIn: false }) could get cached and then
// replayed to a user who had since logged in — so the header button stayed
// "Login" forever. None of the layers vary on Cookie, so the only safe
// posture is to never cache this at all. Mirrors the no-store treatment the
// sitemap / revalidate routes already use on this domain.
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
};

// Reading request cookies already forces dynamic rendering, but declare it
// explicitly so this can never be statically optimized.
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  // Logged in = the legacy .NET cookie OR a user-panel session cookie (2026-11-24).
  // The React user panel now lives on this same origin and its Node API sets the
  // httpOnly cookies `pr_access` / `pr_refresh` on login (cleared on logout), so
  // either one means the header should show "Dashboard" instead of "Login".
  // OLD: const token = request.cookies.get(".AspNetCore.Cookies")?.value;
  const token =
    request.cookies.get(".AspNetCore.Cookies")?.value ||
    request.cookies.get("pr_access")?.value ||
    request.cookies.get("pr_refresh")?.value;

  return NextResponse.json(
    { isLoggedIn: !!token },
    { headers: NO_STORE_HEADERS },
  );
}
