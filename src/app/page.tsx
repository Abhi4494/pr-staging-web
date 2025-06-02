// 'use client';
// import Image from "next/image";

import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
import CommodityNewsletter from "@/components/ui/sections/homepage/CommodityNewsletter";
import ContactSection from "@/components/ui/sections/homepage/Contact";
import HomePageBanner from "@/components/ui/sections/homepage/HomePageBanner";
import OurSolutions from "@/components/ui/sections/homepage/OurSolutions";
import WorkWithUs from "@/components/ui/sections/homepage/WorkWithUs";

export default function Home() {
  return (
    <>
      <HomePageBanner />
      <CommodityDashboard />
      <OurSolutions />
      {/* <div>other sections</div> */}
      <ContactSection />
      <CommodityNewsletter />
      <WorkWithUs />
    </>
  );
}
