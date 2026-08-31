"use client";

import { useLinkStatus } from "next/link";
import type { CSSProperties } from "react";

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
 *
 * `overlay`: for whole-card links that wrap an <Image fill> with no text to
 * anchor next to (e.g. the homepage banner cards). Pins the spinner to the
 * card's top-right corner via `position: absolute` instead of the zero-width
 * inline trick — the parent <Link> must already have `position: relative`
 * (both current overlay usages do, for the fill image).
 */
export default function LinkPendingIndicator({
  className = "",
  overlay = false,
}: {
  className?: string;
  overlay?: boolean;
}) {
  const { pending } = useLinkStatus();

  if (!pending) return null;

  const spinnerStyle: CSSProperties = {
    border: "2px solid currentColor",
    borderTopColor: "transparent",
    borderRadius: "50%",
    animation: "link-pending-spin 0.6s linear infinite",
    opacity: 0.7,
  };

  if (overlay) {
    return (
      <>
        <style>{`
          @keyframes link-pending-spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
        <span
          role="status"
          aria-label="Loading"
          className={`inline-block shrink-0 ${className}`}
          style={{
            ...spinnerStyle,
            position: "absolute",
            top: 8,
            right: 8,
            width: 18,
            height: 18,
            color: "#fff",
            zIndex: 5,
          }}
        />
      </>
    );
  }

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
            ...spinnerStyle,
            position: "absolute",
            left: 4,
            top: "50%",
            width: 12,
            height: 12,
            marginTop: -6,
          }}
        />
      </span>
    </>
  );
}
