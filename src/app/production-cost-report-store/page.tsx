import Banner from "@/components/ui/sections/pcr/banner";
import CaseStudy from "@/components/ui/sections/pcr/CaseStudy";
import MethodologySection from "@/components/ui/sections/pcr/MethodologySection";
import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
import ProductSearch from "@/components/ui/sections/pcr/ProductSearch";
import ReportCarousel from "@/components/ui/sections/pcr/ReportCarousel";
import WhyProcurementResources from "@/components/ui/sections/pcr/WhyProcurementResources";
import ReportUseCases from "@/components/ui/sections/report-sample/ReportUseCases";

import React from "react";

const Pcr = () => {

  return (
    <>
      <div className="space-y-[50px] bg-gray-1">
        <Banner />
        <ProductSearch />
        <ReportCarousel />
        <ReportUseCases className="mb-0 border-0 xl:pb-[50px]" />
        <OurClientsPcr />
        <CaseStudy />
        <WhyProcurementResources />
        <MethodologySection
          imageUrl="/industrial-products-covered/methodology.webp"
          buttonText="View More"
          description="We deliver clear, reliable production cost assessments by combining validated primary data with comprehensive market analysis. Our transparent models provide a verified breakdown of all major cost components, from raw materials to labour. This data-driven approach is benchmarked to support your most informed investment and operational decisions."
          path="/methodology/production-cost-report"
        />
      </div>
    </>
  );
};
export default Pcr;
