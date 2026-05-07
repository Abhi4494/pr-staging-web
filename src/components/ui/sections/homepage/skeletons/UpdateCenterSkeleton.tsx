import {
  HeadingSkeleton,
  ParaSkeleton,
  // 2026-05-07 — `ImageSkeleton` no longer used in the redesigned cards
  // grid below; we use a plain `bg-gray-5 animate-pulse` div with the
  // exact dimensions of the real card's image (`h-60 lg:max-h-[225px]`)
  // so skeleton card heights match production-measured swiper heights
  // per breakpoint. Import kept commented for rollback.
  // ImageSkeleton,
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

        {/* Cards Grid Skeleton.
            2026-05-07 — REDESIGNED to mirror the real UpdateCenter
            swiper's card visibility AND internal layout per breakpoint,
            so the skeleton → final swap does not produce a height shift.
            Targets per breakpoint (measured on procurementresource.com
            production, 2026-05-07):
              <md  (mobile): 1 card visible, real swiper ≈ 472 px tall
              md   (768+):   2 cards visible × 1 row, real ≈ 502 px
              lg+  (1024+):  4 cards visible × 2x2 grid, real ≈ 510 px
            Card-internal layout also flips to mirror the real card
            (`<div className="flex gap-2 flex-col lg:flex-row">`):
              <lg: column (image-top + text-below) ≈ 472 px per card
              lg+: row    (image-left + text-right) ≈ 225 px per card
            Together these eliminate the per-viewport CLS spread that
            the previous `grid-cols-1 md:grid-cols-2 lg:grid-cols-3
            xl:grid-cols-4` layout produced (skeleton was 776 px too
            tall on mobile and ~200 px too short on xl).
            Original 4-always-visible-card grid kept commented below
            for single-revert rollback. */}
        {/*
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="border rounded-lg overflow-hidden">
              <ImageSkeleton h="48" className="w-full" />
              <div className="p-4">
                <div className="h-4 w-20 bg-gray-5 animate-pulse rounded mb-2" />
                <HeadingSkeleton className="mb-2" />
                <ParaSkeleton line={3} />
                <div className="h-4 w-32 bg-gray-5 animate-pulse rounded mt-2" />
              </div>
            </div>
          ))}
        </div>
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`rounded-lg overflow-hidden ${
                // Visibility tracks the real swiper's slidesPerView × grid:
                //   card 1 always; card 2 from md+; cards 3-4 from lg+.
                i === 1
                  ? ""
                  : i === 2
                    ? "hidden md:block"
                    : "hidden lg:block"
              }`}
            >
              {/* Card layout mirrors UpdateCenter.tsx's
                  `<div className="flex gap-2 flex-col lg:flex-row">`
                  exactly so per-breakpoint card heights match prod. */}
              <div className="flex gap-2 flex-col lg:flex-row">
                {/* Image placeholder — `h-60` (240px) below lg matches
                    real card's image height; `lg:max-h-[225px]` matches
                    the lg+ row-layout image. Bg/animate-pulse preserves
                    the visual "loading" affordance. */}
                <div className="relative lg:w-1/2 w-full lg:max-h-[225px] h-60 bg-gray-5 animate-pulse rounded-lg" />
                <div className="lg:w-1/2 p-4 rounded-lg bg-white flex flex-col justify-between">
                  <div>
                    <HeadingSkeleton className="mb-2" />
                    <div className="h-4 w-20 bg-gray-5 animate-pulse rounded mb-2" />
                    <ParaSkeleton line={3} />
                  </div>
                  <div className="h-4 w-32 bg-gray-5 animate-pulse rounded mt-2" />
                </div>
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
