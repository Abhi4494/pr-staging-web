"use client";

import { useLinkStatus } from "next/link";

/**
 * 2026-08-31 — DISABLED. User testing found both attempts here caused more
 * problems than they solved when spread across many links:
 *   1. A round spinner (first attempt) — overflowed outside rounded/
 *      overflow-hidden buttons, misaligned with adjacent text, and caused a
 *      line-wrap flicker on longer labels when it appeared/disappeared.
 *   2. A bottom-edge "fill and empty" bar (second attempt, same day) — still
 *      didn't look right per user review.
 *
 * Per-link feedback is no longer part of the plan. Click feedback is now:
 *   - the `active:scale-*` press effect applied directly on each Link/button
 *     className (unaffected by any of this — still live everywhere it was
 *     added).
 *   - `NavigationProgressBar` (mounted once in PublicChrome) — a single
 *     global top-of-page loading bar that covers every page without needing
 *     per-link wiring.
 *
 * This component is kept as a no-op (rather than ripping out the ~30 call
 * sites across header/footer/homepage) so those callers don't need editing
 * again — `<LinkPendingIndicator />` / `<LinkPendingIndicator overlay />`
 * simply render nothing now. Safe to delete the call sites entirely in a
 * future cleanup pass; nothing depends on them being present.
 *
 * Both retired implementations are kept below, commented out, per repo
 * convention (never delete old code):
 *
 * --- Attempt 1: round spinner ---
 *
 *   const spinnerStyle: CSSProperties = {
 *     border: "2px solid currentColor",
 *     borderTopColor: "transparent",
 *     borderRadius: "50%",
 *     animation: "link-pending-spin 0.6s linear infinite",
 *     opacity: 0.7,
 *   };
 *
 *   if (overlay) {
 *     return (
 *       <>
 *         <style>{`
 *           @keyframes link-pending-spin { to { transform: rotate(360deg); } }
 *         `}</style>
 *         <span
 *           role="status"
 *           aria-label="Loading"
 *           className={`inline-block shrink-0 ${className}`}
 *           style={{
 *             ...spinnerStyle,
 *             position: "absolute",
 *             top: 8,
 *             right: 8,
 *             width: 18,
 *             height: 18,
 *             color: "#fff",
 *             zIndex: 5,
 *           }}
 *         />
 *       </>
 *     );
 *   }
 *
 *   return (
 *     <>
 *       <style>{`
 *         @keyframes link-pending-spin { to { transform: rotate(360deg); } }
 *       `}</style>
 *       <span
 *         style={{
 *           display: "inline-block",
 *           width: 0,
 *           height: 0,
 *           overflow: "visible",
 *           position: "relative",
 *           verticalAlign: "middle",
 *         }}
 *       >
 *         <span
 *           role="status"
 *           aria-label="Loading"
 *           className={`inline-block shrink-0 ${className}`}
 *           style={{
 *             ...spinnerStyle,
 *             position: "absolute",
 *             left: 4,
 *             top: "50%",
 *             width: 12,
 *             height: 12,
 *             marginTop: -6,
 *           }}
 *         />
 *       </span>
 *     </>
 *   );
 *
 * --- Attempt 2: bottom-edge fill/empty bar ---
 *
 *   return (
 *     <>
 *       <style>{`
 *         @keyframes link-pending-fill {
 *           0% { width: 0%; }
 *           50% { width: 100%; }
 *           100% { width: 0%; }
 *         }
 *       `}</style>
 *       <span
 *         aria-hidden
 *         className={className}
 *         style={{
 *           position: "absolute",
 *           left: 0,
 *           right: 0,
 *           bottom: 0,
 *           height: overlay ? 3 : 2,
 *           overflow: "hidden",
 *           borderRadius: "inherit",
 *           pointerEvents: "none",
 *         }}
 *       >
 *         <span
 *           style={{
 *             display: "block",
 *             height: "100%",
 *             width: "0%",
 *             background: overlay ? "#fff" : "currentColor",
 *             opacity: overlay ? 0.9 : 0.6,
 *             animation: "link-pending-fill 1.1s ease-in-out infinite",
 *           }}
 *         />
 *       </span>
 *     </>
 *   );
 */
export default function LinkPendingIndicator({
  className = "",
  overlay = false,
}: {
  className?: string;
  overlay?: boolean;
}) {
  const { pending } = useLinkStatus();
  void pending;
  void className;
  void overlay;
  return null;
}
