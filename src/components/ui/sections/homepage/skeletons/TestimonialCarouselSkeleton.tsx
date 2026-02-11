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

        {/* Testimonial Cards Skeleton */}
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
