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
              // Keep the active tab visible in the horizontally-scrollable bar.
              linkRefs.current[t.targetId]?.scrollIntoView({
                inline: "center",
                block: "nearest",
                behavior: "smooth",
              });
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
    <nav
      aria-label="On this page"
      className="sticky top-0 z-20 max-w-full bg-white shadow-[0px_9px_16.7px_0px_#DDD] stn-pad-x"
    >
      <ul className="flex flex-nowrap items-center justify-between gap-4 overflow-x-auto pt-clean-noscrollbar">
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
  );
}
