import {
  HeadingSkeleton,
  ParaSkeleton,
  ImageSkeleton,
  // SkeletonContainer,
} from "@/components/ui/common/loader/LoaderV8";

export default function UpdateCenterSkeleton() {
  return (
    <section className="update-center-section">
      <div className="uc-container">
        {/* Heading Skeleton */}
        <div className="text-center mb-8">
          <HeadingSkeleton className="w-1/3 mx-auto" />
          <ParaSkeleton line={1} className="w-1/2 mx-auto" />
        </div>

        {/* Navigation Arrows Skeleton */}
        <div className="flex gap-4 mb-4">
          <div className="ml-auto h-10 w-10 bg-gray-5 animate-pulse rounded-full" />
          <div className="h-10 w-10 bg-gray-5 animate-pulse rounded-full" />
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="border rounded-lg overflow-hidden">
              {/* Image Skeleton */}
              <ImageSkeleton h="48" className="w-full" />

              {/* Content Skeleton */}
              <div className="p-4">
                <div className="h-4 w-20 bg-gray-5 animate-pulse rounded mb-2" />
                <HeadingSkeleton className="mb-2" />
                <ParaSkeleton line={3} />
                <div className="h-4 w-32 bg-gray-5 animate-pulse rounded mt-2" />
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots Skeleton */}
        <div className="flex justify-center gap-2 mt-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-2 w-2 bg-gray-5 animate-pulse rounded-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
