"use client";
import CommonFaq from "@/components/ui/common/faqs/Index";
import StaticTestimonial from "@/components/ui/common/testimonials/StaticTestimonials";
import CaseStudyComplexity from "@/components/ui/sections/complexity-reduction/CaseStudyComplexity";
// import ComplexityFaq from "@/components/ui/sections/complexity-reduction/ComplexityFaq";
// import ComplexityTestimonial from "@/components/ui/sections/complexity-reduction/ComplexityTestimonial";
// import OurMethodologyComp from "@/components/ui/sections/complexity-reduction/OurMethodologyComp";
import AboutOurTool from "@/components/ui/sections/cost-model/AboutOurTool";
import Banner from "@/components/ui/sections/cost-model/Banner";
import CostDashboard from "@/components/ui/sections/cost-model/CostDashboard";
// import HighCards from "@/components/ui/sections/cost-model/HighCards";
import OperationDash from "@/components/ui/sections/cost-model/OperationDash";
import OurMethodologyCost from "@/components/ui/sections/cost-model/OurMethodologyCost";
import { useStaticPageData } from "@/hooks/useStaticPageData";
import React from "react";

const contentData = {
  title: "Case Studies",
  navs: [
    {
      id: 1,
      label: "Case Study 1",
      isActive: true,
      href: "/complexity-reduction/overview",
      content: {
        header: "Stronger Supplier Negotiations",
        subDescription: "",
        desClass: "flex items-baseline gap-2",
        description: [
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Validate supplier cost breakdowns with a detailed should-cost model</span>",
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Separate genuine cost changes from price padding</span>",
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Build fact-based negotiation decks with visuals pulled directly from the dashboards</span>",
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
        header: "Budgeting and Forecasting",
        subDescription: "",
        desClass: "flex items-baseline gap-2",
        description: [
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Use historical cost progression to build realistic budgets</span>",
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Stress-test future scenarios on feedstock, utilities, and FX</span>",
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Align procurement, finance, and operations on one set of numbers</span>",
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
        header: "Make-vs-Buy and CAPEX Decisions ",
        subDescription: "",
        desClass: "flex items-baseline gap-2",
        description: [
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Compare internal production cost to external supply options</span>",
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Evaluate payback for new capacity, process changes, or technology upgrades</span>",
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Support board-level decisions with clear cost projections</span>",
        ],

        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },
    {
      id: 4,
      label: "Case Study 4",
      isActive: false,
      href: "/complexity-reduction/overview",
      content: {
        header: "Portfolio and Market Strategy",
        subDescription: "",
        desClass: "flex items-baseline gap-2",
        description: [
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Understand which products, grades, and markets offer the best contribution after full cost</span>",
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Prioritise categories for sourcing events and long-term contracts </span>",
          "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Align commercial pricing with the true cost base</span>",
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
    role: "Global FMCG",
    image: "/homepage/testimonial_generic.webp",
    date: "15 January 2025",
    message:
      "Digital cost models have changed how we talk to suppliers. We now walk into reviews with a clear, quantified view of what the product should cost and which levers matter.",
  },
  {
    id: 2,
    name: "Cost Engineer",
    role: "Chemical Manufacturer",
    image: "/homepage/testimonial_generic.webp",
    date: "22 February 2025",
    message:
      "The simulator and sensitivity views save weeks of manual recalculation. We can change feedstock prices or yields in seconds and see the impact on cost immediately.",
  },
  {
    id: 3,
    name: "CFO",
    role: "Industrial Products Company",
    image: "/homepage/testimonial_generic.webp",
    date: "30 March 2025",
    message:
      "For strategic materials, this is now our single source of truth for should-costs. It has raised the quality of budgeting and negotiation discussions across the board.",
  },
];

const steps = [
  {
    title: "What is a Digital Cost Model?",
    description: [
      "A digital cost model is a structured, interactive representation of the full cost of producing a product. It covers raw materials, utilities, labour, overheads, co-products, CAPEX, financing, and packaging, and lets procurement teams see how each part contributes to the final price.",
    ],
  },
  {
    title: "How is this different from a spreadsheet cost model?",
    description: [
      "Traditional spreadsheets are static, hard to maintain, and usually sit with one person. The Digital Cost Model Tool is multi-user, visual, and scenario-ready, with version control, built-in sensitivity, and live dashboards that can be used directly during meetings.",
    ],
  },
  {
    title: "Who uses the Digital Cost Model Tool?",
    description: [
      "Typical users include category managers, strategic sourcing teams, cost engineers, finance partners, and plant or operations leads who need a consistent view of production cost.",
    ],
  },
  {
    title: "What data do we need to get started",
    description: [
      "We usually start with BOMs, consumption norms, plant cost sheets, utility tariffs, labour and overhead details, and recent supplier quotes. Market intelligence on feedstocks and utilities further strengthens the model.",
    ],
  },
  {
    title: "How often can the models be updated?",
    description: [
      "Models can be updated as often as required. Many clients refresh monthly or quarterly, while some critical categories are updated with every major market move.",
    ],
  },
  {
    title: "Can the tool connect with our existing systems?",
    description: [
      "Yes. Data can be imported from ERP or data warehouses via automated pipelines or standardized templates, depending on your IT environment and security requirements.",
    ],
  },
];

const CostModel = () => {
  const apiBody = {
    slug: "should-cost-model",
  };

  const defaultH1Text = "Should Cost Model";
  const defaultBreadCrumb = "Should Cost Model";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <div>
      <Banner h1Text={h1Text || defaultH1Text} breadCrumb={breadCrumb} />
      <AboutOurTool />
      {/* <HighCards /> */}
      <OperationDash />
      <CostDashboard />
      <CaseStudyComplexity content={contentData} />
      <OurMethodologyCost imageSrc={"/cost-model/our-methodology.png"} />
      {/* <ComplexityTestimonial /> */}
      <StaticTestimonial
        className="pt-12"
        containerClassName="py-10"
        testimonials={testimonials}
      />
      <CommonFaq steps={steps} />
      {/* <ComplexityFaq /> */}
    </div>
  );
};

export default CostModel;
