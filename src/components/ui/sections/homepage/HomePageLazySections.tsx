"use client";

import dynamic from "next/dynamic";
import { LazySection } from "@/components/ui/common/LazySection";

const UpdateCenter = dynamic(
  () => import("@/components/ui/sections/homepage/UpdateCenter"),
  { ssr: false }
);
// const CommodityNewsletter = dynamic(
//   () => import("@/components/ui/sections/homepage/CommodityNewsletter"),
//   { ssr: false }
// );
const OurClients = dynamic(
  () => import("@/components/ui/sections/homepage/OurClients"),
  { ssr: false }
);
const TestimonialCarousel = dynamic(
  () => import("@/components/ui/sections/homepage/TestimonialCarousel"),
  { ssr: false }
);
const ContactSection = dynamic(
  () => import("@/components/ui/sections/homepage/Contact"),
  { ssr: false }
);
const WorkWithUs = dynamic(
  () => import("@/components/ui/sections/homepage/WorkWithUs"),
  { ssr: false }
);

export default function HomePageLazySections() {
  return (
    <>
      <LazySection minHeight="400px">
        <UpdateCenter />
      </LazySection>

      {/* <LazySection minHeight="300px">
        <CommodityNewsletter />
      </LazySection> */}

      <LazySection className="mb-0" minHeight="200px">
        <OurClients />
      </LazySection>

      <LazySection minHeight="400px" className="mb-0">
        <TestimonialCarousel />
      </LazySection>

      <LazySection minHeight="500px">
        <ContactSection />
      </LazySection>

      <LazySection minHeight="300px">
        <WorkWithUs />
      </LazySection>
    </>
  );
}
