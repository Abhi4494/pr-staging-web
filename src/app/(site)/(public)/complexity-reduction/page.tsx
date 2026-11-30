import React from "react";
import Banner from "@/components/ui/sections/complexity-reduction/Banner";
import AboutToolSection from "@/components/ui/sections/complexity-reduction/AboutToolSection";
import TransformOperation from "@/components/ui/sections/complexity-reduction/TransformOperation";
import ComplexityCarousel from "@/components/ui/sections/complexity-reduction/ComplexityCarousel";
import CaseStudyComplexity from "@/components/ui/sections/complexity-reduction/CaseStudyComplexity";
import ScheduleaDemo from "@/components/ui/sections/complexity-reduction/ScheduleaDemo";
import OurMethodologyComp from "@/components/ui/sections/complexity-reduction/OurMethodologyComp";
// import ComplexityTestimonial from "@/components/ui/sections/complexity-reduction/ComplexityTestimonial";
import ComplexityFaq from "@/components/ui/sections/complexity-reduction/ComplexityFaq";
import StaticTestimonial from "@/components/ui/common/testimonials/StaticTestimonials";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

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
          "Faced with rising inefficiencies from an expanding <strong>SKU portfolio</strong>, fragmented <strong>sourcing processes</strong>, and inconsistent <strong>supplier performance</strong>, the client turned to our <strong>Complexity Reduction Tool</strong>. We analysed key <strong>complexity drivers </strong> across SKUs, raw materials, packaging, and suppliers to uncover hidden inefficiencies and drive measurable savings.",
          "The result: 35% reduction in low-performing SKUs, 25% packaging simplification, 20% fewer raw materials, and up to 40% better supplier performance visibility—driving 10–12% cost savings and turning complexity into a competitive edge.",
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
          "This enabled a 30% improvement in supplier visibility, helped rationalize underperformers, reduced sourcing risks, and empowered data-driven supplier decisions for stronger, more strategic partnerships.",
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

const testimonials = [
  {
    id: 1,
    name: "Procurement Lead",
    role: "FMCG Company",
    image: "/homepage/testimonial_generic.webp",
    date: "15 January 2025",
    message:
      "The Complexity Tool helped us uncover inefficiencies we didn't even know existed. By rationalizing SKUs and simplifying our material base, we were able to cut sourcing costs by over 10% and streamline supplier negotiations significantly. It's now an essential part of our procurement strategy.",
  },
  {
    id: 2,
    name: "Head of Operations",
    role: "Global Manufacturing Firm",
    image: "/homepage/testimonial_generic.webp",
    date: "22 February 2025",
    message:
      "Before using this tool, we were overwhelmed by product and packaging variations that made planning chaotic. The visual dashboards and complexity scoring system gave us instant clarity. We reduced our packaging variants by 25% and improved production efficiency across plants.",
  },
  {
    id: 3,
    name: "VP, Strategy & Transformation",
    role: "Consumer Goods Company",
    image: "/homepage/testimonial_generic.webp",
    date: "30 March 2025",
    message:
      "This tool bridges the gap between complexity and performance. It gave our teams a shared view of where complexity was hurting margins—and where simplification would have the biggest impact. The insights directly supported our cost-saving and growth initiatives.",
  },
];

async function ComplexityReduction() {
  const apiBody = { slug: "complexity-reduction" };
  let h1Text = "Complexity Reduction";
  let breadCrumb = "Complexity Reduction";

  try {
    const seoResp = await pageSeoData(apiBody);
    if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
      h1Text = seoResp.data.page_name || h1Text;
      breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
    }
  } catch (err) {
    console.error("Failed to fetch SEO data for complexity-reduction:", err);
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Service", href: "service" },
    { name: breadCrumb, href: "complexity-reduction" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <div>
        <Banner h1Text={h1Text} breadCrumb={breadCrumb} />
        <AboutToolSection />
        <TransformOperation />
        <ComplexityCarousel />
        <CaseStudyComplexity content={contentData} />
        <ScheduleaDemo />
        <OurMethodologyComp imageSrc="/complexity-reduction/method.webp" />
        {/* <ComplexityTestimonial /> */}
        <StaticTestimonial
          className="pt-12"
          containerClassName="py-10"
          testimonials={testimonials}
        />
        <ComplexityFaq />
      </div>
    </>
  );
}

export default ComplexityReduction;
