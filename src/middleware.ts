import { fetchRedirectUrl } from "@/lib/common/api";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const { href, hostname, pathname, search } = req.nextUrl;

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
    return NextResponse.next(); // Let these paths go through without modification
  }

  // Normalize URL with www and https for production
  let normalizedUrl = href;

  // Only normalize for production domains (not localhost)
  if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
    // Ensure hostname has www and uses https
    const cleanHostname = hostname.startsWith('www.') ? hostname : `www.${hostname}`;
    normalizedUrl = `https://${cleanHostname}${pathname}${search}`;

    if (normalizedUrl !== href) {
      console.log('Original URL:', href);
      console.log('Normalized URL:', normalizedUrl);
      console.log('hostname URL:', hostname);

    }
  }

  let redirectUrl: string | null = null;

  try {
    // Send normalized URL (with www) to redirect API
    const response = await fetchRedirectUrl(normalizedUrl);
    if (response) {
      const data = response.data;
      redirectUrl = data.NewUrl;
    }
  } catch (error) {
    if (false) console.error("Failed to fetch redirect data", error);
  }

  if (redirectUrl) {
    return NextResponse.redirect(redirectUrl, 301);
  }

  return NextResponse.next();
}

// This tells Next.js to apply this middleware to all paths
export const config = {
  matcher: ["/:path*"], // Apply middleware to all URLs
};
