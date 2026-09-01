/**
 * 2026-09-01 — DROPPED same day it shipped. Small fixed bottom-right badge
 * (sized like the Vercel toolbar "N" button) that was meant to answer "did
 * my click register" globally once per-button overlays were dropped. User
 * asked to go back to a top-of-viewport progress bar instead — see
 * `NavigationProgressBar.tsx`, now `position: fixed` so it shows at the top
 * regardless of scroll position.
 *
 * Kept as a no-op per repo convention (never delete old code) — nothing
 * currently imports/renders this. Full working implementation kept below,
 * commented out:
 *
 * "use client";
 *
 * import { useEffect, useRef, useState } from "react";
 * import { usePathname, useSearchParams } from "next/navigation";
 *
 * function isInternalNavigationClick(e: MouseEvent): boolean {
 *   if (e.defaultPrevented) return false;
 *   if (e.button !== 0) return false; // left-click only
 *   if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
 *
 *   const target = e.target as HTMLElement | null;
 *   const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
 *   if (!anchor) return false;
 *   if (anchor.target && anchor.target !== "_self") return false;
 *   if (anchor.hasAttribute("download")) return false;
 *
 *   let url: URL;
 *   try {
 *     url = new URL(anchor.href, window.location.href);
 *   } catch {
 *     return false;
 *   }
 *   if (url.origin !== window.location.origin) return false;
 *
 *   const isSameUrl =
 *     url.pathname === window.location.pathname &&
 *     url.search === window.location.search;
 *   if (isSameUrl) return false;
 *
 *   return true;
 * }
 *
 * const HIDE_DELAY_MS = 300;
 *
 * export default function NavCornerLoader() {
 *   const [visible, setVisible] = useState(false);
 *   const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
 *   const startedRef = useRef(false);
 *
 *   const pathname = usePathname();
 *   const searchParams = useSearchParams();
 *   const routeKey = `${pathname}?${searchParams?.toString() ?? ""}`;
 *   const prevRouteKey = useRef(routeKey);
 *
 *   useEffect(() => {
 *     const onClick = (e: MouseEvent) => {
 *       if (!isInternalNavigationClick(e)) return;
 *       if (hideTimeoutRef.current) {
 *         clearTimeout(hideTimeoutRef.current);
 *         hideTimeoutRef.current = null;
 *       }
 *       startedRef.current = true;
 *       setVisible(true);
 *     };
 *     document.addEventListener("click", onClick, true);
 *     return () => {
 *       document.removeEventListener("click", onClick, true);
 *       if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
 *     };
 *   }, []);
 *
 *   useEffect(() => {
 *     if (prevRouteKey.current === routeKey) return;
 *     prevRouteKey.current = routeKey;
 *     if (!startedRef.current) return;
 *     startedRef.current = false;
 *     hideTimeoutRef.current = setTimeout(() => setVisible(false), HIDE_DELAY_MS);
 *   }, [routeKey]);
 *
 *   return (
 *     <div
 *       aria-hidden
 *       className={`fixed bottom-[92px] right-5 z-[9999] flex items-center justify-center rounded-full bg-purple-1 shadow-lg shadow-purple-1/40 transition-all duration-200 ${
 *         visible
 *           ? "opacity-100 scale-100"
 *           : "opacity-0 scale-75 pointer-events-none"
 *       }`}
 *       style={{ width: 36, height: 36 }}
 *     >
 *       <span className="nav-corner-spinner" />
 *     </div>
 *   );
 * }
 */
export default function NavCornerLoader() {
  return null;
}
