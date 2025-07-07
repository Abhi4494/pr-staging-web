'use-client'
import MethodologySection from "@/components/ui/sections/industrial-products-covered/MethodologySection";
import Banner from "@/components/ui/sections/pcr/banner";
import CaseStudy from "@/components/ui/sections/pcr/CaseStudy";
import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
import ProductSearch from "@/components/ui/sections/pcr/ProductSearch";
import ReportCarousel from "@/components/ui/sections/pcr/ReportCarousel";
import WhyProcurementResources from "@/components/ui/sections/pcr/WhyProcurementResources";
import ReportUseCases from "@/components/ui/sections/report-sample/ReportUseCases";


import React from 'react'

const Pcr = () => {
    return (
        <>
            <div className="space-y-[50px] bg-gray-1 mb-[50px]">
                <Banner />
                <ProductSearch />
                <ReportCarousel />
                <ReportUseCases className="mb-0 border-0 xl:pb-[50px]" />
                <OurClientsPcr/>
                <CaseStudy/>
                <WhyProcurementResources/>
                 <MethodologySection
                          imageUrl="/industrial-products-covered/methodology.webp"
                          buttonText="View More"
                          description="Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. "
                        />
            </div>
        </>
    );
}
export default Pcr
