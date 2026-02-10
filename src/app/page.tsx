// Dynamic imports for lazy loading components below the fold
// This reduces the initial JavaScript bundle size and improves LCP
import dynamic from "next/dynamic";
import Toastify from "@/components/ui/common/toaster/v1/Toast";
import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
import HomePageBanner from "@/components/ui/sections/homepage/HomePageBanner";
import { fetchPostProducts } from "@/lib/common/api";

// Lazy load components that are below the fold (not immediately visible)
// These will be loaded only when needed, reducing initial page load time
const CommodityNewsletter = dynamic(
  () => import("@/components/ui/sections/homepage/CommodityNewsletter"),
  {
    loading: () => <div className="min-h-[200px]" />, // Placeholder to prevent layout shift
  }
);

const ContactSection = dynamic(
  () => import("@/components/ui/sections/homepage/Contact"),
  {
    loading: () => <div className="min-h-[400px]" />,
  }
);

const OurClients = dynamic(
  () => import("@/components/ui/sections/homepage/OurClients"),
  {
    loading: () => <div className="min-h-[300px]" />,
  }
);

const OurSolutions = dynamic(
  () => import("@/components/ui/sections/homepage/OurSolutions"),
  {
    loading: () => <div className="min-h-[400px]" />,
  }
);

const TestimonialCarousel = dynamic(
  () => import("@/components/ui/sections/homepage/TestimonialCarousel"),
  {
    loading: () => <div className="min-h-[300px]" />,
  }
);

const UpdateCenter = dynamic(
  () => import("@/components/ui/sections/homepage/UpdateCenter"),
  {
    loading: () => <div className="min-h-[400px]" />,
  }
);

const WorkWithUs = dynamic(
  () => import("@/components/ui/sections/homepage/WorkWithUs"),
  {
    loading: () => <div className="min-h-[300px]" />,
  }
);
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
  const pcrResponse = results[2].status === "fulfilled" ? results[2].value : null;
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

  return (
    <>
      <HomePageBanner />
      <CommodityDashboard
        commodityData={commodityData}
        reportData={reportData}
      />
      <OurSolutions />
      <UpdateCenter />
      <CommodityNewsletter />
      <OurClients />
      <TestimonialCarousel />
      {/* <div>other sections</div> */}
      <ContactSection />
      <WorkWithUs />
      <Toastify />
    </>
  );
}
