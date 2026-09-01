"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * 2026-09-01 — REVIVED, third design in the same click-feedback effort:
 * top-of-viewport bar (this file, first tried 2026-08-31, dropped same day
 * for per-link indicators) → per-link underline/border/outline overlays on
 * every Link (`LinkPendingIndicator.tsx`) → a small fixed corner badge
 * (`NavCornerLoader.tsx`, now retired, see that file) → back to this bar,
 * per user request, now `position: fixed` to the viewport instead of
 * `position: absolute` inside `#root-header`. The 08-31 version sat at the
 * bottom of the (relatively-positioned) header, so it only appeared in the
 * header's own box and needed the page scrolled to the top to be visible;
 * `fixed` pins it to the top of the viewport regardless of scroll position,
 * which is what "appear whenever a link is pressed on any scroll point"
 * requires. Height bumped 3px → 4px ("make it a little wide") since it's
 * the only global feedback again.
 *
 * Mechanism unchanged: a capturing document click listener starts the
 * trickle on a same-origin, in-app, URL-changing left-click (never calls
 * preventDefault, so it can't interfere with Next's own Link handling);
 * finishes when the observed pathname/search-params pair actually changes.
 */
function isInternalNavigationClick(e: MouseEvent): boolean {
  if (e.defaultPrevented) return false;
  if (e.button !== 0) return false; // left-click only
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;

  const target = e.target as HTMLElement | null;
  const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!anchor) return false;
  if (anchor.target && anchor.target !== "_self") return false;
  if (anchor.hasAttribute("download")) return false;

  let url: URL;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return false;
  }
  if (url.origin !== window.location.origin) return false;

  const isSameUrl =
    url.pathname === window.location.pathname &&
    url.search === window.location.search;
  if (isSameUrl) return false;

  return true;
}

const TRICKLE_INTERVAL_MS = 200;
const TRICKLE_CAP = 90;
const START_PROGRESS = 8;
const HIDE_DELAY_MS = 250;

export default function NavigationProgressBar() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams?.toString() ?? ""}`;
  const prevRouteKey = useRef(routeKey);

  const clearTimers = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    intervalRef.current = null;
    hideTimeoutRef.current = null;
  };

  const start = () => {
    clearTimers();
    setVisible(true);
    setProgress(START_PROGRESS);
    intervalRef.current = setInterval(() => {
      setProgress((p) =>
        Math.min(p + (TRICKLE_CAP - p) * 0.1 + 0.5, TRICKLE_CAP)
      );
    }, TRICKLE_INTERVAL_MS);
  };

  const finish = () => {
    clearTimers();
    setProgress(100);
    hideTimeoutRef.current = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, HIDE_DELAY_MS);
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (isInternalNavigationClick(e)) start();
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (prevRouteKey.current !== routeKey) {
      prevRouteKey.current = routeKey;
      if (intervalRef.current) finish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 4,
        overflow: "hidden",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      {visible && (
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, #7847dc, #9810fa)",
            transition:
              progress <= START_PROGRESS
                ? "opacity 150ms ease-out"
                : "width 200ms ease-out, opacity 150ms ease-out",
            opacity: progress >= 100 ? 0 : 1,
          }}
        />
      )}
    </div>
  );
}
