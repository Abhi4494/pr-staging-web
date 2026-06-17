import { fetchHeadScript } from "@/lib/seo-data/api";
import { NextResponse } from "next/server";

// =========================================================================
// Cache-Control headers (2026-06-17) — "always fresh" posture.
// =========================================================================
// Why: this route previously sent NO cache directive, so whatever sits in
// front of the app (Cloudflare edge / IIS-ARR output cache / browser) was
// free to apply its OWN default heuristic to /robots.txt — an *unknown*
// staleness window we couldn't predict or control. When SEO updates the
// RobotFile in the admin panel, that surprise caching could delay the
// change going live to crawlers.
//
// `no-store` tells every layer (CDN + browser) to never hold a copy, so a
// robots.txt edit surfaces on the very next crawl. Cost is negligible:
// robots.txt is a tiny text file hit infrequently by crawlers (not on any
// user's render path → zero CrUX / Core Web Vitals impact). `revalidatePath`
// only ever cleared Next's OWN cache, which never reached these upstream
// layers — this header is what actually controls them.
//
// `must-revalidate` is belt-and-suspenders: if any intermediary ignores
// `no-store` but honors `max-age`, the `max-age=0` forces a re-check.
// `CDN-Cache-Control` is the Cloudflare/edge-specific knob (honored over
// `Cache-Control` at the edge); set to `no-store` for the same reason.
const ROBOTS_FRESH_HEADERS = {
  "Content-Type": "text/plain",
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
};

const DEFAULT_ROBOTS = `# Allow all crawlers
User-agent: *
Allow: /

# Disallow admin and API routes
Disallow: /api/
Disallow: /admin/
Disallow: /_next/

# Sitemap location
Sitemap: https://procurementresource.com/sitemap.xml`;

export async function GET() {
  try {
    // Step 1: Get the RobotFile URL from the admin panel API
    const seoData = await fetchHeadScript();
    const robotFileUrl = seoData?.data?.RobotFile;

    if (!robotFileUrl) {
      return new NextResponse(DEFAULT_ROBOTS, {
        status: 200,
        // "always fresh" — see ROBOTS_FRESH_HEADERS note at top of file.
        headers: ROBOTS_FRESH_HEADERS,
      });
    }

    // Step 2: Fetch the actual file content from the admin URL
    const fileResponse = await fetch(
      `${process.env.NEXT_PUBLIC_ADMIN_BASE_URL}/${robotFileUrl}`,
    );

    if (!fileResponse.ok) {
      return new NextResponse(DEFAULT_ROBOTS, {
        status: 200,
        // "always fresh" — see ROBOTS_FRESH_HEADERS note at top of file.
        headers: ROBOTS_FRESH_HEADERS,
      });
    }

    const robotsContent = await fileResponse.text();

    // Step 3: Serve it as text/plain on /robots.txt
    return new NextResponse(robotsContent, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  } catch (error) {
    console.error("Error serving robots.txt:", error);
    return new NextResponse(DEFAULT_ROBOTS, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }
}
