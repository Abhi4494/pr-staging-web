"use client";
import React, { useEffect, useRef, useState } from "react";
// `Link` (next/link) is used ONLY by the mobile Enquire-strip CTA
// (rendered as a fragment sibling at the bottom of this component's
// return). The lg+ banner-row "Enquire for Regular Price" CTA that
// previously also used `Link` is still commented out.
import Link from "next/link";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
// Author byline pill — wrapper that handles the null/empty/1/N author
// cases. Renders nothing when `authors` is null/undefined/[], so the
// right-column simply collapses in the no-author or failed-author-API state.
// Resource-center authors were wired on 2026-06-04; failures stay fail-soft
// because the server data boundary filters bad/missing rows before this
// client banner sees them.
import WrittenBySection from "../../common/WrittenBySection";
import type { Author } from "@/lib/author/api";
// `usePriceTrendProduct` — reads the server-fetched `modifiedDate`
// (`ModifiedDate` on the price-trend product payload, threaded via
// PriceTrendDetailContainer's context) so it can be forwarded to
// <WrittenBySection lastUpdated> as the "Last Updated <date>" banner
// line. Moved here 2026-05-18 from the retired in-column PriceCarousel
// badge so this route's "Last Updated" treatment matches the MCR / PCR /
// cost-analysis / preseability report routes. Same circular-import shape
// PriceCarousel already relies on safely (context read at call time, not
// module-eval time).
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import { pathForPriceTrendProduct } from "@/lib/price-trends/lang";

type Props = {
  productName?: string;
  heading?: string;
  seoData?: Record<string, string>;
  // `url` is the slug-without-`-price-trends` (already in
  // PriceTrendDetailContainer's context). Threaded in so the new
  // "Enquire for Regular Price" CTA can deep-link to the existing
  // /resource-center/{url}-price-trends/pricerequest route without
  // having to call useParams() / re-derive the slug here.
  url?: string;
  // Optional author array, same nullable contract as <WrittenBySection />:
  // null/undefined/[] → no byline rendered. Threaded from the
  // resource-center server page after `hasPublicProfile` filtering, so a
  // failed/malformed authors response cannot crash this banner.
  authors?: Author[] | null;
};
const Banner = ({ productName, heading, seoData, url, authors=[] }: Props) => {
  // "Last Updated <date>" banner line (2026-05-18) — pulled off the
  // shared price-trend context (origin: server `ModifiedDate`). Forwarded
  // to <WrittenBySection lastUpdated> below; falsy/blank → that wrapper
  // drops the line entirely and, with authors also empty, still renders
  // nothing (no shell, CLS-safe — unchanged fallback). This replaces the
  // retired in-column PriceCarousel "Last Updated" badge.
  const { modifiedDate, staticWords, langCode } = usePriceTrendProduct();
  // Build the pricerequest deep-link the same way <ProcurementBasement />
  // does it so the strip CTA lands on the existing
  // /resource-center/[slug]/pricerequest route. Falls back to "#" when `url`
  // is missing so the markup stays valid in degraded states. (Currently
  // consumed ONLY by the mobile sticky Enquire-strip below; the lg+ banner-row
  // CTA that previously also used this is still commented out.)
  //
  // ORIGINAL (EN-only — always /resource-center/{url}-price-trends/pricerequest,
  // so on a localized page the CTA pointed at the English pricerequest page):
  //   const pricerequestHref = url
  //     ? `/resource-center/${url}-price-trends/pricerequest`
  //     : "#";
  // Now: when a langCode is present (localized route) the shared PT URL builder
  // emits /{lang}/resource-center/{url}-price-trends/pricerequest; EN keeps the
  // un-prefixed path (pathForPriceTrendProduct defaults to EN). The "-price-trends"
  // suffix is added by the builder, so we pass the bare `url`.
  const pricerequestHref = url
    ? pathForPriceTrendProduct(url, langCode || "EN", "pricerequest")
    : "#";

  // ─────────────────────────────────────────────────────────────────────
  // Mobile sticky Enquire-strip (2026-05-12 — re-introduced)
  // ─────────────────────────────────────────────────────────────────────
  // Below lg (1024px), render a SEPARATE position:fixed strip at the top
  // of the viewport once the user scrolls past the banner — styled in the
  // visual language of the dark amber Enquire CARD (see PriceCarousel's
  // CustomCarouselProduct). lg+ keeps NO sticky behavior at all (the
  // banner sits in plain flow, no pin) — IOs are matchMedia-gated to
  // < lg so we pay zero JS cost on desktop.
  //
  // Architectural identical to the previous mobile compact-bar (commit
  // 3698ba99) — only the strip's visual treatment changed (banner-title
  // strip → card-styled strip with the same dark gradient + amber pill
  // badge + yellow CTA the new Enquire card uses).
  //
  // CLS-safety: position:fixed is out of flow, so the strip's appearance
  // does NOT shift any in-flow element. CLS-neutral by construction.
  //
  // Trigger model — TWO signals combined (unchanged from the prior impl):
  //   isStripStuck = bannerExitedTop AND !navStripReachedTop
  //
  //   bannerExitedTop:
  //     The banner section's bottom edge has crossed above the viewport
  //     top (boundingClientRect.bottom <= 0). True on scroll-down past
  //     the banner, false on scroll-up back into it.
  //
  //   navStripReachedTop:
  //     A SENTINEL placed immediately before <HistoricalNav>'s sticky
  //     nav strip (0-height non-sticky, in normal flow — see
  //     `[data-pr-historical-nav-sentinel]` in HistoricalNav.tsx) has
  //     scrolled fully above the viewport top. At that moment the
  //     sticky strip below it has pinned at top:0 → the Enquire-strip
  //     yields ("natural scroll up", per stakeholder ask).
  //
  // Why a sentinel and not observing the strip itself: position:sticky
  // elements stay intersecting both before AND after pinning, so an IO
  // at threshold:0 never fires at the natural→pinned transition. A
  // non-sticky 0-height sentinel changes intersection state cleanly at
  // exactly the pinning moment (its bottom crosses y=0).
  //
  // IOs are off-main-thread → no scroll listener cost → INP unaffected.
  //
  // matchMedia gate: both IOs only attach at < lg widths. On lg+ the
  // banner is plain in-flow and we want zero JS overhead. The `change`
  // listener re-sets up the observers on responsive-mode toggles /
  // orientation changes so DevTools and tablet-rotation flows behave.
  //
  // Graceful degradation: if the sentinel element isn't found (e.g.
  // future page variant without <HistoricalNav>), the second IO is
  // skipped and `navStripReachedTop` stays false — the strip still
  // works, just without the upper-bound release.
  const sectionRef = useRef<HTMLElement | null>(null);
  const [bannerExitedTop, setBannerExitedTop] = useState(false);
  const [navStripReachedTop, setNavStripReachedTop] = useState(false);
  const isStripStuck = bannerExitedTop && !navStripReachedTop;

  useEffect(() => {
    // 1023.98px = "anything below Tailwind lg (1024px)". Using .98 rather
    // than 1023 to avoid a one-pixel dead zone at exactly 1023.5px on
    // fractional-DPR displays.
    const mql = window.matchMedia("(max-width: 1023.98px)");
    let bannerObserver: IntersectionObserver | null = null;
    let navObserver: IntersectionObserver | null = null;

    const setup = () => {
      // Always tear down previous observers before deciding whether to
      // create new ones — guarantees idempotent setup on breakpoint
      // crossings (e.g. resize 1100 → 900 → 1100).
      bannerObserver?.disconnect();
      navObserver?.disconnect();
      bannerObserver = null;
      navObserver = null;
      // Reset both signals on every (re)setup. Desktop never needs the
      // overlay, and on mobile the IOs will fire immediately with the
      // current intersection state and set the correct values.
      setBannerExitedTop(false);
      setNavStripReachedTop(false);
      if (!mql.matches) return; // desktop → no strip, no observers

      // ── IO #1: banner section (lower bound — turn strip ON) ────────
      const bannerNode = sectionRef.current;
      if (bannerNode) {
        bannerObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            // Use boundingClientRect.bottom rather than isIntersecting
            // so we only flip on top-exit, not on bottom-enter (which
            // happens on page-load when the document is restored to a
            // mid-scroll position).
            setBannerExitedTop(entry.boundingClientRect.bottom <= 0);
          },
          { threshold: 0 },
        );
        bannerObserver.observe(bannerNode);
      }

      // ── IO #2: HistoricalNav sentinel (upper bound — turn strip OFF) ─
      // Located via data-attr on the 0-height non-sticky sentinel
      // placed immediately before the sticky nav strip in
      // HistoricalNav.tsx. Querying the document is fine here because
      // this runs in a useEffect after mount (sibling component is
      // already in the DOM by the time this fires).
      const sentinelNode = document.querySelector<HTMLElement>(
        "[data-pr-historical-nav-sentinel]",
      );
      if (sentinelNode) {
        navObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            // bottom <= 0 → sentinel scrolled fully above viewport top →
            // sticky nav strip pinned at top:0 → Enquire-strip yields.
            // Stays true through the rest of the page (correct UX: the
            // strip is a banner-region affordance, not global nav).
            // On scroll-up, when the sentinel re-enters the viewport
            // from the top, this flips back to false and the strip
            // resumes (subject to bannerExitedTop).
            setNavStripReachedTop(entry.boundingClientRect.bottom <= 0);
          },
          { threshold: 0 },
        );
        navObserver.observe(sentinelNode);
      }
      // No-op if sentinelNode is null — graceful degradation.
    };

    setup();
    const onChange = () => setup();
    mql.addEventListener("change", onChange);

    return () => {
      bannerObserver?.disconnect();
      navObserver?.disconnect();
      mql.removeEventListener("change", onChange);
    };
  }, []);

  // ─────────────────────────────────────────────────────────────────────
  // Enquire-strip styles — match the Enquire CARD's visual language
  // (see PriceCarousel.tsx CustomCarouselProduct). Tailwind can't
  // express the layered radial-+linear gradient or the multi-layer
  // box-shadow on the CTA, so we lift them into named style objects
  // here. Values are pixel-equal to the card's outer container + CTA
  // (card spec from design handoff, applied verbatim).
  // ─────────────────────────────────────────────────────────────────────
  const stripBgStyle: React.CSSProperties = {
    background:
      "radial-gradient(141.42% 141.42% at 0% 0%, rgba(61, 39, 0, 0.45) 0%, rgba(61, 39, 0, 0.00) 55%), radial-gradient(141.42% 141.42% at 100% 100%, rgba(61, 39, 0, 0.30) 0%, rgba(61, 39, 0, 0.00) 55%), linear-gradient(152deg, #061427 0%, #062234 55%, #684508 100%)",
  };
  // Strip heading — REUSES the Enquire card's bold-white heading spec
  // verbatim (color/text-shadow/font/size/weight from the design
  // handoff for the card's "Enquire for the latest <product> price"
  // h4) so the strip reads as a horizontally-condensed version of the
  // card. Truncation is handled at the JSX level via Tailwind
  // `truncate` (which requires the element to be block/flex AND have
  // `min-w-0` on its flex parent so overflow can clip — both applied
  // below) so long product names get an ellipsis on a single line
  // instead of wrapping.
  const stripHeadingStyle: React.CSSProperties = {
    color: "#FFF",
    textShadow: "0 0 24px rgba(61, 39, 0, 0.40)",
    fontFamily: "Inter",
    fontSize: "14px",
    fontWeight: 800,
    lineHeight: "normal",
  };
  // Compact yellow CTA pill — same colour tokens + box-shadow layers as
  // the card CTA. Type drops to 12px and padding tightens for strip
  // density on a 320–425px viewport.
  const stripCtaStyle: React.CSSProperties = {
    borderRadius: "999px",
    background: "#FFB83C",
    boxShadow:
      "0 0 0 1px rgba(255, 255, 255, 0.40) inset, 0 8px 24px -6px rgba(61, 39, 0, 0.80), 0 0 28px 0 rgba(61, 39, 0, 0.50)",
    color: "#06243A",
    fontFamily: "Inter",
    fontSize: "12px",
    fontWeight: 700,
    lineHeight: "normal",
    textAlign: "center",
  };

  return (
    <>
    <section ref={sectionRef} className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        {/* Two-column layout on `lg+`: title/breadcrumb LEFT, byline pill +
            yellow CTA RIGHT. Below `lg` the columns stack vertically
            (title/breadcrumb on top, byline+CTA underneath).
            `lg:items-stretch` lets the right column inherit the full
            height of the left column on lg+, and the right column itself
            uses `justify-center` to vertically center the byline+CTA
            group within that height. */}
        <div className="flex flex-col lg:items-stretch lg:justify-between gap-4">
          {/* ---- LEFT: title + breadcrumb (unchanged) ---- */}
          <div>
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
                isCurrent={!(seoData?.BreadCrumb)}
              />
              <BreadCrumb name={productName??"Price trend Product Detail"} isCurrent={true} />
            </BreadCrumbs>
          </div>

          {/* ---- RIGHT: byline pill + "Enquire for Regular Price" CTA ----
              Stacks vertically (pill on top, CTA below) and aligns to the
              right edge of the banner on lg+ so it visually balances the
              h1/breadcrumb column. `justify-center` vertically centers
              the byline+CTA group inside the column (which inherits the
              left column's height via the parent's `lg:items-stretch`).
              `shrink-0` prevents the column from squeezing the pill on
              narrow desktop widths. */}
          <div className="flex flex-col items-start justify-end gap-3 shrink-0">
            {/* Author byline — <WrittenBySection /> handles the null/empty
                /1/N author cases internally. The server page only threads
                authors after the API succeeds and rows pass
                `hasPublicProfile`. Failed API, empty list, or malformed
                rows -> nothing renders here (no empty shell, no crash).
                `reverse` flips the avatar/text order at lg+ ONLY (per
                Figma for this route); MCR/PCR banners leave it unset. */}
            {/* `lastUpdated` (2026-05-18): the "Last Updated <date>"
                line now lives here via the shared WrittenBySection (was
                the in-column PriceCarousel badge) so this route matches
                the MCR/PCR/cost-analysis/preseability banners. With
                `authors` still empty on this route the wrapper renders
                ONLY the date line; blank `modifiedDate` → nothing. */}
            <WrittenBySection
              authors={authors}
              lastUpdated={modifiedDate}
              showLastUpdated={false} // Explicitly hide the "Last Updated" line for now since its not required yet
              writtenByLabel={staticWords?.written_by}
            />

            {/* Yellow CTA. Pill-shaped, golden bg with dark text + trailing
                right-arrow glyph, matching the design spec screenshot.
                `inline-flex items-center gap-2` keeps the arrow aligned
                with the label baseline. `whitespace-nowrap` prevents the
                label from wrapping when the banner gets narrow. */}
            {/*
              Spec lock-in (per design handoff):
                background : #FFB83C
                color      : #06243A
                font       : Inter 14px / 700 / line-height: normal
                text-align : center
              Tailwind tokens chosen to match exactly:
                - bg-[#FFB83C]            → spec background
                - text-[#06243A]          → spec foreground
                - font-bold (700)         → matches weight 700 (NOT font-semibold/600)
                - text-sm (14px)          → matches 14px (no responsive bump — stays 14px on all viewports)
                - leading-normal          → CSS `line-height: normal` equivalent
                - text-center             → spec text-align
                - font-inter is the project default body font (set globally via
                  --font-inter), so no explicit family class is needed here.
            */}
            {/* "Enquire for Regular Price" yellow CTA — COMMENTED OUT
                2026-05-12 per stakeholder ask. The right column now
                collapses to just <WrittenBySection /> above, which
                self-hides when authors are absent or filtered out. Restore
                this block AND the `pricerequestHref` const above together
                when re-enabling. */}
            {/* <Link
              href={pricerequestHref}
              className="inline-flex items-center justify-center gap-2 bg-[#FFB83C] hover:bg-[#FFC72C] text-[#06243A] font-bold text-sm leading-normal text-center px-5 py-3 rounded-full whitespace-nowrap transition-colors"
            >
              Enquire for Regular Price
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link> */}
          </div>
        </div>
      </div>
    </section>

    {/* ─────────────────────────────────────────────────────────────────
        Mobile-only sticky Enquire-strip (2026-05-12)
        ─────────────────────────────────────────────────────────────────
        Visible at `< lg` only (`lg:hidden`). Always rendered (not
        conditionally mounted) so the opacity transition runs both ways
        without mount/unmount churn — the only state change is a class
        flip, which is cheap.

        Positioning: `fixed top-0 inset-x-0 z-40` overlays the top of
        the viewport. z-40 leaves z-50 free for any future site-level
        modal/toast layer.

        Visibility model: opacity + pointer-events toggle on
        `isStripStuck`. `pointer-events-none` while hidden prevents
        ghost taps on the invisible strip; `aria-hidden` mirrors the
        same gate so screen-readers don't get a duplicate announcement
        while the original heading and Enquire CARD are on-screen.

        `motion-reduce:transition-none` respects the OS-level reduce-
        motion preference (consistent with the prior compact-bar impl
        and the mobile drawer's slide-in).

        IMPORTANT (CLS): position:fixed is out of flow → its appearance
        does NOT shift any other element's layout position → contributes
        zero to CLS. This is the load-bearing property of the design. */}
    <div
      style={stripBgStyle}
      className={`lg:hidden fixed top-0 inset-x-0 z-40 transition-opacity duration-200 motion-reduce:transition-none ${
        isStripStuck
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isStripStuck}
    >
      {/* Inner row: heading LEFT, yellow CTA RIGHT. `stn-pad-x` matches
          the rest of the page rhythm so the strip lines up with the
          page gutter. py-2.5 (10px) keeps the strip short on a 320px
          viewport while leaving room for the heading + pill button. */}
      <div className="stn-pad-x py-2.5 flex items-center justify-between gap-3">
        {/* Strip heading — same copy as the Enquire CARD's h4
            ("Enquire for the latest <product> price"). Rendered as <p>
            (not h4) to avoid duplicate landmark headings in the DOM
            while the original card is still on the page just scrolled
            off-view.
            Truncation contract: `min-w-0` on this flex item lets the
            child shrink below its content's intrinsic width (the
            default `min-width: auto` on flex items would otherwise
            prevent overflow), and `truncate` (Tailwind:
            overflow:hidden + text-overflow:ellipsis + white-space:nowrap)
            then clips with an ellipsis on a single line for long
            product names — matches the prior compact-bar truncate
            behavior per stakeholder ask. */}
        <p
          style={stripHeadingStyle}
          className="min-w-0 flex-1 truncate"
        >
          Enquire for the latest {productName ?? ""} price
        </p>

        {/* Compact CTA. Same colour tokens + box-shadow as the card
            CTA, scaled down (text-xs, px-3 py-2, 12px arrow) for strip
            density. `tabIndex={isStripStuck ? 0 : -1}` keeps it out of
            the tab order while invisible — paired with `aria-hidden`
            on the parent this avoids focus landing on hidden
            interactive content. */}
        <Link
          href={pricerequestHref}
          tabIndex={isStripStuck ? 0 : -1}
          style={stripCtaStyle}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 whitespace-nowrap shrink-0"
        >
          Enquire
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
    </>
  );
};

export default Banner;
