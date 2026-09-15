"use client";
// ============================================================================
// PtSectionNav — sticky in-page section nav with scroll-spy
// ----------------------------------------------------------------------------
// Renders a sticky tab bar of anchor links to the page's major sections and
// highlights the one currently in view. The tab list is computed on the SERVER
// (only sections with data are passed in), so empty sections never get a tab.
//
// CONSTRAINT COMPLIANCE:
//   • CLS = 0 — the only thing this toggles is an `aria-current` + active
//     class (paint only). The bar's box never resizes. position:sticky doesn't
//     shift siblings.
//   • INP — navigation uses real <a href="#id"> anchors (work even before
//     hydration); the onClick just upgrades the jump to a smooth, sticky-nav-
//     offset scroll. Scroll-spy is an off-main-thread IntersectionObserver, no
//     scroll listener.
// ============================================================================
import React, { useEffect, useRef, useState } from "react";

export type PtNavTab = { label: string; targetId: string };

// Approx height of the sticky bar; targets also carry `scroll-mt` so a native
// (no-JS) jump still lands below the bar.
const NAV_OFFSET = 88;

export default function PtSectionNav({ tabs }: { tabs: PtNavTab[] }) {
  const [active, setActive] = useState(tabs[0]?.targetId ?? "");
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const navListRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    tabs.forEach((t) => {
      const el = document.getElementById(t.targetId);
      if (!el) return;
      const ob = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              setActive(t.targetId);
              // Keep the active tab visible in the horizontally-scrollable
              // bar. Deliberately NOT using link.scrollIntoView({inline:
              // "center"}) here (bug found 2026-09-15 during review): when
              // the bar's own scrollWidth <= clientWidth (all tabs already
              // fit — the common case on wider viewports), scrollIntoView
              // finds nothing to scroll WITHIN the bar and per spec walks up
              // to the next scrollable ancestor to satisfy "center" —
              // landing on the document itself and panning the whole page
              // horizontally, which then stays shifted. Scrolling the bar's
              // own container directly (scrollBy on navListRef) can never
              // escape that one element, and no-ops harmlessly when the bar
              // has no overflow to begin with.
              const container = navListRef.current;
              const link = linkRefs.current[t.targetId];
              if (container && link) {
                const containerRect = container.getBoundingClientRect();
                const linkRect = link.getBoundingClientRect();
                const delta =
                  linkRect.left +
                  linkRect.width / 2 -
                  (containerRect.left + containerRect.width / 2);
                if (delta !== 0) {
                  container.scrollBy({ left: delta, behavior: "smooth" });
                }
              }
            }
          });
        },
        // Fire when the section crosses the vertical middle of the viewport.
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      ob.observe(el);
      observers.push(ob);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [tabs]);

  const onClick = (e: React.MouseEvent, targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return; // let the native anchor handle it as a fallback
    e.preventDefault();
    const y = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  if (tabs.length === 0) return null;

  // Visual treatment is restored to the ORIGINAL production strip
  // (price-trend-products/HistoricalNav): white bar + #DDD shadow, tabs
  // spread `justify-between` with `min-w`, active tab = purple gradient-clip
  // text + `gradient-border-active` underline, and "Schedule a demo" rendered
  // as the gradient pill. Only the HEIGHT is kept compact (per request) — the
  // old `pt-8 pb-0` is dropped for a tight `py-2`. Architecture is unchanged:
  // still a thin scroll-spy client island over server-rendered sections.
  return (
    <>
      {/* ─────────────────────────────────────────────────────────────────
          Sentinel for the mobile top-fixed Enquire-strip handoff
          (PtMobileCtaBar — 2026-05-27). Mirrors the
          `[data-pr-historical-nav-sentinel]` pattern used on the
          production /resource-center/[slug] route (HistoricalNav.tsx).
          0-height, non-sticky, in normal flow, placed IMMEDIATELY before
          the sticky <nav> below. PtMobileCtaBar attaches an
          IntersectionObserver to it; when this element scrolls fully
          above viewport top (bottom <= 0) the sticky nav below has
          pinned at top:0 → mobile Enquire-strip yields (so it doesn't
          stack with the section nav at the top).
          Why a sentinel rather than observing the sticky <nav> itself:
          position:sticky elements stay intersecting both before AND
          after pinning, so an IO at threshold:0 never fires at the
          natural→pinned transition. A non-sticky 0-height marker fires
          cleanly at exactly the pinning moment. */}
      <div data-pt-section-nav-sentinel aria-hidden="true" />
      <nav
        aria-label="On this page"
        className="sticky top-0 z-20 max-w-full bg-white shadow-[0px_9px_16.7px_0px_#DDD] stn-pad-x"
      >
      <ul
        ref={navListRef}
        className="flex flex-nowrap items-center justify-between gap-4 overflow-x-auto pt-clean-noscrollbar"
      >
        {tabs.map((t) => {
          const isActive = active === t.targetId;
          const isSchedule = t.label.toLowerCase().includes("schedule");
          return (
            <li
              key={t.targetId}
              className="relative shrink-0 min-w-[100px] md:min-w-[230px]"
            >
              <a
                href={`#${t.targetId}`}
                ref={(node) => {
                  linkRefs.current[t.targetId] = node;
                }}
                onClick={(e) => onClick(e, t.targetId)}
                aria-current={isActive ? "true" : undefined}
                className={`block whitespace-nowrap rounded-full text-center text-base md:text-lg ${
                  isSchedule
                    ? // smaller pill, vertically centred in the bar — `my-2`
                      // makes this <li> the same total height as the `py-4`
                      // tabs so every underline lines up at the bar's bottom.
                      "my-2 border-none bg-gradient-to-r from-[#4908D9] to-[#FF6A2E] px-4 py-2"
                    : "bg-transparent py-4"
                }`}
              >
                <span
                  className={`inline-block ${
                    isSchedule
                      ? "text-white"
                      : isActive
                        ? "bg-purple-2 bg-clip-text text-transparent"
                        : "text-black"
                  }`}
                >
                  {t.label}
                </span>
              </a>
              {isActive && (
                <span className="gradient-border gradient-border-active absolute bottom-0 left-0 h-[3px] w-full rounded-lg" />
              )}
            </li>
          );
        })}
      </ul>
      </nav>
    </>
  );
}
