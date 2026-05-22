"use client";
// ============================================================================
// PtCarousel — lightweight carousel (Swiper replacement)
// ----------------------------------------------------------------------------
// A thin client island around a native CSS scroll-snap track. Used by the
// testimonials row and the "Why Procurement Database" cards. (The client-logo
// row is now a pure-CSS marquee — see ClientsSection — and no longer uses this.)
//
// CONSTRAINT COMPLIANCE:
//   • CLS = 0 — the track is normal-flow flexbox sized by its slides at first
//     paint. The controls live in a BOTTOM bar whose height is ALWAYS reserved
//     (min-h), so the buttons appearing after the post-hydration measure can't
//     shift anything. Autoplay moves scroll position (compositor), not layout.
//   • INP — no scroll-driven layout writes; handlers do a couple of cheap reads
//     + a scrollTo. The scroll listener is rAF-coalesced. Respects
//     prefers-reduced-motion, tab visibility and hover-pause.
//
// 2026-05-22 changes (user feedback):
//   1. Arrows moved OFF the cards — they used to be absolute overlays that sat
//      on top of the first/last card. Now prev/next sit in the bottom control
//      bar, flanking the dots.
//   2. Controls reflect what's ACTUALLY scrollable. We measure the distinct
//      reachable scroll positions (each slide's offset, clamped to maxScroll
//      and de-duplicated). When every slide already fits — e.g. 3 testimonials
//      on a wide screen — there's a single position, so the controls hide
//      instead of rendering dead arrows/dots.
//
// Slides are passed as children (server-rendered) so content stays in the RSC
// payload; only the thin controls hydrate.
// ============================================================================
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Measure BEFORE the browser paints so the control bar's presence is decided in
// the first frame — no post-hydration shift AND no reserved empty space when the
// content already fits. Falls back to useEffect on the server (no DOM there).
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Props = {
  children: React.ReactNode;
  /** Accessible name for the scrollable region. */
  ariaLabel: string;
  autoPlay?: boolean;
  /** Autoplay tick in ms (ignored when autoPlay is false). */
  interval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  /** Extra classes for the scroll track (e.g. padding). */
  className?: string;
};

export default function PtCarousel({
  children,
  ariaLabel,
  autoPlay = false,
  interval = 3500,
  showArrows = true,
  showDots = false,
  className = "",
}: Props) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const slideCount = React.Children.count(children);
  // `snaps` = the distinct scroll-left positions the track can rest at (one per
  // slide, clamped + de-duped). Empty/single ⇒ nothing to scroll ⇒ no controls.
  const [snaps, setSnaps] = useState<number[]>([]);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) {
      setSnaps([]);
      return;
    }
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    // Not scrollable (everything fits) → a single rest position → no controls.
    if (maxScroll < 4) {
      setSnaps([0]);
      return;
    }
    const trackLeft = el.getBoundingClientRect().left;
    const positions: number[] = [];
    Array.from(el.children).forEach((child) => {
      const left =
        el.scrollLeft + ((child as HTMLElement).getBoundingClientRect().left - trackLeft);
      const target = Math.min(Math.max(0, Math.round(left)), maxScroll);
      // De-dupe: slides past the end all clamp to maxScroll → one final stop.
      if (!positions.some((p) => Math.abs(p - target) < 8)) positions.push(target);
    });
    setSnaps(positions);
  }, []);

  // Re-measure on mount (pre-paint), on resize, and whenever the slide count
  // changes.
  useIsomorphicLayoutEffect(() => {
    measure();
    const el = trackRef.current;
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure()) : null;
    if (ro && el) ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, slideCount]);

  const pageCount = snaps.length;
  const hasControls = pageCount > 1;

  const goTo = useCallback(
    (i: number) => {
      const el = trackRef.current;
      if (!el || snaps.length === 0) return;
      const clamped = Math.max(0, Math.min(i, snaps.length - 1));
      el.scrollTo({ left: snaps[clamped], behavior: "smooth" });
    },
    [snaps],
  );

  const page = useCallback((dir: 1 | -1) => goTo(active + dir), [active, goTo]);

  // Autoplay — advance one page, loop at the end. Guarded by reduced-motion,
  // tab visibility and hover-pause.
  useEffect(() => {
    if (!autoPlay || !hasControls) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (pausedRef.current || document.hidden) return;
      const el = trackRef.current;
      if (!el) return;
      setActive((cur) => {
        const next = cur >= pageCount - 1 ? 0 : cur + 1;
        el.scrollTo({ left: snaps[next], behavior: "smooth" });
        return next;
      });
    }, interval);
    return () => clearInterval(id);
  }, [autoPlay, hasControls, interval, pageCount, snaps]);

  // Active-page sync — passive, rAF-coalesced: one cheap read + setState/frame.
  const onScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = trackRef.current;
      if (!el || snaps.length === 0) return;
      let nearest = 0;
      let best = Infinity;
      snaps.forEach((s, i) => {
        const d = Math.abs(s - el.scrollLeft);
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      setActive(nearest);
    });
  }, [snaps]);

  const arrowCls =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-4 bg-white text-purple-1 shadow-sm transition-colors hover:bg-purple-1 hover:text-white disabled:opacity-40";

  return (
    <div
      className="relative"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        onScroll={onScroll}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pt-clean-noscrollbar ${className}`}
      >
        {children}
      </div>

      {/* Control bar BELOW the track (never overlaps the cards). Rendered only
          when the content is actually scrollable — so a row that already fits
          (e.g. 3 testimonials on desktop) leaves NO empty space beneath it.
          Decided in a pre-paint layout effect → no load-time CLS. */}
      {hasControls && (showArrows || showDots) && (
        <div className="mt-5 flex items-center justify-center gap-3">
          {showArrows && (
            <button type="button" aria-label="Previous" onClick={() => page(-1)} className={arrowCls}>
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          {showDots && (
            <div className="flex items-center gap-2">
              {snaps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active ? "w-5 bg-purple-1" : "w-2 bg-gray-5 hover:bg-purple-lg"
                  }`}
                />
              ))}
            </div>
          )}
          {showArrows && (
            <button type="button" aria-label="Next" onClick={() => page(1)} className={arrowCls}>
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* --- PREVIOUS PtCarousel control model (kept for revert) --------------------
   Arrows were absolute overlays on the track edges (overlapping the first/last
   card): `absolute left-1 / right-1 top-1/2 -translate-y-1/2 … md:flex`. Dots
   counted one-per-child (slideCount) and active was derived by proportional
   scroll: `Math.round((scrollLeft / (scrollWidth - clientWidth)) * (n - 1))`,
   with `goToDot(i)` scrolling to `(i / (n-1)) * max`. `page(dir)` did
   `scrollBy(±clientWidth * 0.85)`. Replaced 2026-05-22 because (a) arrows sat
   on the cards and (b) when all slides fit (max ≈ 0) the dots/arrows did
   nothing yet still rendered.
--------------------------------------------------------------------------- */
