"use client";

// ============================================================================
// PtMobileCtaBar  —  mobile top-fixed Enquire-strip (clean route)
// ----------------------------------------------------------------------------
// Mobile-only (`< lg`) sticky CTA for /price-trends/[slug] (the zero-CLS
// clean route — sibling of /resource-center/[slug]). Replaces the previous
// BOTTOM-fixed `MobileCtaBar` that lived inline in PriceTrendCleanPage.tsx.
//
// WHY THE MOVE (2026-05-27, user request):
//   The bottom-fixed strip was getting visually buried under the trio of
//   floating UI elements that anchor to the viewport bottom site-wide
//   (cookie-consent strip + LiveChat launcher + FloatingNav). On every
//   viewport below `lg` (where this strip is visible) those z-index layers
//   stack over the strip and the user simply can't reach the Enquire CTA.
//   Mirroring the proven pattern from the production
//   /resource-center/[slug] route (price-trend-products/Banner.tsx — the
//   mobile sticky Enquire-strip introduced 2026-05-12) fixes this by
//   pinning the strip to viewport TOP and yielding once the in-page
//   section nav (`PtSectionNav`) pins.
//
// VISUAL TREATMENT:
//   Pixel-equal to the bottom-bar it replaces (same `radial+linear`
//   gradient, same `#FFB83C` yellow pill CTA, same arrow glyph). Only
//   the position vector changed (bottom-0 → top-0) and the strip now
//   carries a bottom border (was top border) to read as a banner-region
//   affordance rather than a footer.
//
// TRIGGER MODEL — TWO IO signals combined (same as the reference
// implementation in price-trend-products/Banner.tsx):
//
//   isStripStuck = bannerExitedTop AND !navStripReachedTop
//
//   bannerExitedTop:
//     The clean-route Banner section (marked `[data-pt-clean-banner]`)
//     has scrolled fully above viewport top (boundingClientRect.bottom
//     <= 0). True on scroll-down past the banner, false on scroll-up.
//
//   navStripReachedTop:
//     A SENTINEL placed immediately before `<PtSectionNav>`'s sticky
//     `<nav>` strip (`[data-pt-section-nav-sentinel]`, 0-height
//     non-sticky in normal flow) has scrolled fully above viewport top.
//     At that moment the sticky nav below it has pinned at top:0 → the
//     Enquire-strip yields ("natural scroll up", same UX as the
//     production route).
//
// WHY SENTINELS (not the sticky elements directly):
//   position:sticky elements stay intersecting both before AND after
//   pinning, so an IO at threshold:0 never fires at the natural→pinned
//   transition. A non-sticky 0-height marker changes intersection state
//   cleanly at exactly the pinning moment.
//
// CLS-SAFETY:
//   position:fixed is out of flow — the strip's appearance does NOT
//   shift any in-flow element. CLS-neutral by construction. The opacity
//   transition is paint-only.
//
// JS COST (INP):
//   matchMedia-gated to `< lg` — both IOs only attach on mobile/tablet.
//   On desktop the effect early-returns and no observer is created. The
//   `change` listener re-sets up the observers on responsive-mode
//   toggles / orientation changes so DevTools and tablet-rotation flows
//   behave.
//
// GRACEFUL DEGRADATION:
//   If either marker element isn't found (e.g. a future page variant
//   without PtSectionNav, or if Banner is re-keyed), the corresponding
//   IO is skipped. `bannerExitedTop` stays false → strip never shows,
//   which is safer than showing a strip that can't be dismissed.
// ============================================================================

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Props = {
  productName: string;
  href: string;
};

const PtMobileCtaBar = ({ productName, href }: Props) => {
  // Strip stays mounted always so the opacity transition runs both ways
  // without mount/unmount churn — only state change is a class flip.
  const setupKey = useRef(0);
  const [bannerExitedTop, setBannerExitedTop] = useState(false);
  const [navStripReachedTop, setNavStripReachedTop] = useState(false);
  const isStripStuck = bannerExitedTop && !navStripReachedTop;

  useEffect(() => {
    // 1023.98px = "anything below Tailwind lg (1024px)". Using .98 rather
    // than 1023 to avoid a one-pixel dead zone at exactly 1023.5px on
    // fractional-DPR displays. Matches the reference implementation.
    const mql = window.matchMedia("(max-width: 1023.98px)");
    let bannerObserver: IntersectionObserver | null = null;
    let navObserver: IntersectionObserver | null = null;

    const setup = () => {
      // Idempotent setup — tear down previous observers on every (re)setup
      // (e.g. breakpoint crossings: resize 1100 → 900 → 1100).
      bannerObserver?.disconnect();
      navObserver?.disconnect();
      bannerObserver = null;
      navObserver = null;
      // Reset both signals. Desktop never needs the overlay; on mobile
      // the IOs fire immediately with the current intersection state.
      setBannerExitedTop(false);
      setNavStripReachedTop(false);
      if (!mql.matches) return; // desktop → no strip, no observers

      // ── IO #1: Banner section (lower bound — turn strip ON) ────────
      // Located via `[data-pt-clean-banner]` on the Banner <section>
      // element in PriceTrendCleanPage.tsx. Querying the document is
      // fine here because this runs in a useEffect after mount; the
      // Banner is a server-rendered ancestor sibling already in the DOM.
      const bannerNode = document.querySelector<HTMLElement>(
        "[data-pt-clean-banner]",
      );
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

      // ── IO #2: PtSectionNav sentinel (upper bound — turn strip OFF) ─
      // 0-height, non-sticky marker placed immediately before the
      // PtSectionNav sticky <nav>. When this scrolls fully above the
      // viewport top, the sticky nav below has pinned at top:0 → the
      // Enquire-strip yields. Stays true through the rest of the page
      // (correct UX: the strip is a banner-region affordance, not
      // global nav). On scroll-up, when the sentinel re-enters from the
      // top, this flips back to false and the strip resumes (subject
      // to bannerExitedTop).
      const sentinelNode = document.querySelector<HTMLElement>(
        "[data-pt-section-nav-sentinel]",
      );
      if (sentinelNode) {
        navObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            setNavStripReachedTop(entry.boundingClientRect.bottom <= 0);
          },
          { threshold: 0 },
        );
        navObserver.observe(sentinelNode);
      }
      // No-op if either node is null — graceful degradation.
      setupKey.current += 1;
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
  // Strip styles — kept pixel-equal to the bottom-bar this replaces (and
  // pixel-equal to the production /resource-center route's mobile strip,
  // see price-trend-products/Banner.tsx). Tailwind can't express the
  // layered radial-+linear gradient, so it's lifted into a style object.
  // ─────────────────────────────────────────────────────────────────────
  const barStyle: React.CSSProperties = {
    background:
      "radial-gradient(141.42% 141.42% at 0% 0%, rgba(61, 39, 0, 0.45) 0%, rgba(61, 39, 0, 0.00) 55%), linear-gradient(152deg, #061427 0%, #062234 55%, #684508 100%)",
  };
  const ctaStyle: React.CSSProperties = {
    borderRadius: "999px",
    background: "#FFB83C",
    color: "#06243A",
    fontFamily: "Inter",
    fontSize: "13px",
    fontWeight: 700,
  };

  // Positioning: `fixed top-0 inset-x-0 z-40` overlays the top of the
  // viewport. z-40 leaves z-50 free for any future site-level
  // modal/toast layer (matches the reference).
  // Visibility model: opacity + pointer-events toggle on `isStripStuck`.
  // `pointer-events-none` while hidden prevents ghost taps on the
  // invisible strip; `aria-hidden` mirrors the same gate so screen-
  // readers don't get a duplicate announcement while the Enquire CARD
  // (in the right-rail column) is on-screen.
  // `motion-reduce:transition-none` respects OS-level reduce-motion.
  // `border-b` instead of the old `border-t` (was at bottom) — reads as
  // a top affordance now. IMPORTANT (CLS): position:fixed is out of flow
  // → its appearance shifts nothing.
  return (
    <div
      style={barStyle}
      className={`fixed inset-x-0 top-0 z-40 border-b border-white/10 lg:hidden transition-opacity duration-200 motion-reduce:transition-none ${
        isStripStuck
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isStripStuck}
    >
      <div className="stn-pad-x flex items-center justify-between gap-3 py-2.5">
        {/* Heading — single-line, truncates with ellipsis for long
            product names. `min-w-0` on the flex parent lets the child
            shrink below its content's intrinsic width (default
            `min-width: auto` on flex items would otherwise prevent
            overflow), and `truncate` then clips with an ellipsis. */}
        <p className="min-w-0 flex-1 truncate text-sm font-bold text-white">
          Latest {productName} prices
        </p>
        <Link
          href={href}
          // Keep the CTA out of the tab order while invisible — paired
          // with `aria-hidden` on the parent this avoids focus landing
          // on hidden interactive content.
          tabIndex={isStripStuck ? 0 : -1}
          style={ctaStyle}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-4 py-2.5"
        >
          Enquire
          <svg
            width="14"
            height="14"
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
  );
};

export default PtMobileCtaBar;
