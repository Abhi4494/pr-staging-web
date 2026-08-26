/**
 * GLOBAL loading state for the whole (site) tree — the full-screen LoaderV5.
 *
 * 2026-08-26 — READ THIS BEFORE DELETING OR MOVING THIS FILE.
 *
 * It is the ONLY loading.tsx in the site tree, so it sits above EVERY page and
 * has two non-obvious side effects:
 *
 * 1. SOFT 404s (known, accepted). A loading.tsx wraps everything below it in a
 *    <Suspense> boundary, so React flushes the shell — and the HTTP status is
 *    committed — before any `notFound()` deeper in the tree is raised. That is
 *    why every in-app 404 (`/reports/<bad-slug>`, `/blog/<bad-slug>`,
 *    `/resource-center/<bad-slug>`, `/cost-analysis/<bad-slug>`, …) answers
 *    **HTTP 200** with the branded 404 page instead of a real 404. Google
 *    reports those as "Soft 404".
 *
 *    Measured both ways on the same build: file present → 200, file removed →
 *    404. The trade-off was put to the user on 2026-08-26 and the SPINNER WON —
 *    the route-transition UX is considered worth the soft 404 for now.
 *
 *    NOTE this does NOT affect URLs that match no route at all (/a/b/c): those
 *    go to src/app/not-found.tsx and correctly answer 404.
 *
 * 2. It is silently propping up the BUILD. `price-trend-coverage/PageContainer`
 *    (rendered by /resource-center) calls next/navigation's useSearchParams(),
 *    which Next requires to sit inside a Suspense boundary on a statically
 *    prerendered page. This file is that boundary. Delete it and the build
 *    fails outright with:
 *      "useSearchParams() should be wrapped in a suspense boundary at page
 *       /resource-center"  (missing-suspense-with-csr-bailout)
 *    The fix, if this file ever goes, is a local <Suspense> around
 *    <PageContainer/> in src/app/(site)/(public)/resource-center/page.tsx.
 *
 * If the soft 404 has to be fixed later WITHOUT losing the spinner, the shape
 * that works is a per-segment loading.tsx instead of this global one: a
 * segment's own layout.tsx sits OUTSIDE its loading.tsx boundary, so a
 * `reports/[slug]/loading.tsx` is safe while the notFound() stays in
 * `reports/[slug]/layout.tsx`. Detail routes that raise notFound() from
 * page.tsx (blog, resource-center, news-and-articles) would have to move that
 * check into a co-located layout first. Full write-up + measurements:
 * dummy/old-code/2026-08-26/soft-404-fix/README.md
 */
import CustomLoader from "@/components/ui/common/loader/LoaderV5";

/**
 * Global loading state - uses CustomLoader for consistent UX
 */
export default function Loading() {
  return (
    <div className="relative h-screen bg-gray-4 flex items-center justify-center">
      <CustomLoader />
    </div>
  );
}
