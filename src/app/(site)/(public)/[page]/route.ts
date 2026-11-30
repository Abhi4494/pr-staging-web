// import { fetchRedirectUrl } from "@/lib/common/api";
import { NextResponse } from "next/server";
import { SEO } from "@/data/seoConstants";

// =========================================================================
// Cache-Control headers (2026-06-17) — "always fresh" posture for sitemaps.
// =========================================================================
// Same rationale as /robots.txt (see that route's header note): this
// handler previously sent NO cache directive, leaving the *.xml sitemap
// responses to whatever default Cloudflare / IIS-ARR / the browser chose —
// an unknown staleness window. When SEO updates the sitemap in the admin
// panel, that surprise caching could delay the new sitemap reaching
// crawlers (and `revalidatePath` never touched those upstream layers).
//
// `no-store` makes every layer re-fetch from the admin backend on each
// crawl, so sitemap edits go live immediately. Sitemaps are crawler-only
// XML — not on any user's render path → zero CrUX / Core Web Vitals impact.
const SITEMAP_FRESH_HEADERS = {
  "Content-Type": "application/xml",
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
};

// =========================================================================
// Miss headers (2026-08-19) — stop a miss from being cached ANYWHERE.
// =========================================================================
// This handler is a ROOT-LEVEL single-segment catch-all: it matches ANY
// `/<one-segment>` path that no static route claimed. On production that
// makes it the last thing standing between a visitor and a URL the running
// instance doesn't recognise — including, critically, `/public` assets, which
// fall through to routing when the file isn't on that instance's disk.
//
// WHY THIS MATTERS (diagnosed 2026-08-19 against prod):
//   Prod serves from MORE THAN ONE Next instance behind IIS ARR + PM2, and a
//   stale instance doesn't know newly-added routes. Every miss on such an
//   instance used to return `NextResponse.redirect(...)` — a 307 — and Next
//   served it carrying `Cache-Control: public, max-age=31536000, immutable`.
//   Cloudflare duly cached the REDIRECT for a year:
//     /pr-claight-logo-white.svg -> 307 -> /error-404  (cf HIT, Age 2157)
//   long after the real file was on the origin. A one-second deploy gap could
//   therefore break an asset for twelve months.
//
// These headers make every miss response uncacheable, so a miss can never
// outlive the condition that caused it. They do NOT fix the stale-instance
// root cause (that is a deploy/PM2 concern — all workers must be restarted
// against the new build); they stop it from leaving permanent damage.
const MISS_NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
};

/**
 * Does this path look like a static FILE rather than a page?
 *
 * Matches a short trailing extension: ".svg", ".webp", ".css", ".woff2".
 * Deliberately capped at 5 chars so a page slug that merely contains a dot —
 * "/v2.5-pricing" — is NOT mistaken for an asset and keeps the friendly
 * error page.
 */
const ASSET_EXTENSION = /\.[a-z0-9]{1,5}$/i;

// This function will handle requests to dynamic `.xml` routes
export async function GET(req: Request) {
  const temp = new URL(req.url);

  const { pathname } = temp;

  // Only handle .xml requests (sitemaps) — skip everything else
  if (pathname.split(".").at(-1) !== "xml") {
    /**
     * ASSET-LIKE MISS → honest, uncacheable 404.
     *
     * A missing image/font/stylesheet must never answer with a redirect to an
     * HTML page. Redirecting one is wrong on every axis: the browser reports
     * a broken image either way, and the 307 is what Cloudflare pinned for a
     * year in the incident above. A 404 says exactly what happened and cannot
     * be replayed as a redirect once the file is back.
     *
     * OLD (pre-2026-08-19) — assets took the same redirect as pages:
     *   return NextResponse.redirect(new URL("/error-404", req.url));
     */
    if (ASSET_EXTENSION.test(pathname)) {
      return new NextResponse(null, {
        status: 404,
        headers: MISS_NO_CACHE_HEADERS,
      });
    }

    /**
     * PAGE-LIKE MISS → unchanged destination, but now uncacheable.
     *
     * Kept as a redirect to the friendly /error-404 page so a mistyped URL
     * still lands somewhere useful — changing that is a separate, SEO-visible
     * decision (a redirect reads as a soft-404 to crawlers, where a real 404
     * would be more honest). The only change here is MISS_NO_CACHE_HEADERS,
     * so a miss served by a stale instance can't be cached and replayed to
     * visitors that a healthy instance would have served correctly.
     *
     * NOTE the status stays 307 (NextResponse.redirect's default) — that is
     * the diagnostic tell for this handler. The redirect middleware issues
     * 301, so any 307 to /error-404 in the wild came from HERE, not there.
     */
    // 2026-10-27 (SEO request): a mistyped single-segment URL now keeps its
    // address and answers a real HTTP 404 with the branded /error-404 page
    // body, instead of 307 -> /error-404 (a soft 404 to crawlers). Same
    // MISS_NO_CACHE_HEADERS. If the internal fetch fails we still return a
    // bare 404 — never a redirect. OLD redirect kept below.
    // 2026-10-29 FIX: on prod (IIS ARR -> Node) `req.url`'s origin is the
    // INTERNAL address, so the self-fetch failed and every miss fell through
    // to the bare "Page Not Found" text below. Try the request origin first
    // (works locally + Vercel), then the public site URL (works behind ARR).
    const origins = [temp.origin, SEO.BASE_URL];
    for (const origin of origins) {
      try {
        const page = await fetch(new URL("/error-404", origin), {
          cache: "no-store",
          redirect: "manual",
          signal: AbortSignal.timeout(5000),
        });
        if (page.status === 200) {
          return new NextResponse(await page.text(), {
            status: 404,
            headers: {
              ...MISS_NO_CACHE_HEADERS,
              "Content-Type": "text/html; charset=utf-8",
            },
          });
        }
        console.error("404 page fetch bad status:", origin, page.status);
      } catch (err) {
        console.error("404 page fetch failed:", origin, err);
      }
    }
    return new NextResponse("Page Not Found", {
      status: 404,
      headers: { ...MISS_NO_CACHE_HEADERS, "Content-Type": "text/plain" },
    });
    // OLD:
    // return NextResponse.redirect(new URL("/error-404", req.url), {
    //   headers: MISS_NO_CACHE_HEADERS,
    // });
  }

  try {
    // 2026-09-08 outage-fix: route handlers are server-only, so this is a
    // safe unconditional swap to the internal shortcut when configured
    // (falls back to the public URL when unset). See the full story in
    // src/lib/axios/apiClient.ts.
    // OLD (preserved per memory rule): `${process.env.NEXT_PUBLIC_ADMIN_BASE_URL}/${pathname}`
    const response = await fetch(
      `${process.env.ADMIN_API_INTERNAL_BASE || process.env.NEXT_PUBLIC_ADMIN_BASE_URL}/${pathname}`,
    );
    if (response.status !== 200) {
      // Sitemap upstream said no — uncacheable redirect (see note above).
      return NextResponse.redirect(new URL("/error-404", req.url), {
        headers: MISS_NO_CACHE_HEADERS,
      });
    }
    const xmlText = await response.text();

    return new NextResponse(xmlText, {
      // "always fresh" — see SITEMAP_FRESH_HEADERS note at top of file.
      headers: SITEMAP_FRESH_HEADERS,
    });
  } catch (err) {
    console.error("Error fetching sitemap:", err);
    // Backend unreachable/timed out. Uncacheable for the same reason: this is
    // a transient upstream failure and must not be pinned by the CDN.
    return NextResponse.redirect(new URL("/error-404", req.url), {
      headers: MISS_NO_CACHE_HEADERS,
    });
  }
}

// // import { NextResponse } from 'next/server';
// // import { SitemapStream, streamToPromise } from 'sitemap';
// // // import { Readable } from 'stream';

// // export async function GET() {
// //   // List your routes here. This can be dynamically generated or manually specified.
// //   const pages = [
// //     { url: '/', changefreq: 'daily', priority: 1.0 },
// //     { url: '/about', changefreq: 'monthly', priority: 0.7 },
// //     { url: '/contact', changefreq: 'monthly', priority: 0.7 },
// //     // Add more routes dynamically if needed
// //   ];

// //   // Create a readable stream from your pages array
// //   const stream = new SitemapStream({ hostname: 'http://localhost:3000' });

// //   // Push all URLs to the stream
// //   pages.forEach((page) => {
// //     stream.write(page);
// //   });

// //   stream.end();

// //   // Convert the stream to a string
// //   const sitemap = await streamToPromise(stream).then((data) => data.toString());

// //   // Return the sitemap as a response
// //   return new NextResponse(sitemap, {
// //     headers: {
// //       'Content-Type': 'application/xml',
// //     },
// //   });
// // }
