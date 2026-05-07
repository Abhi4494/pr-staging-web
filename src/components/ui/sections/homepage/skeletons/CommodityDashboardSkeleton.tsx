import {
  // HeadingSkeleton,
  ParaSkeleton,
  SkeletonContainer,
} from "@/components/ui/common/loader/LoaderV8";

export default function CommodityDashboardSkeleton() {
  return (
    <section className="commodity-dashboard-section">
      <div className="cd-container">

        {/* Content Grid Skeleton.
            2026-05-07 — Tweaked for CLS-zero swap-in now that the
            dashboard is rendered inside a <Suspense> boundary in
            page.tsx (TTFB win, but the skeleton MUST match the real
            card geometry or content shifts when it streams in):
              • `lg:grid-cols-2` (was `md:grid-cols-2`) — the dashboard
                uses `lg:flex-row` (Tailwind 1024px). The previous `md`
                breakpoint (768px) caused a side-by-side skeleton to
                swap with a stacked dashboard at 768-1024px → flash.
              • `min-h-[450px]` per card — matches the real card's
                expected height (header + tabs row + ~5 data rows +
                view-all button). Without this, each ~270px skeleton
                card grew to ~500px on swap-in, shifting everything
                below the fold. Tune up if CLS field metric still
                moves on the next CrUX pull. */}
        <SkeletonContainer
          line={1}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {[1, 2].map((i) => (
            <div key={i} className="border rounded-lg p-4 min-h-[450px]">
              {/* Tabs Skeleton */}
              <div className="flex gap-4 mb-6 overflow-x-auto scrollbar-hide">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-32 bg-gray-5 animate-pulse rounded"
                  />
                ))}
              </div>
              <ParaSkeleton line={8} />
              <div className="flex gap-2 mt-4">
                <div className="ml-auto h-8 w-20 bg-gray-5 animate-pulse rounded" />
                {/* <div className="h-8 w-20 bg-gray-5 animate-pulse rounded" /> */}
              </div>
            </div>
          ))}
        </SkeletonContainer>
      </div>
    </section>
  );
}
