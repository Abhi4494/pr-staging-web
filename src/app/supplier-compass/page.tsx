import ScheduleaDemo from "@/components/ui/common/schedule-demo/ScheduleADemo";
// import ScheduleaDemo from "@/components/ui/sections/complexity-reduction/ScheduleaDemo";
import Banner from "@/components/ui/sections/supplier-compass/Banner";
import SupplierCommon from "@/components/ui/sections/supplier-compass/SupplierCommon";
import { pageSeoData } from "@/utils/api.helpers";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
// import SupplierBanchmark from '@/components/ui/sections/supplier-compass/SupplierBanchmark';
// import SupplierRisk from '@/components/ui/sections/supplier-compass/SupplierRisk';
// import SupplyChain from '@/components/ui/sections/supplier-compass/SupplyChain';
// import SupplierScouting from "@/components/ui/sections/supplier-compass/SupplierScouting";
import React from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "supplier-compass",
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

const SupplierCompass = async () => {
  const apiBody = { slug: "supplier-compass" };
  let h1Text = "Supplier Compass";
  let breadCrumb = "Supplier Compass";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Service", href: "service" },
    { name: breadCrumb, href: "supplier-compass" },
  ]);

  return (
    <div>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <Banner h1Text={h1Text} breadCrumb={breadCrumb} />
      <SupplierCommon
        h2Text="Supplier Scouting"
        desc="Our Supplier Scouting tool identifies, evaluates, and onboards high-potential suppliers, enhancing sourcing flexibility and strengthening supply chain resilience. It helps you match suppliers to your business needs through extensive market intelligence and detailed analysis."
        image="/supplier-compass/supplier.webp"
        subList={[
          {
            title: "Extensive Supplier",
            desc: "Identify suppliers that fit your business needs.",
          },
          {
            title: "Capability & Capacity Assessment",
            desc: "Assess production, certifications, and technical expertise.",
          },
          {
            title: "Geographic & Market Reach Analysis",
            desc: "Explore global sourcing and mitigate regional risks.",
          },
          {
            title: "Compliance & Regulatory Screening",
            desc: "Ensure suppliers meet industry, ESG, and legal standards.",
          },
        ]}
      />
      <SupplierCommon
        h2Text="Supplier Risk Assessment"
        desc="Evaluate supplier risks across financial, operational, and regulatory dimensions to safeguard procurement strategies and ensure business continuity. This analysis helps in making informed, proactive sourcing decisions."
        image="/supplier-compass/supplier-risk.webp"
        subList={[
          {
            title: "Financial Health Evaluation",
            desc: "Assess financial stability and supplier reliability.",
          },
          {
            title: "Operational Resilience Assessment",
            desc: "Identify risks related to capacity and workforce.",
          },
          {
            title: "Geopolitical & Regulatory Exposure",
            desc: "Analyse political and regulatory risks.",
          },
          {
            title: "Sustainability & ESG Compliance Tracking",
            desc: "Monitor supplier adherence to ESG standards.",
          },
        ]}
      />
      <SupplierCommon
        h2Text="Supplier Benchmarking"
        desc="Compare suppliers across critical performance indicators to identify cost optimization opportunities and improve sourcing strategies. This analysis ensures you select suppliers that align with both cost and quality objectives."
        image="/supplier-compass/supplier-benchmark.webp"
        subList={[
          {
            title: "Cost Structure Benchmarking",
            desc: "Evaluate material, labour, and logistics costs.",
          },
          {
            title: "Quality & Service Performance Assessment",
            desc: "Measure delivery reliability and defect rates.",
          },
          {
            title: "Innovation & Technological Capabilities",
            desc: "Assess R&D and technology investments.",
          },
          {
            title: "Compliance & Regulatory Screening",
            desc: "Ensure adherence to industry and legal standards.",
          },
        ]}
      />
      <SupplierCommon
        h2Text="Supply Chain Disruptions "
        desc="Monitor and mitigate risks arising from global supply chain disruptions to enhance procurement resilience. Early detection of disruptions helps in maintaining smooth operations and avoiding costly delays."
        image="/supplier-compass/supplier-chain.webp"
        subList={[
          {
            title: "Geopolitical Risk Tracking",
            desc: "Monitor trade risks and sanctions.",
          },
          {
            title: "Regulatory & Compliance Monitoring",
            desc: "Stay updated on policy and regulatory changes.",
          },
          {
            title: "Logistics & Transportation Bottlenecks",
            desc: "Identify freight delays and raw material shortages.",
          },
          {
            title: "Real-time Disruption Alerts",
            desc: "Use AI to detect and warn of disruptions.",
          },
        ]}
      />
      <ScheduleaDemo
        h2Text="Connect With Us"
        ptext="Struggling to find the right suppliers or analyse procurement data? Let us show you how Supplier Compass helps you identify the best suppliers, evaluate performance, and make smarter, data-backed sourcing decisions. "
        className="max-w-7xl py-[25px] md:py-[50px]"
      />
      {/* <SupplierScouting /> */}
      {/* <SupplierRisk/> */}
      {/* <SupplierBanchmark/> */}
      {/* <SupplyChain/> */}
    </div>
  );
};

export default SupplierCompass;
