"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Thin, top-of-page loading bar — the site-wide answer to "did my click
 * even register" (Next wraps <Link> navigation in a React transition that
 * keeps the current page on screen with zero visual change until the
 * destination is ready). Mounted ONCE in PublicChrome, directly under the
 * header, so — unlike a per-link indicator — it needs no per-page wiring to
 * cover new pages.
 *
 * Renders `position: absolute; bottom: 0` inside `#root-header` (which
 * PublicChrome gives `position: relative`) rather than taking a layout slot
 * of its own — an in-flow bar would either permanently reserve empty space
 * under the header or cause a layout shift every time it toggled. As an
 * overlay pinned to the header's bottom edge it does neither.
 *
 * Mechanism: a capturing document click listener starts the bar the instant
 * a left-click lands on a same-origin, in-app <a href>, skipping external
 * links, new-tab/download links, modifier-key clicks, and clicks that don't
 * actually change the URL. This never calls preventDefault — it only
 * observes — so it can't interfere with Next's own Link handling/prefetch.
 *
 * Progress is a real (asymptotic) trickle, not a decorative loop: it jumps
 * to 8% immediately for instant feedback, then eases toward 90% while the
 * navigation is in flight (never reaching 100% on its own, since we don't
 * know the real remaining time). A route change (pathname OR search params)
 * snaps it to 100% and fades it out — the standard NProgress/GitHub-style
 * pattern.
 *
 * Requires a Suspense boundary where it's rendered (useSearchParams) — see
 * the local <Suspense> wrap in PublicChrome.tsx.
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
      setProgress((p) => Math.min(p + (TRICKLE_CAP - p) * 0.1 + 0.5, TRICKLE_CAP));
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
    // Intentionally mount-once: `start` only touches refs/setState, so it
    // doesn't need to be in the dependency array — including it would just
    // re-attach the listener every render for no behavioral difference.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (prevRouteKey.current !== routeKey) {
      prevRouteKey.current = routeKey;
      // Only finish a bar we actually started — a route change that didn't
      // originate from a tracked click (e.g. router.replace elsewhere)
      // shouldn't flash the bar to 100% and back.
      if (intervalRef.current) finish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 3,
        overflow: "hidden",
        zIndex: 20,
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
