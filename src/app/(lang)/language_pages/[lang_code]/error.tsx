"use client";

// ============================================================================
// Route-level error boundary for the localized tree — verbatim copy of
// src/app/(site)/error.tsx, which this tree inherited before the 2026-08-26
// root-layout split moved it out of the (site) group. Kept as a copy rather
// than a re-export because Next.js requires error.tsx to be a client component
// with a default export at the segment it guards.
// ============================================================================

/**
 * Global error boundary — catches unhandled runtime errors (including chunk load failures
 * and transient backend/API failures) and shows a recovery UI instead of crashing the page.
 *
 * Common triggers:
 * - Stale JS chunks after a new deployment (hash mismatch)
 * - Network failures loading dynamic imports
 * - Unexpected API responses crashing client components
 * - Transient backend failures (5xx / timeout / network) on detail-page fetches
 *   (2026-09-08, team-provided copy) — these used to be caught by the fetcher
 *   and collapsed into notFound(), showing "Page Not Found" for a real slug
 *   just because the API was briefly down. Fetchers now throw a plain Error
 *   in that case instead of returning null, so it lands here.
 */

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // AUTO-RELOAD DISABLED (2026-12-22): this used to reload the page by itself on
    // any "Failed to fetch"/chunk error with NO guard, so a flaky network or a
    // backend blip made the page refresh in a loop ("jerky"). Now the error is
    // shown once and the user chooses Refresh / Go Home. Set to true to restore.
    const AUTO_RELOAD_ENABLED = false;
    
    // If the error is a chunk load failure, a full reload fetches fresh HTML with correct chunk hashes
    const isChunkError =
      error.message?.includes("Loading chunk") ||
      error.message?.includes("Failed to fetch") ||
      error.message?.includes("ChunkLoadError") ||
      error.message?.includes("Loading CSS chunk");

    if (AUTO_RELOAD_ENABLED && isChunkError) {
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
        {/* OLD (preserved per memory rule): We encountered an unexpected
            error. Please try again or refresh the page. */}
        We&apos;re having trouble loading this page right now. Please try
        again in a few moments.
      </p>
      <div className="flex gap-3">
        {/* OLD (preserved per memory rule): a "Try Again" button calling
            reset() sat here, replaced by "Go Home" per team spec 2026-09-08. */}
        <Link
          href="/"
          className="px-6 py-2.5 bg-purple-1 text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          Go Home
        </Link>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2.5 border border-gray-4 text-black-1 rounded-lg hover:bg-gray-1 transition-colors"
        >
          Refresh
        </button>
      </div>
    </div>
  );
}
