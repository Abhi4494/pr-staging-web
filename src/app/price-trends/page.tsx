import AuthenticReport from "@/components/ui/sections/price-trends/AuthenticReport";
import PriceBanner from "@/components/ui/sections/price-trends/Banner";
import BestInMarket from "@/components/ui/sections/price-trends/BestInMarket";
import MarketReview from "@/components/ui/sections/price-trends/MarketReview";
import ReportsCounter from "@/components/ui/sections/price-trends/ReportsCounter";
import OurMethod from "@/components/ui/sections/price-trends/OurMethod";
import React from "react";
// import ScheduleaDemo from "@/components/ui/sections/complexity-reduction/ScheduleaDemo";
import SubscriptionPlans from "@/components/ui/sections/price-trends/SubscriptionPlans";
import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
import ComplexityTestimonial from "@/components/ui/sections/complexity-reduction/ComplexityTestimonial";
import { API_COMMODITY_HOME_PAGE } from "@/types";
import { fetchCommodityDashboardApi } from "@/lib/homepage/api";
// import ScheduleaDemo from "@/components/ui/sections/price-trends/ScheduleaDemo";
import RequestADemo from "@/components/ui/sections/price-trends/RequestADemo";
import { pageSeoData } from "@/utils/api.helpers";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "price-trends",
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

const PriceTrends = async () => {
  const apiBody = { slug: "price-trends" };
  let h1Text = "Price Trends";
  let breadCrumb = "Reports";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  const resp = await fetchCommodityDashboardApi();
  if (resp && resp.statusCode === 200 && resp.data) {
    commodityData = resp.data;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "price-trends" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <div>
        <PriceBanner h1Text={h1Text} breadCrumb={breadCrumb} />
        <MarketReview commodityData={commodityData} />
        <BestInMarket />
        <ReportsCounter />
        <AuthenticReport />
        <OurMethod />
        {/* <ScheduleaDemo maxWidthClass="max-w-[1400px] xl:pt-[90px]" /> */}
        <RequestADemo />
        <SubscriptionPlans />
        <OurClientsPcr />
        <ComplexityTestimonial
          className="pt-12 mb-12"
          containerClassName="py-10"
        />
      </div>
    </>
  );
};

export default PriceTrends;
