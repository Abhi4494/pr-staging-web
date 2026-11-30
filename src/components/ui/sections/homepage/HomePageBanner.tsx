"use client";

import "../style.css";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Dynamically import Swiper - defers ~30KB of JS until after initial render.
// see note 1
const SwiperComponent = dynamic(
  () => import("./HomePageBannerSwiper"),
  {
    ssr: false,
    loading: () => null,
  }
);

const bannerServices = [
  {
    index: 1,
    name: "Complexity Reduction",
    img: "/homepage/complexity-reduction.webp",
    url: "/complexity-reduction",
  },
  {
    index: 2,
    name: "Cost Model",
    img: "/homepage/cost-model.webp",
    url: "/digital-should-cost-model",
  },
  {
    index: 3,
    name: "Procure 360",
    // see note 2
    img: "/homepage/procure-360-v3.webp",
    url: "/procure-360",
  },
  {
    index: 4,
    name: "Sourcing Compass",
    img: "/homepage/sourcing-compass.webp",
    url: "/sourcing-compass",
  },
  {
    index: 5,
    name: "Spend Analytics",
    img: "/homepage/spend-analytics.webp",
    url: "/spend-analytics",
  },
];

// Static fallback shown while Swiper loads - prevents layout shift
function StaticCarouselFallback() {
  return (
    <div className="flex gap-[30px] overflow-hidden">
      {bannerServices.slice(0, 3).map((item, idx) => (
        <Link
          key={idx}
          href={item.url}
          className="block relative flex-shrink-0 w-full md:w-[calc(50%-15px)] lg:w-[calc(33.33%-20px)] rounded-lg md:border border-white/20 aspect-[431/216] active:scale-[0.98] transition-transform duration-100"
        >
          <Image
            alt={item.name}
            src={item.img}
            fill
            sizes="(min-width: 1024px) 384px, (min-width: 768px) 384px, 384px"
            priority={idx === 0}
            // see note 3
            fetchPriority={idx === 0 ? "high" : "auto"}
            loading={idx === 0 ? "eager" : "lazy"}
            quality={75}
            className="w-full h-full rounded-lg object-cover"
          />
        </Link>
      ))}
    </div>
  );
}

function HomePageBanner() {
  const [showSwiper, setShowSwiper] = useState(false);
  // see note 4
  const [swiperReady, setSwiperReady] = useState(false);

  // Defer Swiper loading until after LCP
  useEffect(() => {
    // Wait for idle time or 100ms, whichever comes first
    if (typeof requestIdleCallback !== "undefined") {
      const id = requestIdleCallback(() => setShowSwiper(true), { timeout: 500 });
      return () => cancelIdleCallback(id);
    } else {
      const timer = setTimeout(() => setShowSwiper(true), 100);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <section className="pr-homepage-banner-section relative stn-pad-x mb-5">
      {/* see note 5 */}
      {/* see note 6 */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "var(--PR-gradient, linear-gradient(90deg, rgba(120, 71, 220, 0.00) -5.62%, #5526B7 126.61%), #000)",
        }}
      />
      {/* see note 7 */}
      <div aria-hidden className="hidden md:block absolute inset-0 -z-10">
        <Image
          src="/homepage-banner.webp"
          alt="Banner background"
          fill
          quality={50}
          className="object-cover"
          sizes="100vw"
          loading="lazy"
        />
      </div>
      <div className="banner-wrapper">
        <div className="left-section pb-6">
          <h1 className="var-banner-heading leading-tight! font-body">
            <span className="block text-purple-header-span-1">
              One Platform for
            </span>{" "}
            End-to-End Procurement Intelligence
          </h1>
          <p className="opacity-60 pt-2">
            Costing insights, sourcing data, and market intelligence—all in one
            place to power smarter procurement decisions.
          </p>
        </div>
        <div className="carousel-section relative">
          {/* Carousel Navigation */}
          <div className="caro-nav-cont md:absolute w-full flex justify-center items-center gap-3 mb-4 tab-sm:mb-10 mob-md:mb-4">
            <button
              aria-label="Previous slide"
              className="swiper-button-prev-custom-1 rounded-[20px] bg-black-6 hover:bg-purple-1 text-white hover:text-white p-2 cursor-pointer active:scale-90 transition-transform duration-100"
            >
              <ArrowLeft
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
              />
            </button>
            <span className="text-gray-5">Our Digital Offerings</span>
            <button
              aria-label="Next slide"
              className="swiper-button-next-custom-1 rounded-[20px] bg-black-6 hover:bg-purple-1 text-white hover:text-white p-2 cursor-pointer active:scale-90 transition-transform duration-100"
            >
              <ArrowRight
                className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* see note 8 */}
          <div className="carousel md:mr-[-36px] mob-sm:pb-4 relative">
            {/* see note 9 */}
            {!swiperReady && <StaticCarouselFallback />}

            {/* see note 10 */}
            {showSwiper && (
              <div
                className={
                  swiperReady
                    ? ""
                    : "absolute inset-0 opacity-0 pointer-events-none"
                }
                aria-hidden={!swiperReady}
              >
                <SwiperComponent
                  bannerServices={bannerServices}
                  interactive={swiperReady}
                  onReady={() => setSwiperReady(true)}
                />
              </div>
            )}
            <div className="custom-pagination mt-4 md:mt-6 flex justify-center gap-2 mob-sm:hidden"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePageBanner;

/* NOTES

[1] `SwiperComponent` dynamic import, `loading: () => null`.
    2026-05-08 — Loading fallback changed from `<StaticCarouselFallback/>` to
    `null`. As part of the skeleton-until-init refactor (notes 8-10), the
    parent component now ALWAYS renders `<StaticCarouselFallback/>` in normal
    layout flow (provides the visible carousel height) until the swiper
    signals it has finished initialising via `onReady`. Letting the
    dynamic-import's own loading callback render the same fallback would
    cause a double-render (one in flow, one absolute-positioned), which is
    precisely the kind of stacked-render artefact the new pattern is
    designed to avoid.

[2] `bannerServices[2].img` (Procure 360 card).
    2026-07-08 — swapped to the new procure-360-v3 image (Downloads).
    Previous: "/homepage/procure-360-v2.webp" (still on disk for rollback).

[3] `StaticCarouselFallback` — `fetchPriority` on the first card.
    EXPLICIT fetchPriority=high on the first card (ported from
    perf/lcp-lab-experiments 2026-07-08). In THEORY Next's `priority` already
    stamps fetchpriority=high on both the <img> and its <head> preload — but
    on Vercel the DevTools "LCP request discovery" insight kept flagging the
    carousel preload as missing the hint with `priority` alone; adding this
    explicit attribute is what actually clears the audit (verified: the lab
    clean-room passes with it, fails without). This is the SSR fallback card
    that emits the initial-HTML preload Lighthouse inspects, so the hint
    must live here. Since the 2026-07-06 mobile fix drops the banner bg
    <Image> on mobile (CSS gradient), this card is the SOLE large image /
    deterministic mobile LCP element, so prioritising it is unambiguous.
    Non-first cards get "auto" (the default) — harmless.

[4] `swiperReady` state.
    2026-05-08 — `swiperReady` lifted from `HomePageBannerSwiper` (where it
    was a local useState) up to the parent. The swiper signals readiness via
    the `onReady` prop, called from its `onInit` + 300ms timeout (see
    HomePageBannerSwiper.tsx note 7). Lifting the state up is what enables
    the skeleton-until-init pattern below (notes 8-10): the parent needs to
    know whether the swiper is ready in order to decide which child holds
    the visible carousel slot vs. which is rendered out-of-layout-flow. It's
    also passed straight through as `interactive` (see
    HomePageBannerSwiper.tsx note 3) so the child can keep every slide
    non-tabbable until it's actually the thing on screen.

[5] Banner background block, MOBILE-BANNER-BG LCP FIX.
    2026-07-06, ported from the v2 sandbox home Banner. The homepage had TWO
    near-equal large image LCP candidates on mobile — this full-viewport
    banner bg AND the carousel first card — so the "winning" LCP element
    flip-flopped run-to-run and between Lighthouse vs the Performance panel.
    Remove one candidate on mobile: the banner bg <Image> is now `hidden
    md:block` (display:none on mobile) with `priority`/`fetchPriority`
    DROPPED, and a CSS gradient backs the mobile banner instead. Mobile LCP
    is now deterministically the carousel first card (which carries
    fetchPriority=high, note 3), and mobile downloads ZERO banner-bg bytes
    off the Slow-4G critical path. Desktop overlays the image on md+ →
    visually unchanged (desktop already passes CWV).

    WHY `priority`/`fetchPriority` MUST BE DROPPED: in Next 15 / React 19,
    `<Image priority>` calls ReactDOM.preload() during the SERVER render,
    which emits a banner preload in <head> for ALL viewports REGARDLESS of
    CSS `display`. Left on, that preload would re-introduce the mobile fetch
    and re-open the LCP race even though the <img> itself is display:none.
    (A next/image with no layout box — display:none wrapper — is otherwise
    never fetched: no IntersectionObserver hit.) The old manual <link
    rel=preload> in page.tsx was already removed as redundant 2026-06-09, so
    nothing to clean there.

[6] MOBILE banner background = CSS gradient (the `-z-20` div).
    On mobile the bg <Image> below (note 7) is display:none and never
    fetched, so this gradient IS the banner backdrop there. On md+ the
    <Image> overlays it.

[7] DESKTOP-ONLY LCP background image (the `hidden md:block` wrapper).
    `hidden md:block` → display:none on mobile ⇒ skipped there entirely.
    q=50 kept: the banner is a near-flat purple gradient with one faint
    dotted sphere, so q=75 was overkill (PSI mobile 2026-06-08 flagged ~111
    KiB savings). Old code (single -z-10 <Image priority fetchPriority=high>
    shared by both breakpoints; quality was 75 before 2026-06-09) kept for
    rollback:

      <Image
        src="/homepage-banner.webp"
        alt="Banner background"
        fill
        fetchPriority="high"
        priority
        quality={50}
        className="object-cover -z-10"
        sizes="100vw"
      />

[8] `<div className="carousel ...">` wrapper — SKELETON-UNTIL-INIT pattern.
    2026-05-08 — Option 4 of the carousel-CLS plan, mirrors the `b598aac2`
    UpdateCenter + StaticTestimonials fix.

    Why this rewrite: Desktop perf-trace `dummy/ss-videos/Recording
    2026-05-08 114838.mp4` (recorded against prod 2026-05-08 11:48 IST)
    surfaced CLS = 0.13 — Insights tagged the top 3 layout-shift culprits as
    "Animation" with the worst cluster at the 5 s mark. Visual evidence +
    code review pinpointed the cause: a two-step height jump on the banner
    carousel.
      1. Initial render: `<StaticCarouselFallback/>` (3 cards,
         `aspect-[431/216]`, ~160 px tall on desktop). Correct.
      2. After `requestIdleCallback`: ternary swap to `<SwiperComponent/>`.
         Swiper renders BUT `onInit` hasn't fired — slides have no
         `slidesPerView` width yet. Even with the `max-w-[431px]
         max-h-[216px]` band-aid in HomePageBannerSwiper.tsx (retired, see
         that file's note 4), slides briefly stack taller than the
         fallback. **Container grows.**
      3. `onInit` + 300 ms: `swiperReady` flips, max constraints drop,
         Swiper assigns proper slide widths. **Container shrinks back.**
    Steps 2 & 3 are two layout shifts within ~400 ms — Chrome tagged them
    "Animation" because Swiper's internal slide-translate / max-width
    transitions are CSS-animated.

    Old code kept commented (per the "never delete old code" repo rule) so
    the diff is reversible without git checkout:

      <div className="carousel md:mr-[-36px] mob-sm:pb-4">
        {showSwiper ? (
          <SwiperComponent bannerServices={bannerServices} />
        ) : (
          <StaticCarouselFallback />
        )}
        <div className="custom-pagination mt-4 md:mt-6 flex justify-center gap-2 mob-sm:hidden"></div>
      </div>

    New shape: keep `<StaticCarouselFallback/>` ALWAYS in normal layout flow
    until the swiper has finished initialising. When `showSwiper` flips,
    render the swiper concurrently in an ABSOLUTE-positioned wrapper
    (`position: absolute; opacity: 0; pointer-events: none; aria-hidden`) so
    its noisy pre-init geometry is invisible AND outside layout flow — the
    visible container height is dictated entirely by the still-mounted
    fallback, which holds steady. When the swiper signals ready via
    `onReady` (called from its `onInit` + 300 ms timeout), the parent flips
    `swiperReady` → fallback unmounts and the swiper drops the absolute
    positioning + opacity to claim the flow slot. Because both the fallback
    (3 cards × aspect 431/216 with `gap-[30px]`) and the swiper (2.9 slides
    per view × same aspect with `spaceBetween: 30`) compute to effectively
    the same container height at every breakpoint, the swap is
    height-stable.

    The `relative` on the wrapper is REQUIRED — it's the positioning context
    for the absolute-positioned swiper child while it's hidden during init.

[9] `{!swiperReady && <StaticCarouselFallback />}`.
    Fallback stays mounted in NORMAL FLOW until the swiper is ready. It is
    the source of truth for the carousel container height during phase A
    (initial render), phase B (dynamic module download), and phase C
    (swiper rendered but pre-init). Unmounted only once the swiper has
    settled into a final layout, at which point the swiper takes over the
    flow slot at the same height.

[10] `{showSwiper && (<div>...)}` wrapping `<SwiperComponent interactive=.../>`.
    Swiper rendered concurrently with the fallback once the dynamic-import
    gate (`showSwiper`) opens. While `!swiperReady`, the wrapper takes the
    swiper out of layout flow (`absolute inset-0`), hides it visually
    (`opacity-0`), prevents accidental interaction (`pointer-events-none`),
    and removes it from the accessibility tree (`aria-hidden`).

    2026-09-10 — None of those four properties remove the wrapper from the
    Tab order, so a keyboard user tabbing in during this pre-ready window
    could still reach the hidden Swiper's active-slide link as an invisible
    extra stop right after `StaticCarouselFallback`'s 3 visible cards. Tried
    fixing that from here first (a ref + `el.inert = true` in an effect),
    but `inert` never reliably landed on the live DOM in testing — cause not
    pinned down, so rather than ship something unverified the fix moved into
    `HomePageBannerSwiper` instead: `swiperReady` is passed down as
    `interactive` (note 4), and `syncSlideFocusability` (that file's note 4)
    forces every slide link non-tabbable while `!interactive`, using the
    same direct-DOM mechanism already confirmed working via real Tab-key
    tests. This wrapper's four visual/AT-hiding properties are unchanged.

    The parallel render of fallback + invisible swiper is what lets the
    swiper run its full init / measurement / animation cycle without ever
    touching the visible container's height. Once the swiper fires
    `onReady` (after `onInit` + 300 ms — see HomePageBannerSwiper.tsx),
    `swiperReady` flips, the wrapper drops every isolation class, the
    fallback unmounts, and the swiper claims the flow slot.

*/
