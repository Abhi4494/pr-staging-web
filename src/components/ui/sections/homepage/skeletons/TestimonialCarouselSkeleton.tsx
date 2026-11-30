import {
  HeadingSkeleton,
  ParaSkeleton,
  // ImageSkeleton,
} from "@/components/ui/common/loader/LoaderV8";

export default function TestimonialCarouselSkeleton() {
  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        {/* Heading Skeleton */}
        <div className="text-left mb-8">
          <HeadingSkeleton className="w-1/3" />
          <ParaSkeleton line={1} className="w-1/2" />
        </div>

        {/* Testimonial Cards Skeleton.
            2026-05-07 — Earlier today this had breakpoint-tiered
            `min-h-*` applied to match real swiper heights, but it was
            REVERTED in the same day's session: the min-h was applied
            to the cards-grid, while this skeleton ALSO has a heading-
            area (~112px) and pagination-dots-area (~40px) wrapping
            it that the real swiper does NOT have — so total skeleton
            height ended up ~152px taller than the min-h target,
            producing a worse jump than baseline. The cards-only-with-
            no-heading-or-pagination skeleton sized correctly for that
            in-StaticTestimonials use case is now inlined directly in
            StaticTestimonials.tsx. This component reverts to natural
            sizing for its remaining consumer (TestimonialCarousel.tsx
            data-fetch loading state, where it stands alone with no
            surrounding heading). The reverted min-h tier left in a
            comment below for archaeology / re-enable if a similar
            standalone consumer ever needs it. */}
        {/* min-h-[490px] md:min-h-[440px] lg:min-h-[365px] xl:min-h-[415px] 2xl:min-h-[370px] */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg p-6 shadow-sm">
              {/* Stars Skeleton */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <div
                    key={star}
                    className="h-5 w-5 bg-gray-5 animate-pulse rounded"
                  />
                ))}
              </div>

              {/* Message Skeleton */}
              <ParaSkeleton line={4} className="mb-4" />

              {/* Author Info Skeleton */}
              <div className="flex items-center gap-4 mt-6">
                {/* Avatar */}
                <div className="h-12 w-12 bg-gray-5 animate-pulse rounded-full" />

                {/* Name and Role */}
                <div className="flex-1">
                  <div className="h-5 w-32 bg-gray-5 animate-pulse rounded mb-2" />
                  <div className="h-4 w-24 bg-gray-5 animate-pulse rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots Skeleton */}
        <div className="flex justify-center gap-2 mt-8">
          {[1, 2, 3, 4].map((i) => (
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
