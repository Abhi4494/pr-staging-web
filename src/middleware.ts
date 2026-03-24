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

export async function middleware(req: NextRequest) {
  const { href, pathname, search } = req.nextUrl;
  const hostUrl = process.env.NEXT_PUBLIC_APP_URL;

  // Exclude static assets, images, and other non-relevant paths from middleware
  const excludePatterns = [
    "/_next/", // Exclude Next.js build files
    "/static/", // Exclude static assets
    "/_next/image", // Exclude image optimization requests
    "image", // Exclude static assets
    "api", // Exclude static assets
    ".webp", // Exclude webp image files
    ".svg", // Exclude svg image files
    ".jpg", // Exclude svg image files
    ".png", // Exclude svg image files
    ".xml", // Exclude svg image files
    ".json",
    ".ico",
  ];

  // If the requested URL contains any of the above patterns, allow it through
  if (excludePatterns.some((pattern) => href.includes(pattern))) {
    return NextResponse.next();
  }

  const normalizedUrl = `${hostUrl}${pathname}${search}`;

  const redirectUrl = await fetchRedirectUrlEdge(normalizedUrl);

  if (redirectUrl) {
    return NextResponse.redirect(redirectUrl, 301);
  }

  return NextResponse.next();
}

// This tells Next.js to apply this middleware to all paths
export const config = {
  matcher: ["/:path*"], // Apply middleware to all URLs
};
