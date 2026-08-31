"use client";

import { useLinkStatus } from "next/link";

/**
 * Next wraps <Link> navigation in a React transition, which keeps the current
 * page on screen with zero visual change until the destination is ready. On a
 * fast/prefetched route that's instant and unnoticeable; on anything slower it
 * reads as "did my click even register?" — the exact gap loading.tsx can't
 * cover, since the transition defers showing its Suspense fallback.
 *
 * Must be rendered as a CHILD of <Link> — useLinkStatus reads context set by
 * the nearest ancestor Link, e.g. `<Link href="/x">Label <LinkPendingIndicator /></Link>`.
 * The parent <Link> (or button) MUST have `position: relative` — this bar
 * anchors to the bottom edge of that box.
 *
 * 2026-08-31 — REWRITTEN from a round spinner to a thin bottom-edge "fill and
 * empty" bar, after user testing surfaced three bugs with the spinner on the
 * homepage rollout:
 *   1. It overflowed outside rounded/overflow-hidden buttons (the report
 *      table's "View" pill).
 *   2. It was never quite vertically aligned with the adjacent text
 *      ("Find Out More").
 *   3. On longer labels the zero-width anchor span still occasionally forced
 *      an extra line-wrap when it appeared, then un-wrapped when it
 *      disappeared — a visible flicker.
 * A bar pinned to the link's own bottom edge sidesteps all three: it never
 * depends on text metrics/line-wrapping, and `bottom: 0` (not a negative
 * offset) keeps it inside any rounded/overflow-hidden box instead of poking
 * out of it.
 *
 * Companion piece: `NavigationProgressBar` (mounted once in PublicChrome)
 * covers the same "did my click register" gap globally, so most pages don't
 * need this component wired in at all — reach for it only where a specific
 * link/button benefits from its own local feedback.
 *
 * OLD round-spinner implementation kept below, commented out, for rollback
 * (per repo convention — never delete old code):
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
 */
export default function LinkPendingIndicator({
  className = "",
  overlay = false,
}: {
  className?: string;
  /** Thicker bar, for whole-card links (e.g. the homepage banner cards). */
  overlay?: boolean;
}) {
  const { pending } = useLinkStatus();

  if (!pending) return null;

  return (
    <>
      <style>{`
        @keyframes link-pending-fill {
          0% { width: 0%; }
          50% { width: 100%; }
          100% { width: 0%; }
        }
      `}</style>
      <span
        aria-hidden
        className={className}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: overlay ? 3 : 2,
          overflow: "hidden",
          borderRadius: "inherit",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            display: "block",
            height: "100%",
            width: "0%",
            background: overlay ? "#fff" : "currentColor",
            opacity: overlay ? 0.9 : 0.6,
            animation: "link-pending-fill 1.1s ease-in-out infinite",
          }}
        />
      </span>
    </>
  );
}
