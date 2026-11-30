import { fetchHeadScript } from "@/lib/seo-data/api";
import { NextResponse } from "next/server";

// =========================================================================
// force-dynamic (2026-08-25) — THE fix for "admin uploads a new robots file
// but /robots.txt keeps serving the old one".
// =========================================================================
// Root cause, measured on prod before this change:
//   GET https://www.procurementresource.com/robots.txt
//     Cache-Control: s-maxage=31536000
//     x-nextjs-cache: HIT
//     x-nextjs-prerender: 1        <-- built once, at BUILD TIME
// This handler used no dynamic API (no request/cookies/headers access), so
// Next.js statically prerendered it during `next build`, froze that output in
// the full-route cache and served it with a ONE-YEAR s-maxage. The handler
// then never ran again — so `fetchHeadScript()` was never re-called and the
// admin panel's new RobotFile was never picked up. Only a rebuild changed it.
//
// Why the 2026-06-17 no-store headers below didn't already fix this: they were
// applied only to the DEFAULT_ROBOTS fallback exits, not to the success exit
// that actually serves the admin file — so the real response carried no cache
// directive and Next's own prerender header (s-maxage) won.
//
// Why /sitemap.xml never had this bug despite identical caching intent: it is
// served by the `[page]` catch-all route handler, and a DYNAMIC segment with
// no generateStaticParams can never be prerendered — so it re-ran every hit.
// /robots.txt sits on a STATIC segment, which is prerenderable. That asymmetry
// is the whole difference.
//
// `force-dynamic` opts this route out of static generation entirely: the GET
// handler re-runs on every request, re-reads RobotFile from the admin API and
// re-pulls the file body. Cost is nil — robots.txt is crawler-only, off every
// user's render path, so there is zero LCP/TTFB/FCP/CLS/INP/TTI impact.
//
// Side benefit: the route is no longer executed during `next build`, so a
// backend outage at build time can no longer bake DEFAULT_ROBOTS into a
// year-long cached response.
export const dynamic = "force-dynamic";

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
    // 2026-09-08 outage-fix: route handlers are server-only, so this is a
    // safe unconditional swap to the internal shortcut when configured
    // (falls back to the public URL when unset). See the full story in
    // src/lib/axios/apiClient.ts.
    // OLD (preserved per memory rule): `${process.env.NEXT_PUBLIC_ADMIN_BASE_URL}/${robotFileUrl}`
    const fileResponse = await fetch(
      `${process.env.ADMIN_API_INTERNAL_BASE || process.env.NEXT_PUBLIC_ADMIN_BASE_URL}/${robotFileUrl}`,
      {
        // Belt-and-braces: Next 15 already defaults fetch to no-store (and
        // force-dynamic above would too), but stating it explicitly keeps the
        // "never serve a stale robots body" intent from silently regressing if
        // the framework default flips back, as it did between 14 and 15.
        cache: "no-store",
      },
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
      // 2026-08-25: the success exit — the branch that actually serves the
      // admin-uploaded file — was the ONE path still missing these headers.
      // OLD: headers: { "Content-Type": "text/plain" },
      headers: ROBOTS_FRESH_HEADERS,
    });
  } catch (error) {
    console.error("Error serving robots.txt:", error);
    return new NextResponse(DEFAULT_ROBOTS, {
      status: 200,
      // 2026-08-25: was the last branch still sending a bare Content-Type with
      // NO cache directive. `force-dynamic` stops *Next* caching this, but a
      // directive-less response still lets the browser / IIS-ARR apply their
      // own heuristic freshness — so a transient backend outage could get the
      // DEFAULT_ROBOTS fallback pinned in front of crawlers well after the API
      // recovered. All four exits now share the "always fresh" headers.
      // OLD: headers: { "Content-Type": "text/plain" },
      headers: ROBOTS_FRESH_HEADERS,
    });
  }
}
