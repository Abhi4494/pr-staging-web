// PriceTrendBanner — SERVER component (intentionally NO "use client").
// ─────────────────────────────────────────────────────────────────────────
// LCP FIX (2026-06-26, perf/lcp-lab-experiments — Lever B).
//
// WHY THIS FILE EXISTS:
//   The resource-center / price-trend detail page's LCP element is this
//   banner's <h1> TEXT (confirmed empirically via a throttled mobile
//   Playwright+CDP trace — see dummy/psi-reports/rc-localhost-lcp-trace-
//   2026-06-26.json). It is NOT an image, so image levers (preload, quality,
//   priority) don't apply. A text LCP is gated by TTFB + render-blocking
//   resources + MAIN-THREAD availability to commit the paint.
//
//   The whole page was previously rendered inside one giant "use client"
//   container (PriceTrendDetailContainer), so the H1 — although present in
//   the SSR HTML — sat INSIDE the client hydration tree. On throttled mobile
//   the multi-second hydration burst (React + Nivo/D3 charts in PriceCarousel)
//   saturates the main thread, and the browser cannot run a paint frame to
//   commit the H1 until hydration yields. In the trace the H1 painted at the
//   exact millisecond the 6,990ms hydration long task ended.
//
//   This component extracts JUST the above-the-fold heading (H1 + breadcrumb
//   + author byline) into a pure SERVER component. When the server page
//   (resource-center/[slug]/page.tsx) renders it and passes it as the
//   `banner` PROP into the client container, Next.js renders it on the server
//   and slots the already-serialized React node into the client tree WITHOUT
//   re-bundling it into client JS (the canonical "pass a Server Component to a
//   Client Component as a prop" pattern). Result: the LCP <h1> is zero-JS
//   static HTML that paints with FCP, fully decoupled from the page's
//   hydration. No hydration work is attached to the LCP element anymore.
//
// SCOPE / SAFETY:
//   The MARKUP here is lifted verbatim from the original Banner.tsx heading
//   <section> (lines ~256-368 of the pre-2026-06-26 Banner) so the rendered
//   DOM/visual is byte-identical. The only structural addition is the
//   `data-pr-banner-section` attribute on the <section> — the extracted
//   mobile sticky strip (BannerEnquireStrip.tsx) now locates this section via
//   document.querySelector instead of the old React ref (the strip can no
//   longer share a ref with this component once they live in separate trees).
//
//   The interactive mobile sticky Enquire-strip that used to live in the same
//   <section>'s sibling is NOT here — it is a separate client island
//   (BannerEnquireStrip) rendered alongside this banner by the container. This
//   component is therefore 100% static and ships no JS.
//
//   All props are plain serializable values (no context, no hooks) so this
//   stays a valid Server Component. WrittenBySection / WrittenByStrip /
//   BreadCrumbs are all "shared" components (no "use client") and render
//   safely on the server.

import React from "react";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import WrittenBySection from "../../common/WrittenBySection";
import type { Author } from "@/lib/author/api";

type Props = {
  productName?: string;
  heading?: string;
  seoData?: Record<string, string>;
  // Author byline — same nullable contract as <WrittenBySection />:
  // null/undefined/[] → no byline rendered. Threaded from the server page
  // after `hasPublicProfile` filtering.
  authors?: Author[] | null;
  // Server-fetched `ModifiedDate` (origin: price-trend product payload). The
  // resource-center route renders the byline with `showLastUpdated={false}`
  // (date not shown here yet), but the prop is threaded so the value is
  // available without re-plumbing if/when the line is enabled.
  modifiedDate?: string;
  // Localized "Written By" label (price-trend localized tree). Falsy → the
  // hardcoded English "Written By" inside WrittenBySection. EN page passes
  // undefined → byte-identical to the prior inline Banner output.
  writtenByLabel?: string;
};

// NOTE: this renders ONLY the heading section. The mobile sticky Enquire-strip
// is rendered separately by the consumer (container) via <BannerEnquireStrip/>.
const PriceTrendBanner = ({
  productName,
  heading,
  seoData,
  authors = [],
  modifiedDate,
  writtenByLabel,
}: Props) => {
  return (
    // `data-pr-banner-section` (2026-06-26): stable hook so the now-separate
    // BannerEnquireStrip client island can observe this section's top-exit via
    // document.querySelector (it can't share the old React ref across trees).
    <section data-pr-banner-section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        {/* Two-column layout on `lg+`: title/breadcrumb LEFT, byline pill
            RIGHT. Below `lg` the columns stack vertically. Identical markup to
            the original inline Banner heading. */}
        <div className="flex flex-col lg:items-stretch lg:justify-between gap-4">
          {/* ---- LEFT: title + breadcrumb ---- */}
          <div>
            {/* LCP ELEMENT. White text on the `pr-gradient-1` background. Now
                pure server HTML (zero JS) — paints at FCP, not gated by the
                client container's hydration. */}
            <h1 className="stn-h1 text-white">{`${productName} ${heading}`}</h1>
            <BreadCrumbs>
              <BreadCrumb
                name="Home"
                classes="text-gray-2/100"
                href="/"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb
                classes="text-gray-2/100"
                href={"/resource-center"}
                name="Resource Center"
                isCurrent={!seoData?.BreadCrumb}
              />
              {/* BUGFIX 2026-07-06 — last crumb was hardcoded to `productName`,
                  so the visible breadcrumb ignored the SEO-admin BreadCrumb value.
                  Now prefers `seoData.BreadCrumb` (falling back to productName, then
                  a generic label), matching the JSON-LD breadcrumbSchema in
                  resource-center/[slug]/page.tsx which already uses
                  `seoData?.BreadCrumb || productName`. `||` (not `??`) so an empty
                  string from the API falls through to productName. */}
              <BreadCrumb
                name={seoData?.BreadCrumb || productName || "Price trend Product Detail"}
                isCurrent={true}
              />
            </BreadCrumbs>
          </div>

          {/* ---- RIGHT: author byline pill ---- */}
          <div className="flex flex-col items-start justify-end gap-3 shrink-0">
            {/* <WrittenBySection /> self-hides on null/empty authors. The
                server page only threads authors after the API succeeds and
                rows pass `hasPublicProfile`. `showLastUpdated={false}` matches
                the original inline Banner (date intentionally not shown on
                this route yet). */}
            <WrittenBySection
              authors={authors}
              lastUpdated={modifiedDate}
              showLastUpdated={false}
              writtenByLabel={writtenByLabel}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceTrendBanner;
