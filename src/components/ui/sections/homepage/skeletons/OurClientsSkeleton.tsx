import {
  HeadingSkeleton,
  // ImageSkeleton,
} from "@/components/ui/common/loader/LoaderV8";

export default function OurClientsSkeleton() {
  return (
    <section className="our-clients-section mb-0">
      <div className="oc-container">
        {/* Heading Skeleton */}
        <div className="heading-area text-center mb-6">
          <HeadingSkeleton className="w-1/4 mx-auto" />
        </div>

        {/* Clients Logos Container */}
        <div className="clients-bg px-[36px] tab-sm:px-4 md:py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="flex items-center justify-center p-4 border rounded"
              >
                <div className="h-16 w-32 bg-gray-5 animate-pulse rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
