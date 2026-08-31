"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Thin, indeterminate top-of-page loading bar — the site-wide answer to
 * "did my click even register" (see LinkPendingIndicator for the full
 * writeup of the underlying React-transition gap). Mounted ONCE in
 * PublicChrome, directly under the header, so — unlike the per-link
 * indicator — it needs no per-page wiring to cover new pages.
 *
 * Renders `position: absolute; bottom: 0` inside `#root-header` (which
 * PublicChrome gives `position: relative`) rather than taking a layout slot
 * of its own — an in-flow bar would either permanently reserve empty space
 * under the header or cause a layout shift every time it toggled. As an
 * overlay pinned to the header's bottom edge it does neither.
 *
 * Mechanism: a capturing document click listener flips `loading` on the
 * instant a left-click lands on a same-origin, in-app <a href>, skipping
 * external links, new-tab/download links, modifier-key clicks, and clicks
 * that don't actually change the URL. A route change (pathname OR search
 * params) flips it back off. This never calls preventDefault — it only
 * observes — so it can't interfere with Next's own Link handling/prefetch.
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

export default function NavigationProgressBar() {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams?.toString() ?? ""}`;
  const prevRouteKey = useRef(routeKey);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (isInternalNavigationClick(e)) setLoading(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (prevRouteKey.current !== routeKey) {
      prevRouteKey.current = routeKey;
      setLoading(false);
    }
  }, [routeKey]);

  return (
    <>
      <style>{`
        @keyframes nav-progress-fill {
          0% { width: 0%; }
          50% { width: 100%; }
          100% { width: 0%; }
        }
      `}</style>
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
        {loading && (
          <div
            style={{
              height: "100%",
              width: "0%",
              background: "linear-gradient(90deg, #7847dc, #9810fa)",
              animation: "nav-progress-fill 1.4s ease-in-out infinite",
            }}
          />
        )}
      </div>
    </>
  );
}
