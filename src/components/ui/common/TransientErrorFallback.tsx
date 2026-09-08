"use client";

/**
 * Inline "Something went wrong" fallback for ISR-cached detail routes
 * (2026-09-08). NOT a route-level error.tsx boundary — this is rendered as
 * ordinary page content, returned directly from a layout/page's try/catch
 * around its fetcher call.
 *
 * Why not just throw and let error.tsx catch it (like the non-ISR routes
 * do)? Verified empirically (production build, A/B against a non-ISR
 * route): on a route with `revalidate` + `generateStaticParams() => []`,
 * a thrown error during the FIRST on-demand generation of a given slug
 * (nothing cached yet) does NOT reach the nearest error.tsx boundary — Next
 * treats it as a failed static-generation pass and falls back to its own
 * generic, unbranded "500: Internal Server Error" page instead. Slugs that
 * already have a cached ISR entry are unaffected (stale-while-revalidate
 * keeps serving the last good copy on a background revalidation failure),
 * but any never-before-cached slug (new report, or any slug right after a
 * deploy) hit during a backend blip would show the raw Next 500 page.
 *
 * The fix: don't throw on these routes. Catch the transient error locally
 * and return this component as normal page content (a successful render).
 * `unstable_noStore()` was tried first to keep this response out of the ISR
 * cache, but calling it during an on-demand ISR generation pass throws its
 * own hard, unhandled `DYNAMIC_SERVER_USAGE` error — worse than the problem
 * it was meant to fix. Callers instead call `revalidatePath(their own path)`
 * in the same catch block right before returning this component: it doesn't
 * force the CURRENT render dynamic, it just marks the just-cached fallback
 * stale so the NEXT request triggers a background regeneration — self-heals
 * within ~1 extra stale request instead of the full `revalidate` window.
 *
 * Same copy/buttons as src/app/(site)/error.tsx (team spec 2026-09-08) —
 * kept as a separate component instead of importing error.tsx's JSX
 * because error.tsx's default export is wired to Next's error-boundary
 * prop contract ({ error, reset }), not meant to be rendered as a normal
 * child.
 */

import Link from "next/link";

export default function TransientErrorFallback() {
  return (
    <div
      data-testid="app-error-boundary"
      data-error-boundary="inline-transient"
      className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center"
    >
      <h2 className="text-2xl font-heading font-semibold text-black-1">
        Something went wrong
      </h2>
      <p className="text-black-2 max-w-md">
        We&apos;re having trouble loading this page right now. Please try
        again in a few moments.
      </p>
      <div className="flex gap-3">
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
