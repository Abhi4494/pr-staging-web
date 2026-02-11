import {
  // HeadingSkeleton,
  ParaSkeleton,
  SkeletonContainer,
} from "@/components/ui/common/loader/LoaderV8";

export default function CommodityDashboardSkeleton() {
  return (
    <section className="commodity-dashboard-section">
      <div className="cd-container">

        {/* Content Grid Skeleton */}
        <SkeletonContainer
          line={1}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {[1, 2].map((i) => (
            <div key={i} className="border rounded-lg p-4">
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
