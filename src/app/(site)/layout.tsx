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
            IMAGE PRELOADS: LCP banner + logo.
            HomePageBanner is a client component so Next.js Image
            priority= can't inject this at SSR time — must be manual.
            NOTE: This preload is homepage-specific. Non-public surfaces
            still receive it (cheap — preload is async, browser drops it
            if not used). If it ever becomes a problem, move to (public).
            ============================================= */}
        <link
          rel="preload"
          as="image"
          href="/_next/image?url=%2Fhomepage-banner.webp&w=828&q=75"
          imageSrcSet="/_next/image?url=%2Fhomepage-banner.webp&w=640&q=75 640w, /_next/image?url=%2Fhomepage-banner.webp&w=828&q=75 828w, /_next/image?url=%2Fhomepage-banner.webp&w=1200&q=75 1200w, /_next/image?url=%2Fhomepage-banner.webp&w=1920&q=75 1920w"
          imageSizes="100vw"
          fetchPriority="high"
        />

        {/* Logo preload (PR_Header LCP candidate on most public routes) */}
        <link
          rel="preload"
          as="image"
          href="/pr_claight_logo.webp"
          type="image/webp"
          fetchPriority="high"
        />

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
        {parsedAnalytics.scriptTags}
        {parsedWebmaster.scriptTags}
      </head>
      <body className="antialiased">
        {children}
        <ClientOnlyWidgets />
      </body>
    </>
  );
}
