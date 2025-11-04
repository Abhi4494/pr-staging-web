"use client";
import React from "react";
// import Banner from "@/components/ui/sections/complexity-reduction/Banner";
// import AboutToolSection from '@/components/ui/sections/complexity-reduction/AboutToolSection';
// import TransformOperation from '@/components/ui/sections/complexity-reduction/TransformOperation';
// import ComplexityCarousel from '@/components/ui/sections/complexity-reduction/ComplexityCarousel';
import CaseStudyComplexity from "@/components/ui/sections/complexity-reduction/CaseStudyComplexity";
import ScheduleaDemo from "@/components/ui/sections/complexity-reduction/ScheduleaDemo";
// import OurMethodologyComp from "@/components/ui/sections/complexity-reduction/OurMethodologyComp";
import ComplexityTestimonial from "@/components/ui/sections/complexity-reduction/ComplexityTestimonial";
import ComplexityFaq from "@/components/ui/sections/complexity-reduction/ComplexityFaq";
import Banner from "@/components/ui/sections/spend-analytics/Banner";
import AboutToolSection from "@/components/ui/sections/spend-analytics/AboutToolSection";
import KeyFeatures from "@/components/ui/sections/spend-analytics/KeyFeatures";
import OurMethodologySpend from "@/components/ui/sections/spend-analytics/OurMethodologySpend";
import AchieveSection from "@/components/ui/sections/spend-analytics/AchieveSection";

const contentData = {
  title: "Case Studies",
  navs: [
    {
      id: 1,
      label: "Case Study 1",
      isActive: true,
      href: "/complexity-reduction/overview",
      content: {
        header: "Complexity Intelligence",
        subDescription: "Turning Complexity into Competitive Advantage",
        description: [
          "Faced with rising inefficiencies from an expanding SKU portfolio, fragmented sourcing processes, and inconsistent supplier performance, the client turned to our Complexity Reduction Tool. We analysed key complexity drivers across SKUs, raw materials, packaging, and suppliers to uncover hidden inefficiencies and drive measurable savings",
        ],
        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },
    {
      id: 2,
      label: "Case Study 2",
      isActive: false,
      href: "/complexity-reduction/impact",
      content: {
        header: "Supplier Complexity & Performance Benchmarking",
        subDescription: "",
        description: [
          "The client struggled with inconsistent supplier evaluation, leading to sourcing inefficiencies and increased risk. Using our Complexity Reduction Tool, we built a performance benchmarking system across delivery, quality, cost, and compliance, supported by interactive dashboards and key KPIs like OTIF and defect rates.",
        ],
        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },

    {
      id: 3,
      label: "Case Study 3",
      isActive: false,
      href: "/complexity-reduction/overview",
      content: {
        header: "Product Portfolio Complexity",
        subDescription: "Streamlining for Focus and Growth",
        description: [
          "A global manufacturer facing SKU overload used our Complexity Reduction Tool to streamline its product portfolio. We scored SKUs on complexity vs. performance and identified low-value, high-effort items through detailed analysis and rationalization modelling.",
          "This led to a 28% SKU reduction, 15% improvement in production scheduling, and 20% lower inventory costs—helping the client simplify operations, reduce waste, and stay focused on high-impact growth.",
        ],

        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },
  ],
};

const SpendAnalytics = () => {
  return (
    <div className="mb-[50px]">
      <Banner />
      <AboutToolSection />
      {/* <TransformOperation /> */}
      {/* <ComplexityCarousel /> */}
      <AchieveSection />
      <KeyFeatures />
      <CaseStudyComplexity content={contentData} />
      <ScheduleaDemo />
      <OurMethodologySpend />
      <ComplexityTestimonial />
      <ComplexityFaq />
    </div>
  );
};

export default SpendAnalytics;
