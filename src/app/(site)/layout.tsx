/**
 * Site layout — shared shell for every public-facing surface
 * (public, napes, websearch). Owns:
 *   - <head> (font preloads, image preloads, preconnects, analytics + webmaster scripts)
 *   - <body> (antialiased; font CSS variables live on <html> via root layout)
 *   - ClientOnlyWidgets (LiveChat / Cookies / Toast — deferred via requestIdleCallback)
 *
 * What it does NOT own (delegated to children):
 *   - PR_Header / PR_Footer        → (public)/layout.tsx (only the public shell shows them)
 *   - categories / counter values  → (public)/layout.tsx (header/footer consumers)
 *
 * Why split this way (vs. all in root): non-public surfaces (admin dashboard,
 * future websearch, napes campaign) skip header/footer/categories/counters
 * fetches entirely. Smaller bundles + zero counter+category API hits on those
 * routes. (site) still runs the head-script fetch because analytics scripts
 * are needed everywhere a real user lands.
 */
import { fetchHeadScriptCached } from "@/lib/common/api.cached";
import { parseHeadHTML } from "@/lib/parseHeadHtml";
import ClientOnlyWidgets from "@/components/ui/common/ClientOnlyWidgets";

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Single API call here (head scripts only). Counter + categories live in
  // (public) so admin/napes/websearch don't trigger them.
  const headScriptResponse = await fetchHeadScriptCached();

  const { Analytics = "", Webmaster = "" } = headScriptResponse?.data || {};
  const parsedAnalytics = parseHeadHTML(Analytics);
  const parsedWebmaster = parseHeadHTML(Webmaster);

  return (
    <>
      <head>
        {/* =============================================
            FONT PRELOADS: Break HTML → CSS → Font chain.
            Fonts start downloading immediately with HTML.
            ============================================= */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/_next/static/media/5c0c2bcbaa4149ca-s.p.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/_next/static/media/e4af272ccee01ff0-s.p.woff2"
          crossOrigin="anonymous"
        />

        {/* =============================================
            IMAGE PRELOADS — moved out of the site shell 2026-05-04.

            Both preloads below used to live here. Removed:

            (a) homepage-banner.webp preload — was ALSO firing on every
                non-homepage public route (resource-center/[slug], reports,
                etc.), bloating their <head> with a full responsive srcset
                they never used. The "browser drops unused preloads" defense
                is true but they still cost head bytes + parser cycles +
                competed with each route's actual LCP for priority. Moved
                to the homepage page.tsx so it only fires where the banner
                is actually rendered.

            (b) pr_claight_logo.webp preload — was a duplicate. PR_Header's
                <Image priority={true}> already emits a preload at SSR for
                the same asset. Two preloads for one resource just bloated
                the head. Removed the manual one; PR_Header keeps owning it.

            If a non-homepage route ever needs a manual preload (e.g. a
            client-component LCP image where Next.js can't inject one at
            SSR), put it in that route's page.tsx, NOT here.
            ============================================= */}

        {/* =============================================
            PRECONNECTS: Reduce DNS/TLS overhead.
            ============================================= */}
        <link
          rel="preconnect"
          href="https://adminportal-new.procurementresource.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://www.googletagmanager.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {/* Analytics & Webmaster scripts/meta from API */}
        {parsedAnalytics.metaTags}
        {parsedAnalytics.linkTags}
        {parsedWebmaster.metaTags}
        {parsedWebmaster.linkTags}
      </head>
      <body className="antialiased">
        {children}
        <ClientOnlyWidgets />
        {parsedAnalytics.scriptTags}
        {parsedWebmaster.scriptTags}
      </body>
    </>
  );
}
