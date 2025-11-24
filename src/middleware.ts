import { fetchRedirectUrl } from "@/lib/common/api";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const { href, origin } = req.nextUrl;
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
  const body = href.replace(origin, "https://procurement-resource.vercel.app");

  let redirectUrl: string | null = null;
  console.log("origin v2: ", body);

  console.log("wpefmkdc");

  try {
    // const response = await fetch(`${REDIRECT_API_URL}?url=${pathname}`);
    const response = await fetchRedirectUrl(body);
    if (response) {
      const data = response.data;
      redirectUrl = data.NewUrl.replace(
        "https://procurement-resource.vercel.app",
        origin
      );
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
