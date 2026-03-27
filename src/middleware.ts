import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

async function fetchRedirectUrlEdge(
  url: string
): Promise<string | null> {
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

/** Routes that should bypass the redirect-lookup entirely */
const SKIP_REDIRECT_ROUTES = [
  "/napes-2026-procurement-resource-claight",
];

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Skip redirect lookup for known local routes
  if (SKIP_REDIRECT_ROUTES.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  const hostUrl = process.env.NEXT_PUBLIC_APP_URL;

  const normalizedUrl = `${hostUrl}${pathname}${search}`;

  const redirectUrl = await fetchRedirectUrlEdge(normalizedUrl);

  if (redirectUrl) {
    return NextResponse.redirect(redirectUrl, 301);
  }

  return NextResponse.next();
}

// Middleware matcher — excludes static assets at the framework level.
// Next.js will NOT invoke the middleware function for any path matching
// the negative lookahead (static files, images, fonts, etc.)
// This eliminates the overhead of spinning up the function for every request.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|woff|woff2|xml|json|txt)$).*)",
  ],
};
