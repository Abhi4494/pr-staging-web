import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
import HomePageBanner from "@/components/ui/sections/homepage/HomePageBanner";
import OurSolutions from "@/components/ui/sections/homepage/OurSolutions";
import HomePageLazySections from "@/components/ui/sections/homepage/HomePageLazySections";
import { fetchPostProducts } from "@/lib/common/api";
import { fetchCommodityDashboardApi } from "@/lib/homepage/api";
import { fetchMCRReportsList } from "@/lib/mcr/api";
import { fetchPostReportList } from "@/lib/pcr/api";
import { fetchSeoData } from "@/lib/seo-data/api";
import {
  API_COMMODITY_HOME_PAGE,
  API_MCR_Reports_List_TYPE,
  API_PCR_Reports_List_TYPE,
  API_Price_Trend_List_TYPE,
} from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateOrganizationSchema } from "@/lib/seo-data/organizationSchema";

// Revalidate the homepage every 5 minutes (300 seconds) for better performance
export const revalidate = 300;

export async function generateMetadata() {
  const apiBody = {
    page_name: "Home Page",
  };

  const response = await fetchSeoData(apiBody);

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

export default async function Home() {
  const body = {
    category_id: "",
    search_text: "",
  };
  const params = {
    page: 1,
    limit: 5,
  };
  const mfgBody = {
    category_id: "",
    search_text: "",
    Url: "whey-manufacturing-plant-project-report,ammonia-manufacturing-plant-project-report,soda-ash-manufacturing-plant-project-report,laminaria-manufacturing-plant-project-report,cresol-manufacturing-plant-project-report",
  };

  // Fetch all data in parallel using Promise.allSettled for resilient error handling
  // This ensures that even if one API fails, others still complete successfully
  const results = await Promise.allSettled([
    fetchCommodityDashboardApi(),
    fetchMCRReportsList(mfgBody),
    fetchPostReportList(body, params),
    fetchPostProducts(params, {
      ...body,
      product_type: "price-trend",
    }),
  ]);

  // Process commodity data
  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  const resp = results[0].status === "fulfilled" ? results[0].value : null;
  if (resp && resp.statusCode === 200 && resp.data) {
    commodityData = resp.data;
  }

  // Process MCR reports
  const mcrReportsList: API_MCR_Reports_List_TYPE[] = [];
  const mcrReportsResponse =
    results[1].status === "fulfilled" ? results[1].value : null;
  if (
    mcrReportsResponse &&
    mcrReportsResponse.statusCode === 200 &&
    mcrReportsResponse.data &&
    mcrReportsResponse.data.length > 0
  ) {
    mcrReportsList.push(...mcrReportsResponse.data);
  }

  // Process PCR reports
  const pcrReportsList: API_PCR_Reports_List_TYPE[] = [];
  const pcrResponse =
    results[2].status === "fulfilled" ? results[2].value : null;
  if (
    pcrResponse &&
    typeof pcrResponse === "object" &&
    "data" in pcrResponse &&
    pcrResponse.data &&
    Array.isArray(pcrResponse.data) &&
    pcrResponse.data.length > 0
  ) {
    pcrReportsList.push(...pcrResponse.data);
  }

  // Process price trend products
  const priceTrendProductList: API_Price_Trend_List_TYPE[] = [];
  const priceTrendResponse =
    results[3].status === "fulfilled" ? results[3].value : null;
  if (
    priceTrendResponse &&
    priceTrendResponse.statusCode === 200 &&
    priceTrendResponse.data &&
    priceTrendResponse.data.length > 0
  ) {
    priceTrendProductList.push(...priceTrendResponse.data);
  }

  const reportData = {
    mcrReportsList: mcrReportsList.map((report) => ({
      ...report,
      name: report.ShortTitle,
    })),
    pcrReportsList: pcrReportsList.map((report) => ({
      ...report,
      name: report.ShortName,
    })),
    priceTrendProductList: priceTrendProductList.map((report) => ({
      ...report,
      name: report.Name,
    })),
  };

  const organizationSchema = generateOrganizationSchema();

  console.log("--- Git is Connected---");

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...organizationSchema }} />
      {/* Manual preload for the homepage banner (LCP candidate). Lives here
          rather than in (site)/layout.tsx so it ONLY fires on the homepage.
          HomePageBanner is a client component so Next.js can't auto-inject
          a preload from its <Image priority> at SSR — must be done by hand.
          Moved here 2026-05-04 to stop leaking onto every other public route
          (resource-center/[slug], reports, etc.). */}
      <link
        rel="preload"
        as="image"
        href="/_next/image?url=%2Fhomepage-banner.webp&w=828&q=75"
        imageSrcSet="/_next/image?url=%2Fhomepage-banner.webp&w=640&q=75 640w, /_next/image?url=%2Fhomepage-banner.webp&w=828&q=75 828w, /_next/image?url=%2Fhomepage-banner.webp&w=1200&q=75 1200w, /_next/image?url=%2Fhomepage-banner.webp&w=1920&q=75 1920w"
        imageSizes="100vw"
        fetchPriority="high"
      />
      {/* Above-the-fold - render immediately */}
      <HomePageBanner />
      <CommodityDashboard
        commodityData={commodityData}
        reportData={reportData}
      />
      <OurSolutions />

      {/* Below-the-fold - lazy load when near viewport */}
      <HomePageLazySections />
    </>
  );
}
