// 2026-05-06 — DEPRECATED. Body commented out as part of the homepage
// SSR/Suspense pass (V3-port). Below-fold sections are now rendered via
// async server components in `ServerSections.tsx`, wrapped in <Suspense>
// boundaries directly inside `app/(site)/(public)/page.tsx`. The old
// pattern below — `next/dynamic({ ssr: false })` + IntersectionObserver
// (`LazySection`) — shipped empty HTML below the fold and popped each
// section in client-side after hydration, which contributed to the
// desktop CLS regression (0.09 → 0.28 in late April 2026) and hurt SEO
// (no below-fold content in view-source).
//
// File kept on disk so the change is a single-revert rollback if SSR
// streaming causes unforeseen issues. Once we're confident the new
// pattern is stable for a full CrUX cycle, delete this file outright.

// "use client";
//
// import dynamic from "next/dynamic";
// import { LazySection } from "@/components/ui/common/LazySection";
//
// const UpdateCenter = dynamic(
//   () => import("@/components/ui/sections/homepage/UpdateCenter"),
//   { ssr: false }
// );
// // const CommodityNewsletter = dynamic(
// //   () => import("@/components/ui/sections/homepage/CommodityNewsletter"),
// //   { ssr: false }
// // );
// const OurClients = dynamic(
//   () => import("@/components/ui/sections/homepage/OurClients"),
//   { ssr: false }
// );
// const TestimonialCarousel = dynamic(
//   () => import("@/components/ui/sections/homepage/TestimonialCarousel"),
//   { ssr: false }
// );
// const ContactSection = dynamic(
//   () => import("@/components/ui/sections/homepage/Contact"),
//   { ssr: false }
// );
// const WorkWithUs = dynamic(
//   () => import("@/components/ui/sections/homepage/WorkWithUs"),
//   { ssr: false }
// );
//
// export default function HomePageLazySections() {
//   return (
//     <>
//       <LazySection minHeight="400px">
//         <UpdateCenter />
//       </LazySection>
//
//       {/* <LazySection minHeight="300px">
//         <CommodityNewsletter />
//       </LazySection> */}
//
//       <LazySection className="mb-0" minHeight="200px">
//         <OurClients />
//       </LazySection>
//
//       <LazySection minHeight="400px" className="mb-0">
//         <TestimonialCarousel />
//       </LazySection>
//
//       <LazySection minHeight="500px">
//         <ContactSection />
//       </LazySection>
//
//       <LazySection minHeight="300px">
//         <WorkWithUs />
//       </LazySection>
//     </>
//   );
// }

// Empty default export keeps the module valid in case anything still
// holds a stale import reference. Should not actually be imported anymore.
export default function HomePageLazySectionsDeprecated() {
  return null;
}
