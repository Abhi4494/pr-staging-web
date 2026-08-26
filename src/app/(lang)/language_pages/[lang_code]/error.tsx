"use client";

// ============================================================================
// Route-level error boundary for the localized tree — verbatim copy of
// src/app/(site)/error.tsx, which this tree inherited before the 2026-08-26
// root-layout split moved it out of the (site) group. Kept as a copy rather
// than a re-export because Next.js requires error.tsx to be a client component
// with a default export at the segment it guards.
// ============================================================================

/**
 * Global error boundary — catches unhandled runtime errors (including chunk load failures)
 * and shows a recovery UI instead of crashing the entire page.
 *
 * Common triggers:
 * - Stale JS chunks after a new deployment (hash mismatch)
 * - Network failures loading dynamic imports
 * - Unexpected API responses crashing client components
 */

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // If the error is a chunk load failure, a full reload fetches fresh HTML with correct chunk hashes
    const isChunkError =
      error.message?.includes("Loading chunk") ||
      error.message?.includes("Failed to fetch") ||
      error.message?.includes("ChunkLoadError") ||
      error.message?.includes("Loading CSS chunk");

    if (isChunkError) {
      window.location.reload();
    }
  }, [error]);

  return (
    // min-h-screen (was min-h-[60vh]): the site-wide cookie strip is `sticky
    // bottom-0` and only pins to the viewport bottom when the body overflows it.
    // A short error page left the body shorter than the viewport, so the strip
    // dropped to its natural flow position (mid-screen). Forcing full-viewport
    // height here gives the sticky strip something to clamp to. Mirrors the
    // websearch-route fix (commit 6706cec6).
    // data-testid: stable crash marker for automation testing. Both this
    // route-level boundary and global-error.tsx carry the shared
    // "app-error-boundary" id (assert count === 0 to detect ANY crash), plus a
    // boundary-specific id so tests can tell a route crash apart from a
    // full-shell/layout crash.
    <div
      data-testid="app-error-boundary"
      data-error-boundary="route"
      className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center"
    >
      <h2 className="text-2xl font-heading font-semibold text-black-1">
        Something went wrong
      </h2>
      <p className="text-black-2 max-w-md">
        We encountered an unexpected error. Please try again or refresh the
        page.
      </p>
      <div className="flex gap-3">
        <button
          onClick={() => reset()}
          className="px-6 py-2.5 bg-purple-1 text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          Try Again
        </button>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2.5 border border-gray-4 text-black-1 rounded-lg hover:bg-gray-1 transition-colors"
        >
          Refresh Page
        </button>
      </div>
    </div>
  );
}
