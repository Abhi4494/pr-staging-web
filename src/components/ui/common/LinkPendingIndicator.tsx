/**
 * 2026-09-01 — DROPPED (the underline too, same day it was confirmed
 * "looking right"). User call: for now, rely on the press effect alone
 * (`active:scale-*`, applied directly on each Link/button's className —
 * untouched by this file, present at every call site already) plus the
 * global top-of-viewport bar (`NavigationProgressBar.tsx`, revived the same
 * day) for click feedback. No per-link overlay of any kind is rendered now.
 *
 * Kept as a no-op per repo convention (never delete old code) — every call
 * site (`<LinkPendingIndicator />` inside header nav items, dropdown rows,
 * footer links, "Learn More"/"Find Out More", product names) still renders
 * fine, it just paints nothing. Full working underline implementation kept
 * below, commented out:
 *
 * "use client";
 *
 * import { useEffect, useRef, useState } from "react";
 * import { useLinkStatus } from "next/link";
 *
 * const TRICKLE_INTERVAL_MS = 200;
 * const TRICKLE_CAP = 90;
 * const START_PROGRESS = 8;
 * const HIDE_DELAY_MS = 250;
 *
 * function useTrickleProgress(pending: boolean) {
 *   const [progress, setProgress] = useState(0);
 *   const [visible, setVisible] = useState(false);
 *   const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
 *   const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
 *   const wasPending = useRef(false);
 *
 *   useEffect(() => {
 *     const clearTimers = () => {
 *       if (intervalRef.current) clearInterval(intervalRef.current);
 *       if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
 *       intervalRef.current = null;
 *       hideTimeoutRef.current = null;
 *     };
 *
 *     if (pending && !wasPending.current) {
 *       wasPending.current = true;
 *       clearTimers();
 *       setVisible(true);
 *       setProgress(START_PROGRESS);
 *       intervalRef.current = setInterval(() => {
 *         setProgress((p) =>
 *           Math.min(p + (TRICKLE_CAP - p) * 0.1 + 0.5, TRICKLE_CAP)
 *         );
 *       }, TRICKLE_INTERVAL_MS);
 *     } else if (!pending && wasPending.current) {
 *       wasPending.current = false;
 *       clearTimers();
 *       setProgress(100);
 *       hideTimeoutRef.current = setTimeout(() => {
 *         setVisible(false);
 *         setProgress(0);
 *       }, HIDE_DELAY_MS);
 *     }
 *
 *     return clearTimers;
 *   }, [pending]);
 *
 *   return { progress, visible };
 * }
 *
 * export default function LinkPendingIndicator() {
 *   const { pending } = useLinkStatus();
 *   const { progress, visible } = useTrickleProgress(pending);
 *
 *   if (!visible) return null;
 *
 *   const style = {
 *     "--link-progress": `${progress}%`,
 *     opacity: progress >= 100 ? 0 : 1,
 *     transition: "opacity 200ms ease-out 100ms",
 *   } as React.CSSProperties;
 *
 *   return (
 *     <span aria-hidden className="link-progress-underline" style={style}>
 *       <span />
 *     </span>
 *   );
 * }
 *
 * (see the retired `.link-progress-underline` / `@property --link-progress`
 * block in globals.css)
 */
export default function LinkPendingIndicator() {
  return null;
}
