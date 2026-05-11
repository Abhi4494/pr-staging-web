"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
// Author byline pill — wrapper that handles the null/empty/1/N author
// cases. Renders nothing when `authors` is null/undefined/[], so the
// right-column collapses to just the yellow CTA in the no-author state
// (the resource-center authors API isn't wired yet — when it lands,
// the container threads `authors` through and this surface lights up
// automatically without any code change here).
import WrittenBySection from "../../common/WrittenBySection";
import type { Author } from "@/lib/author/api";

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
  // null/undefined/[] → no byline rendered. Currently never passed (the
  // resource-center authors endpoint is not yet available); kept on the
  // prop surface so the future API wiring is a single thread-through
  // change in PriceTrendDetailContainer.
  authors?: Author[] | null;
};
const Banner = ({ productName, heading, seoData, url, authors=[] }: Props) => {
  // Build the pricerequest deep-link the same way <ProcurementBasement />
  // does it (`${url}-price-trends/pricerequest`) so the button lands on the
  // existing /resource-center/[slug]/pricerequest route. Falls back to "#"
  // when `url` is missing so the markup stays valid in degraded states.
  const pricerequestHref = url ? `/resource-center/${url}-price-trends/pricerequest` : "#";

  // ─────────────────────────────────────────────────────────────────────
  // Mobile sticky compact-bar (stakeholder ask, 2026-05-08)
  // ─────────────────────────────────────────────────────────────────────
  // Desktop (lg+) keeps the existing
  //   <div className="lg:sticky lg:top-0 lg:z-10">
  // wrapper around <Banner /> in PriceTrendDetailPageContainer.tsx — that
  // path is unchanged.
  //
  // Mobile (< lg, 1024px Tailwind cutoff): the original banner is too tall
  // (~half the viewport at 425×554) to pin as-is, so when the user scrolls
  // past it we render a SEPARATE position:fixed compact bar at the top
  // showing only a smaller heading + Enquire CTA (breadcrumb omitted per
  // stakeholder spec). When the user is back at the top, the compact bar
  // is invisible and the original banner renders exactly as before.
  //
  // CLS-safety (this is the load-bearing reason for the implementation
  // shape — see project_cls_sitewide_incident memory: V2 mobile CLS is
  // already in the Poor zone, we cannot add layout shifts):
  //   - The original banner stays in NORMAL document flow at FULL height.
  //     No height/font swap on the in-flow element → document layout never
  //     reflows on scroll → no CLS contribution from this surface.
  //   - The compact bar is position:fixed (out of flow). Its appearance
  //     occludes content but does not move any element's flow position,
  //     which is what CLS measures.
  //   - Considered alternatives (sticky + class-swap, sticky + transform,
  //     sticky + clip-path) all either reflow the in-flow box or distort
  //     the visible banner — both are unacceptable trade-offs.
  //
  // Trigger model — TWO signals combined:
  //   isCompactStuck = bannerExitedTop AND !navStripReachedTop
  //
  //   bannerExitedTop:
  //     The banner section's bottom edge has crossed above the viewport
  //     top (boundingClientRect.bottom <= 0). Becomes true on scroll-down
  //     past the banner, false on scroll-up back into it.
  //   navStripReachedTop:
  //     A SENTINEL placed immediately before <HistoricalNav>'s sticky
  //     nav strip (in normal flow, 0-height, non-sticky — see
  //     `[data-pr-historical-nav-sentinel]` in HistoricalNav.tsx) has
  //     scrolled above the viewport top (boundingClientRect.bottom
  //     <= 0). At that moment the sticky strip below has pinned at
  //     top:0 — the compact bar must hide so the strip "takes over",
  //     mirroring the desktop behavior where <Banner>'s lg:sticky
  //     wrapper is naturally bounded by its containing block (the
  //     wrapper <div> in PriceTrendDetailPageContainer.tsx) and
  //     HistoricalNav's `sticky top-0 z-20` then takes over.
  //
  //     IMPORTANT — why a sentinel and NOT observing the strip itself:
  //     position:sticky elements stay "intersecting" both before pinning
  //     (in natural flow, partially in viewport) and after pinning
  //     (rendered at top:0). IO threshold:0 only fires on intersection-
  //     edge crossings, so the natural→pinned transition produces no
  //     event. An earlier iteration of this code observed the strip
  //     directly with a `boundingClientRect.top <= 0` check — that
  //     happened to work on hard refresh (IO fires once on mount with
  //     the strip already pinned, check passes) but failed on
  //     scroll-down from the top (no IO event ever produced when the
  //     strip transitioned to pinned). The sentinel is non-sticky, so
  //     its visibility crossing at viewport top IS a clean threshold
  //     event.
  //
  // Why two observers and not one: the compact bar is `position: fixed`,
  // so unlike the desktop sticky it has NO containing-block boundary —
  // we have to emulate the upper-bound release in JS. Doing the same
  // boundary in CSS (e.g. switching the compact bar to position:sticky)
  // would either show it at scrollY=0 (sticky elements are always
  // visible inside their containing block before pinning) or require
  // restructuring the container — both worse trade-offs than two cheap
  // IOs.
  //
  // IOs are off-main-thread → no scroll listener cost → INP unaffected.
  //
  // matchMedia gate: both IOs are only attached at < lg widths. On lg+
  // the existing sticky wrapper does the work and we want zero JS
  // overhead. The `change` listener re-sets up the observers on
  // responsive-mode toggles / orientation changes so DevTools and
  // tablet-rotation flows both behave correctly.
  //
  // Graceful degradation: if the sentinel element isn't found (e.g.
  // page variant without <HistoricalNav>, or attribute renamed), we
  // skip the second IO and `navStripReachedTop` stays false — the
  // compact bar still works, just without the upper-bound release.
  const sectionRef = useRef<HTMLElement | null>(null);
  const [bannerExitedTop, setBannerExitedTop] = useState(false);
  const [navStripReachedTop, setNavStripReachedTop] = useState(false);
  const isCompactStuck = bannerExitedTop && !navStripReachedTop;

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
      // crossings (e.g. resize from 1100 → 900 → 1100).
      bannerObserver?.disconnect();
      navObserver?.disconnect();
      bannerObserver = null;
      navObserver = null;
      // Reset both signals whenever we (re)enter desktop or (re)setup
      // mobile; desktop never needs the overlay, and on mobile the IOs
      // will fire immediately with the current intersection state to
      // set the correct values.
      setBannerExitedTop(false);
      setNavStripReachedTop(false);
      if (!mql.matches) return; // desktop → existing lg:sticky path handles it

      // ── IO #1: banner section (lower bound — turn compact ON) ───────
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
          { threshold: 0 }
        );
        bannerObserver.observe(bannerNode);
      }

      // ── IO #2: HistoricalNav sentinel (upper bound — turn compact OFF) ─
      // Located via data-attr (`data-pr-historical-nav-sentinel`) on the
      // 0-height non-sticky sentinel placed immediately before the sticky
      // nav strip in HistoricalNav.tsx. Querying the document is fine
      // here because this runs in a useEffect after mount (sibling
      // component is already in the DOM by the time this fires).
      const sentinelNode = document.querySelector<HTMLElement>(
        "[data-pr-historical-nav-sentinel]"
      );
      if (sentinelNode) {
        navObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            // bottom <= 0 means the sentinel has scrolled fully ABOVE
            // the viewport top → the sticky nav strip placed right
            // after it has now pinned at top:0 → compact bar must hide.
            // Once the user scrolls deep past HistoricalNav, the
            // sentinel stays well above viewport so this stays true,
            // keeping the compact bar hidden through the rest of the
            // page (which is the correct UX — the compact bar is a
            // banner-region affordance, not a global nav).
            // On scroll-up, when the sentinel re-enters the viewport
            // from the top (bottom > 0), this flips back to false and
            // the compact bar resumes (subject to bannerExitedTop).
            setNavStripReachedTop(entry.boundingClientRect.bottom <= 0);
          },
          { threshold: 0 }
        );
        navObserver.observe(sentinelNode);
      }
      // No-op if sentinelNode is null — graceful degradation (header).
    };

    setup();
    // Re-run on breakpoint crossings. Modern browsers (project doesn't
    // support IE11) support addEventListener on MediaQueryList directly.
    const onChange = () => setup();
    mql.addEventListener("change", onChange);

    return () => {
      bannerObserver?.disconnect();
      navObserver?.disconnect();
      mql.removeEventListener("change", onChange);
    };
  }, []);

  // Sticky pin lives on the wrapper in PriceTrendDetailContainer
  // (gated to `lg:`) — this section stays unstyled here so the same
  // Banner can be re-used in non-sticky contexts later.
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
        <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between gap-4">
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
          <div className="flex flex-col items-start lg:items-end justify-center gap-3 shrink-0">
            {/* Author byline — <WrittenBySection /> handles the null/empty
                /1/N author cases internally. Currently `authors` is never
                threaded in by the container (resource-center authors API
                pending), so this renders nothing and the right column
                collapses to just the yellow CTA — exactly the desired
                fallback. When the API lands, the container passes
                `authors` through and the byline lights up with zero
                code change here.
                `reverse` flips the avatar/text order at lg+ ONLY (per
                Figma for this route); MCR/PCR banners leave it unset. */}
            <WrittenBySection authors={authors} reverse />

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
            <Link
              href={pricerequestHref}
              className="inline-flex items-center justify-center gap-2 bg-[#FFB83C] hover:bg-[#FFC72C] text-[#06243A] font-bold text-sm leading-normal text-center px-5 py-3 rounded-full whitespace-nowrap transition-colors"
            >
              Enquire for Regular Price
              {/* Inline arrow icon — kept as raw SVG to avoid pulling in
                  another icon dependency for a single glyph. `currentColor`
                  inherits the dark text color so future theming works. */}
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
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* ─────────────────────────────────────────────────────────────────
        Mobile-only compact fixed bar (stakeholder ask, 2026-05-08).
        ─────────────────────────────────────────────────────────────────
        Visible at `< lg` only via `lg:hidden`. Always rendered (not
        conditionally mounted) so the opacity transition runs both ways
        without mount/unmount churn — the only state change is a class
        flip, which is cheap.

        Positioning: `fixed top-0 inset-x-0 z-40` puts it across the top
        of the viewport above page content. z-40 leaves z-50 free for
        any future site-level modal/toast layer.

        Visibility model: opacity + pointer-events toggle on
        `isCompactStuck`. `pointer-events-none` while hidden prevents
        ghost taps on the invisible bar; `aria-hidden` mirrors the same
        gate so screen-readers don't get a duplicate heading announced
        while the original h1 is still on-screen.

        `motion-reduce:transition-none` respects the OS-level reduce-
        motion preference (consistent with existing animations elsewhere
        in this codebase, e.g. the mobile drawer's slide-in).

        IMPORTANT (CLS): position:fixed is out of flow → its appearance
        does NOT shift any other element's layout position → contributes
        zero to CLS. This is the load-bearing property of the design. */}
    <div
      className={`lg:hidden fixed top-0 inset-x-0 z-40 pr-gradient-1 transition-opacity duration-200 motion-reduce:transition-none ${
        isCompactStuck
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isCompactStuck}
    >
      {/* Inner row: title left, CTA right. `stn-pad-x` matches the
          original banner's horizontal rhythm so the compact bar lines
          up with the page gutter. py-3 (12px) keeps the bar short
          (~48–52px on mobile) — that's the "compact" ask. */}
      <div className="stn-pad-x py-3 flex items-center justify-between gap-3">
        {/* Compact title — rendered as <p> (not <h1>) to avoid a
            duplicate-h1 in the DOM (the real h1 is still in the
            original banner above, just scrolled off-view). truncate
            keeps the bar single-line on long product names like
            "Hydrogenated Styrenic Block Copolymer Price Trend and
            Forecast" — the full text remains accessible from the real
            h1 when the user scrolls back up.
            text-base (16px) is the "reduced font-size" per the
            stakeholder spec — the original `stn-h1` is 25px on
            tab-sm (≤767px), so 16px is a clear visual reduction
            while staying readable. */}
        <p className="text-white font-semibold text-base leading-tight truncate">
          {`${productName ?? ""} ${heading ?? ""}`}
        </p>
        {/* Compact CTA — same yellow pill spec as the full banner CTA
            but at a smaller scale (text-xs, px-3 py-2, 12px arrow). The
            label drops "for Regular Price" because the compact bar
            doesn't have horizontal room on a 320–425px viewport.
            tabIndex={isCompactStuck ? 0 : -1} keeps it out of the tab
            order while invisible — paired with `aria-hidden` on the
            parent this avoids focus landing on hidden interactive
            content. */}
        <Link
          href={pricerequestHref}
          tabIndex={isCompactStuck ? 0 : -1}
          className="inline-flex items-center justify-center gap-1 bg-[#FFB83C] hover:bg-[#FFC72C] text-[#06243A] font-bold text-xs leading-normal text-center px-3 py-2 rounded-full whitespace-nowrap transition-colors shrink-0"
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
