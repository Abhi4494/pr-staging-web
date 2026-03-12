import CommonFaq from "@/components/ui/common/faqs/Index";
import StaticTestimonial from "@/components/ui/common/testimonials/StaticTestimonials";
import AboutOurTool from "@/components/ui/sections/sourcing-compass/AboutOurTool";
import SourcingCompassBanner from "@/components/ui/sections/sourcing-compass/banner";
import CaseStudySourcingCompass from "@/components/ui/sections/sourcing-compass/CaseStudy";
import KeyPoints from "@/components/ui/sections/sourcing-compass/KeyPoints";
import OurFeatures from "@/components/ui/sections/sourcing-compass/OurFeatures";
import OurMethodology from "@/components/ui/sections/sourcing-compass/OurMethodology";
import ScheduleADemoSC from "@/components/ui/sections/sourcing-compass/ScheduleADemoSC";
import Statistics from "@/components/ui/sections/sourcing-compass/Statistics";
import UseCases from "@/components/ui/sections/sourcing-compass/UseCases";
import { pageSeoData } from "@/utils/api.helpers";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "sourcing-compass",
  };

  const response = await pageSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle || "Procurement Resource",
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
    },
    keywords: seoData.MetaKeywords,
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      url: seoData.CanonicalUrl,
      siteName: "Procurement Resource",
      type: "website",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

const testimonials = [
  {
    id: 1,
    name: "Procurement Manager ",
    role: "Global FMCG",
    image: "/homepage/testimonial_generic.webp",
    message:
      "Sourcing Compass delivers unparalleled transparency into landed costs, enabling our procurement team to make confident, data-driven sourcing decisions. It has transformed how we optimize costs and manage global suppliers.",
    date: "Dec 15, 2025",
  },
  {
    id: 2,
    name: "Supply Chain Manager",
    role: "FMCG Company",
    image: "/homepage/testimonial_generic.webp",
    message:
      "The end-to-end cost visibility and real-time freight updates from Sourcing Compass have significantly improved our supply chain resilience.",
    date: "Dec 15, 2025",
  },
  {
    id: 3,
    name: "Strategic Sourcing Manager",
    role: "Healthcare Sector",
    image: "/homepage/testimonial_generic.webp",
    message:
      "With Sourcing Compass, we can quickly compare sourcing options factoring in all hidden costs — freight, duties, taxes — enabling smarter decisions that save money and reduce lead times.",
    date: "Dec 15, 2025",
  },
];

const steps = [
  {
    id: 1,
    title: "What is Sourcing Compass?",
    description: [
      "A comprehensive sourcing intelligence tool offering full visibility into true landed costs across global suppliers and routes, enabling smarter, cost-effective procurement decisions.",
    ],
  },
  {
    id: 2,
    title: "Who benefits from Sourcing Compass?",
    description: [
      "Procurement, supply chain, finance, sustainability, and category management teams gain insights for cost optimization, route planning, accurate costing, and strategic sourcing alignment.",
    ],
  },
  {
    id: 3,
    title: "How does it help procurement teams?",
    description: [
      "By enabling supplier benchmarking across regions using true landed cost and market intelligence, the tool helps procurement teams identify optimal sourcing locations, balance cost and risk, and build resilient supply chains under changing tariff and sea freight conditions.",
    ],
  },
  {
    id: 4,
    title: "What are its key features?",
    description: [
      "End-to-end cost breakdowns",
      "Complete tariff transparency",
      "Least cost sourcing location",
      "Integrated in-land logistics network connecting cities, ports, and countries",
      "Editable stimulator-helps manage miscellaneous charges with flexibility",
      "Multi-Currency Compatibility",
      "Port-specific Ocean freight visibility",
      "Negotiation-scenario modelling, etc",
    ],
    desClassName: "flex-wrap",
  },
  {
    id: 5,
    title: "How reliable is the data being reflected?",
    description: [
      "Our data is highly reliable as it is sourced from official websites or subscribed sources as mentioned below:",
      "Tariffs, duties & taxes - Considered from government websites, customs info & subscribed databases.",
      "Sea Freight & port handling charges - Port authority websites & freight forwarders.",
      "Logistics - Logistic Operators & Published Articles.",
    ],
    desClassName: "flex-wrap",
  },
  {
    id: 6,
    title: "Can Sourcing Compass model different sourcing scenarios?",
    description: [
      "Yes, it benchmarks suppliers and routes, simulates cost impacts from duties or freight changes, and identifies optimal sourcing scenarios.",
    ],
  },
  {
    id: 7,
    title: "Can I save my data and access later?",
    description: [
      "Yes, The 'My Workspace' feature helps you save your desired configurations in a centralized space for quick future access.",
    ],
  },
  {
    id: 8,
    title: "Does it track market trends?",
    description: [
      "Yes, all elements like sea freight, tariffs, fuel prices, logistics, port handling charges, etc. are monitored regularly.",
    ],
  },
];

async function SourcingCompassPage() {
  const apiBody = { slug: "sourcing-compass" };
  let h1Text = "Sourcing Compass";
  let breadCrumb = "Sourcing Compass";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Service", href: "service" },
    { name: breadCrumb, href: "sourcing-compass" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <SourcingCompassBanner h1Text={h1Text} breadCrumb={breadCrumb} />
      <AboutOurTool />
      <KeyPoints />
      <Statistics />
      <OurFeatures />
      <UseCases />
      <CaseStudySourcingCompass />
      <ScheduleADemoSC />
      <OurMethodology />
      <StaticTestimonial className="py-10" testimonials={testimonials} />
      <CommonFaq steps={steps} />
      {/* <div>key</div>
      <div>excel</div>
      <div>case complexity</div>
      <div>Form</div> */}
    </>
  );
}

export default SourcingCompassPage;
