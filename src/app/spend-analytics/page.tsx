"use client";
import React from "react";
// import Banner from "@/components/ui/sections/complexity-reduction/Banner";
// import AboutToolSection from '@/components/ui/sections/complexity-reduction/AboutToolSection';
// import TransformOperation from '@/components/ui/sections/complexity-reduction/TransformOperation';
// import ComplexityCarousel from '@/components/ui/sections/complexity-reduction/ComplexityCarousel';
// import OurMethodologyComp from "@/components/ui/sections/complexity-reduction/OurMethodologyComp";
// import ComplexityFaq from "@/components/ui/sections/complexity-reduction/ComplexityFaq";
// import CommonFaq from "@/components/ui/common/faqs";
// import ComplexityTestimonial from "@/components/ui/sections/complexity-reduction/ComplexityTestimonial";
import CaseStudyComplexity from "@/components/ui/sections/complexity-reduction/CaseStudyComplexity";
import ScheduleaDemo from "@/components/ui/sections/complexity-reduction/ScheduleaDemo";
import Banner from "@/components/ui/sections/spend-analytics/Banner";
import AboutToolSection from "@/components/ui/sections/spend-analytics/AboutToolSection";
import KeyFeatures from "@/components/ui/sections/spend-analytics/KeyFeatures";
import OurMethodologySpend from "@/components/ui/sections/spend-analytics/OurMethodologySpend";
import AchieveSection from "@/components/ui/sections/spend-analytics/AchieveSection";
import SpendFaq from "@/components/ui/sections/spend-analytics/SpendFaqs";
import StaticTestimonial from "@/components/ui/common/testimonials/StaticTestimonials";
import { useStaticPageData } from "@/hooks/useStaticPageData";

const contentData = {
  title: "Case Studies",
  navs: [
    {
      id: 1,
      label: "Case Study 1",
      isActive: true,
      href: "/complexity-reduction/overview",
      content: {
        header: "Unified Spend Visibility Driving Cost Savings",
        subDescription: "",
        description: [
          "A client was facing challenges because their spend data was scattered across multiple systems, making it difficult to see where the money was going and identify savings opportunities. Our tool brought all this data together in one place, organized it into clear categories, and highlighted the main cost drivers. As a result, the client achieved over 90% spend visibility, identified 12% potential cost savings, and gained stronger leverage during supplier negotiations.",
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
        header: "Supplier Consolidation & Risk Management",
        subDescription: "",
        description: [
          "The client was dealing with too many small vendors, which led to inefficiencies and increased risk. Using our dashboard, we conducted supplier benchmarking and tail spend analysis to identify areas for improvement. This helped the client reduce their vendors by 25%, improve compliance, and build stronger relationships with key strategic suppliers.",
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
        header: "Cost Optimization Webtool for Supply Chain",
        subDescription: "",
        description: [
          "The client faced challenges in managing complex supplier-processor-factory allocations while trying to keep overall supply chain costs low. To solve this, we built a web tool that combines cost modeling, solver-based optimization, and interactive dashboards for easy scenario analysis and trend tracking. This helped identify the most cost-effective routes, optimize allocations within given constraints, reduce total spend, and deliver valuable insights to support better procurement decisions.",
          // "This led to a 28% SKU reduction, 15% improvement in production scheduling, and 20% lower inventory costs—helping the client simplify operations, reduce waste, and stay focused on high-impact growth.",
        ],

        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },
  ],
};

const testimonials = [
  {
    id: 1,
    name: "Procurement Director",
    role: "FMCG Company",
    image: "/homepage/testimonial_generic.webp",
    date: "15 January 2025",
    message:
      "Our spend data was scattered across systems, making reporting slow and incomplete. With the Spend Analytics Tool, we gained a single source of truth, cut unmanaged spend by 20%, and identified savings worth 10% of our indirect spend. It has transformed supplier negotiations for us.",
  },
  {
    id: 2,
    name: "CFO",
    role: "Global Manufacturing Firm",
    image: "/homepage/testimonial_generic.webp",
    date: "22 February 2025",
    message:
      "Earlier, spend reporting took weeks and was unreliable. Now we have real-time visibility, accurate supplier data, and faster forecasting. We reduced reporting time to days and unlocked 15% savings in indirect categories.",
  },
  {
    id: 3,
    name: "Head of Strategic Sourcing",
    role: "Consumer Goods Company",
    image: "/homepage/testimonial_generic.webp",
    date: "30 March 2025",
    message:
      "We lacked clarity on supplier performance and overlaps. The tool helped us consolidate vendors, improve compliance, and strengthen negotiations. Today, we focus on high-value suppliers while reducing risk and cost.",
  },
];

const SpendAnalytics = () => {
  const apiBody = {
    slug: "spend-analytics",
  };
  const defaultH1Text = "Spend Analytics";
  const defaultBreadCrumb = "Spend Analytics";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <div className="">
      <Banner h1Text={h1Text || defaultH1Text} breadCrumb={breadCrumb} />
      <AboutToolSection />
      {/* <TransformOperation /> */}
      {/* <ComplexityCarousel /> */}
      <AchieveSection />
      <KeyFeatures />
      <CaseStudyComplexity content={contentData} />
      <ScheduleaDemo />
      <OurMethodologySpend />
      {/* <ComplexityTestimonial /> */}
      <StaticTestimonial
        className="pt-12"
        containerClassName="py-10"
        testimonials={testimonials}
      />
      <SpendFaq />
    </div>
  );
};

export default SpendAnalytics;
