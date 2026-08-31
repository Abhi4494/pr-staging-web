"use client";

import { useLinkStatus } from "next/link";

/**
 * Next wraps <Link> navigation in a React transition, which keeps the current
 * page on screen with zero visual change until the destination is ready. On a
 * fast/prefetched route that's instant and unnoticeable; on anything slower it
 * reads as "did my click even register?" — the exact gap loading.tsx can't
 * cover, since the transition defers showing its Suspense fallback. This
 * renders a small spinner the moment that transition goes pending.
 *
 * Must be rendered as a CHILD of <Link> — useLinkStatus reads context set by
 * the nearest ancestor Link, e.g. `<Link href="/x">Label <LinkPendingIndicator /></Link>`.
 */
export default function LinkPendingIndicator({
  className = "",
}: {
  className?: string;
}) {
  const { pending } = useLinkStatus();

  if (!pending) return null;

  return (
    <>
      <style>{`
        @keyframes link-pending-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      {/*
        Zero-footprint wrapper: width/height 0 so this element contributes
        nothing to the flex/inline content width of its parent <Link>. Without
        this, appearing mid-click widened whatever container sizes itself to
        content (e.g. the header's dropdown menus use `width: max-content`),
        making the dropdown visibly grow the moment a link inside it was
        clicked. The spinner itself is drawn via absolute positioning so it
        still renders, just outside the box that layout measures.
      */}
      <span
        style={{
          display: "inline-block",
          width: 0,
          height: 0,
          overflow: "visible",
          position: "relative",
          verticalAlign: "middle",
        }}
      >
        <span
          role="status"
          aria-label="Loading"
          className={`inline-block shrink-0 ${className}`}
          style={{
            position: "absolute",
            left: 4,
            top: "50%",
            width: 12,
            height: 12,
            marginTop: -6,
            border: "2px solid currentColor",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "link-pending-spin 0.6s linear infinite",
            opacity: 0.7,
          }}
        />
      </span>
    </>
  );
}
