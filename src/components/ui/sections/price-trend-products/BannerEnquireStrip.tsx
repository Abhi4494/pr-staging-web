"use client";
// BannerEnquireStrip — CLIENT island (mobile-only sticky Enquire strip).
// ─────────────────────────────────────────────────────────────────────────
// EXTRACTED 2026-06-26 (perf/lcp-lab-experiments — Lever B) out of Banner.tsx.
//
// WHY SPLIT OUT:
//   The banner HEADING (H1 = LCP element) was hoisted into a pure SERVER
//   component (PriceTrendBanner.tsx) so the LCP text is zero-JS static HTML.
//   This interactive sticky strip is the ONLY part of the old banner that
//   genuinely needs the client (IntersectionObserver + matchMedia + state),
//   so it lives here as its own small client island. Keeping it separate means
//   the LCP <h1> no longer ships/hydrates any of this JS.
//
// BEHAVIOR IS UNCHANGED from the original inline strip — same two-IO trigger
// model, same fixed/out-of-flow positioning (CLS-neutral), same visual
// treatment. The ONLY mechanical change: it can no longer share a React ref
// with the banner <section> (they're now in separate component trees), so IO
// #1 locates the section via document.querySelector("[data-pr-banner-section]")
// — the stable data-attr PriceTrendBanner/Banner stamp on that <section>.
// Same querySelector approach the sentinel (IO #2) already used.
//
// CONTEXT-DRIVEN: reads productName / url / langCode off the shared
// usePriceTrendProduct() context (provided by PriceTrendDetailContainer), so
// this component takes NO props — it can be dropped anywhere inside the
// provider. position:fixed means its DOM location is irrelevant to layout.

import React, { useEffect, useRef, useState } from "react";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import Btn from "../../common/Btn";
import { pathForPriceTrendProduct } from "@/lib/price-trends/lang";
// 2026-08-25 — the strip now opens the same EMR-parity "Download Free Sample"
// popup the Enquire CARD opens (PriceCarousel → PopupModalV2) instead of
// navigating to the pricerequest sub-page. Its own instance + its own `isOpen`,
// because the strip is a separate client island from PriceCarousel; only one
// can be open at a time from the user's point of view, so two mounted shells
// cost nothing (each renders null while closed).
import PopupModalV2 from "../../common/popups/v2/PopupModalV2";
import { downloadFreeSampleConfig } from "../../common/popups/v2/configs";

const BannerEnquireStrip = () => {
  // productName / url / langCode come off the shared context (origin: server
  // page → PriceTrendDetailContainer provider). Same values the inline strip
  // previously got via props (productName, url) + context (langCode).
  // `id` (2026-08-25) is the price-trend product id the popup submits as
  // ProductId — same value PriceCarousel passes to its own popup.
  const { id, productName, url, langCode } = usePriceTrendProduct();

  // Popup open state (2026-08-25). Local to this island.
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Build the pricerequest deep-link exactly as the old inline strip did.
  // EN (no langCode) → /resource-center/{url}-price-trends/pricerequest;
  // localized → /{lang}/resource-center/{url}-price-trends/pricerequest. The
  // "-price-trends" suffix is appended by the builder, so we pass bare `url`.
  // Falls back to "#" when `url` is missing so the markup stays valid.
  const pricerequestHref = url
    ? pathForPriceTrendProduct(url, langCode || "EN", "pricerequest")
    : "#";

  // ─────────────────────────────────────────────────────────────────────
  // Trigger model — TWO signals combined (verbatim from the prior impl):
  //   isStripStuck = bannerExitedTop AND !navStripReachedTop
  //
  //   bannerExitedTop:    banner <section>'s bottom edge crossed above the
  //                       viewport top (boundingClientRect.bottom <= 0).
  //   navStripReachedTop: the 0-height sentinel before <HistoricalNav>'s
  //                       sticky strip scrolled fully above the viewport top
  //                       (sticky strip now pinned at top:0 → this strip yields).
  //
  // IOs are off-main-thread → no scroll listener → INP unaffected. matchMedia
  // gates both observers to < lg (1024px) so desktop pays zero JS overhead.
  // ─────────────────────────────────────────────────────────────────────
  const [bannerExitedTop, setBannerExitedTop] = useState(false);
  const [navStripReachedTop, setNavStripReachedTop] = useState(false);
  const isStripStuck = bannerExitedTop && !navStripReachedTop;

  // Belt-and-suspenders: keep a ref to the strip itself (unused by the IOs but
  // handy for future debugging / focus management). Not load-bearing.
  const stripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // 1023.98px = "anything below Tailwind lg (1024px)" — .98 avoids a 1px
    // dead zone at exactly 1023.5px on fractional-DPR displays.
    const mql = window.matchMedia("(max-width: 1023.98px)");
    let bannerObserver: IntersectionObserver | null = null;
    let navObserver: IntersectionObserver | null = null;

    const setup = () => {
      // Always tear down before deciding whether to re-create — idempotent
      // setup across breakpoint crossings (resize 1100 → 900 → 1100).
      bannerObserver?.disconnect();
      navObserver?.disconnect();
      bannerObserver = null;
      navObserver = null;
      setBannerExitedTop(false);
      setNavStripReachedTop(false);
      if (!mql.matches) return; // desktop → no strip, no observers

      // ── IO #1: banner section (lower bound — turn strip ON) ────────────
      // CHANGED 2026-06-26: locate the banner <section> via the stable
      // data-attr instead of the old React ref (the section now lives in the
      // separate PriceTrendBanner/Banner tree). This runs in useEffect after
      // mount, so the server-rendered section is already in the DOM.
      //
      // ORIGINAL (preserved per repo rule "never delete old code") — pre-split
      // ref-based lookup, when the strip and the <section> lived in one
      // component:
      //   const bannerNode = sectionRef.current;
      const bannerNode = document.querySelector<HTMLElement>(
        "[data-pr-banner-section]",
      );
      if (bannerNode) {
        bannerObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            // boundingClientRect.bottom (not isIntersecting) so we only flip on
            // top-exit, not on bottom-enter (which happens on page-load when
            // the document is restored to a mid-scroll position).
            setBannerExitedTop(entry.boundingClientRect.bottom <= 0);
          },
          { threshold: 0 },
        );
        bannerObserver.observe(bannerNode);
      }

      // ── IO #2: HistoricalNav sentinel (upper bound — turn strip OFF) ────
      const sentinelNode = document.querySelector<HTMLElement>(
        "[data-pr-historical-nav-sentinel]",
      );
      if (sentinelNode) {
        navObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            // bottom <= 0 → sentinel scrolled fully above viewport top → sticky
            // nav strip pinned at top:0 → Enquire-strip yields. Stays true
            // through the rest of the page; flips back on scroll-up.
            setNavStripReachedTop(entry.boundingClientRect.bottom <= 0);
          },
          { threshold: 0 },
        );
        navObserver.observe(sentinelNode);
      }
      // No-op if either node is null — graceful degradation (e.g. a future
      // page variant without <HistoricalNav> still gets a working strip,
      // just without the upper-bound release).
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
  // Strip styles — match the Enquire CARD's visual language (see
  // PriceCarousel CustomCarouselProduct). Lifted verbatim from the original
  // inline Banner strip (Tailwind can't express the layered gradients /
  // multi-layer box-shadow).
  // ─────────────────────────────────────────────────────────────────────
  // 2026-08-25 REDESIGN (user spec): the strip is no longer "dark bar + small
  // yellow Enquire pill". The separate CTA is GONE and the WHOLE strip is the
  // clickable control, painted RED and blinking so it reads as an action rather
  // than a banner. The blink alternates the background between a bright and a
  // deep red (`.pr-enquire-blink` in globals.css) — the EMR reference the user
  // shared blinks the same way, one frame light / one frame dark. Colours stay
  // inline here (like the original) because they're one-off brand reds, not
  // design tokens.
  //
  // ORIGINAL (preserved per repo rule "never delete old code") — dark gradient
  // bar + yellow pill; restore these three objects and the JSX marked below:
  //   const stripBgStyle: React.CSSProperties = {
  //     background:
  //       "radial-gradient(141.42% 141.42% at 0% 0%, rgba(61, 39, 0, 0.45) 0%, rgba(61, 39, 0, 0.00) 55%), radial-gradient(141.42% 141.42% at 100% 100%, rgba(61, 39, 0, 0.30) 0%, rgba(61, 39, 0, 0.00) 55%), linear-gradient(152deg, #061427 0%, #062234 55%, #684508 100%)",
  //   };
  //   const stripCtaStyle: React.CSSProperties = {
  //     borderRadius: "999px",
  //     background: "#FFB83C",
  //     boxShadow:
  //       "0 0 0 1px rgba(255, 255, 255, 0.40) inset, 0 8px 24px -6px rgba(61, 39, 0, 0.80), 0 0 28px 0 rgba(61, 39, 0, 0.50)",
  //     color: "#06243A",
  //     fontFamily: "Inter",
  //     fontSize: "12px",
  //     fontWeight: 700,
  //     lineHeight: "normal",
  //     textAlign: "center",
  //   };
  const stripBgStyle: React.CSSProperties = {
    // Base paint. The blink class animates `background-color` on top of this,
    // so a browser that ignores the animation (reduced-motion, or CSS not yet
    // applied) still shows a solid red strip rather than a transparent one.
    backgroundColor: "#D50000",
    boxShadow: "0 6px 20px -6px rgba(0, 0, 0, 0.55)",
  };
  const stripHeadingStyle: React.CSSProperties = {
    color: "#FFF",
    textShadow: "0 1px 2px rgba(0, 0, 0, 0.35)",
    fontFamily: "Inter",
    fontSize: "14px",
    fontWeight: 800,
    lineHeight: "normal",
  };

  return (
    // Visible at < lg only (`lg:hidden`). Always rendered (not conditionally
    // mounted) so the opacity transition runs both ways without mount churn.
    // position:fixed is OUT OF FLOW → its appearance shifts nothing → zero CLS
    // (the load-bearing property of this design).
    <div
      ref={stripRef}
      style={stripBgStyle}
      // 2026-09-08 — user request (round 1): drop the blinking effect here.
      // REVERTED same day (round 2) — user clarified the mobile strip should
      // keep blinking; only the desktop "Enquire" CTA card in
      // PriceCarousel.tsx (`.btn-highlighted` removed there) was meant to
      // lose its blink. `is-blinking` restored below.
      // `pr-enquire-blink` (globals.css) pulses the background between a bright
      // and a deep red. Applied ONLY while the strip is actually visible so the
      // animation isn't burning frames on an invisible element for the whole
      // page; it also self-disables under prefers-reduced-motion.
      className={`pr-enquire-blink lg:hidden fixed top-0 inset-x-0 z-40 transition-opacity duration-200 motion-reduce:transition-none ${
        isStripStuck
          ? "opacity-100 pointer-events-auto is-blinking"
          : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isStripStuck}
    >
      {/* ────────────────────────────────────────────────────────────────
          2026-08-25 — THE WHOLE STRIP IS THE BUTTON.
          ────────────────────────────────────────────────────────────────
          The separate "Enquire" pill is gone (user spec); the full-bleed
          anchor below is the control. It stays an <a href> — not a <button>
          — so the pricerequest URL remains a real internal link (crawlable,
          and ctrl/cmd/middle-click still opens the page), while a plain left
          click is intercepted and opens the popup instead.

          ORIGINAL (preserved per repo rule "never delete old code") — restore
          this block plus `stripCtaStyle` above to bring back the two-part
          heading + yellow-pill strip:
            <div className="stn-pad-x py-2.5 flex items-center justify-between gap-3">
              <p style={stripHeadingStyle} className="min-w-0 flex-1 truncate">
                Enquire for the latest {productName ?? ""} price
              </p>
              <Link
                href={pricerequestHref}
                tabIndex={isStripStuck ? 0 : -1}
                style={stripCtaStyle}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 whitespace-nowrap shrink-0"
              >
                Enquire
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          ──────────────────────────────────────────────────────────────── */}
      <Btn
        href={pricerequestHref}
        // `tabIndex` gated on visibility keeps the control out of the tab
        // order while the strip is invisible (paired with aria-hidden above).
        tabIndex={isStripStuck ? 0 : -1}
        aria-haspopup="dialog"
        pressScale={0.98}
        // Tells NavigationProgressBar this click never navigates (see the
        // BUGFIX note in NavigationProgressBar.tsx).
        data-skip-progress-bar
        style={stripHeadingStyle}
        className="stn-pad-x py-3 flex items-center justify-center gap-2 text-center"
        onClick={(event) => {
          // Modifier / non-primary clicks fall through to normal navigation,
          // so "open in new tab" on the strip still reaches the pricerequest
          // page. Everything else opens the popup in place.
          if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0
          ) {
            return;
          }
          event.preventDefault();
          setIsPopupOpen(true);
        }}
      >
        {/* `min-w-0` + `truncate` clip long product names to one line. */}
        <span className="min-w-0 truncate">
          Enquire for the latest {productName ?? ""} price
        </span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Btn>

      {/* Same popup, same API contract as the Enquire CARD in PriceCarousel
          ("requestpt" + ProductId + "Price Trend Product"), so a lead raised
          from the strip is indistinguishable from one raised from the card. */}
      <PopupModalV2
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        config={downloadFreeSampleConfig(productName ?? "", "Price Trends")}
        apiEndPoint="requestpt"
        ProductId={String(id ?? "")}
        resourceName={productName ?? ""}
        resourceCategory="Price Trend Product"
      />
    </div>
  );
};

export default BannerEnquireStrip;
