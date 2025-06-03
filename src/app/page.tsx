// 'use client';
// import Image from "next/image";

import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
import CommodityNewsletter from "@/components/ui/sections/homepage/CommodityNewsletter";
import ContactSection from "@/components/ui/sections/homepage/Contact";
import HomePageBanner from "@/components/ui/sections/homepage/HomePageBanner";
import OurClients from "@/components/ui/sections/homepage/OurClients";
import OurSolutions from "@/components/ui/sections/homepage/OurSolutions";
import TestimonialCarousel from "@/components/ui/sections/homepage/TestimonialCarousel";
import UpdateCenter from "@/components/ui/sections/homepage/UpdateCenter";
import WorkWithUs from "@/components/ui/sections/homepage/WorkWithUs";

export default function Home() {
  return (
    <>
      <HomePageBanner />
      <CommodityDashboard />
      <OurSolutions />
      <UpdateCenter />
      <OurClients />
      <TestimonialCarousel />
      {/* <div>other sections</div> */}
      <ContactSection />
      <CommodityNewsletter />
      <WorkWithUs />
    </>
  );
}
