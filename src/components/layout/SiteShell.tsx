/**
 * SiteShell — the <head> + <body> pair shared by EVERY public-facing surface.
 *
 * WHY THIS FILE EXISTS (2026-08-26 — root-layout split)
 * ----------------------------------------------------
 * This is the ENTIRE former body of `src/app/(site)/layout.tsx`, lifted out
 * verbatim so that two different root layouts can render the identical shell:
 *
 *   src/app/(site)/layout.tsx                          → <html lang="en">
 *   src/app/(lang)/language_pages/[lang_code]/layout.tsx → <html lang={lang}>
 *
 * The localized tree needs its own root layout (that is the whole point of the
 * split — `<html>` may only be rendered by a root layout, and a root layout
 * cannot read the `[lang_code]` param unless the segment sits UNDER it). Rather
 * than copy-pasting the head/preloads/analytics into a second layout and
 * letting the two drift, both layouts render <SiteShell>.
 *
 * Output is byte-identical to the pre-split (site) layout, so no CWV metric
 * moves: same preloads, same preconnects, same script placement, same
 * ClientOnlyWidgets position at the end of <body>.
 *
 * Owns:
 *   - <head> (font preloads, preconnects, analytics + webmaster meta/link tags)
 *   - <body> (antialiased; the font CSS variables live on <html>, set by the
 *     root layout that renders this)
 *   - ClientOnlyWidgets (LiveChat / Cookies / Toast / FloatingNav — deferred
 *     via requestIdleCallback)
 *   - the analytics + webmaster <script> tags, at the end of <body>
 *
 * Does NOT own (still delegated):
 *   - <html>                       → each root layout
 *   - PR_Header / PR_Footer        → PublicChrome (public surfaces only)
 *   - categories / counter values  → PR_HeaderServer / PR_FooterServer
 *
 * The (dashboard) surface deliberately does NOT use this component: admins get
 * no analytics, no GTM, no widgets. It renders its own bare <body>.
 */
import { fetchHeadScriptCached } from "@/lib/common/api.cached";
import { parseHeadHTML } from "@/lib/parseHeadHtml";
import ClientOnlyWidgets from "@/components/ui/common/ClientOnlyWidgets";

export default async function SiteShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Single API call here (head scripts only). Counter + categories live in
  // PR_HeaderServer / PR_FooterServer so admin/napes/websearch don't trigger
  // them.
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

            The hashes are content-addressed by next/font. They stay valid
            after the 2026-08-26 root-layout split because both root layouts
            import the SAME loader instances from src/app/fonts.ts.
            ============================================= */}
        {/* Hardcoded Lora + Inter font preloads removed 2026-12-22 — next/font emits its own; restore from note 1 at bottom of file. */}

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

/*
 * NOTES
 * 1. (2026-12-22) REMOVED the two hardcoded font preloads (Lora + Inter). next/font already emits correct preloads for both in <head>
 *    (verified in served HTML). The Inter hash had gone stale (e4af272ccee01ff0 -> 404 on every page), and hardcoded content hashes
 *    break again whenever next/font's files change. ROLLBACK = paste these two links back where the marker comment is (hashes valid
 *    as of 2026-12-22; if they 404, re-read them from the `src:url(/_next/static/media/...p.woff2)` lines in the built CSS):
 *
 *        <link rel="preload" as="font" type="font/woff2"
 *          href="/_next/static/media/5c0c2bcbaa4149ca-s.p.woff2" crossOrigin="anonymous" />   // Lora
 *        <link rel="preload" as="font" type="font/woff2"
 *          href="/_next/static/media/586e57b3d60ee73a-s.p.woff2" crossOrigin="anonymous" />   // Inter
 */
