import Toastify from "@/components/ui/common/toaster/v1/Toast";
import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
import CommodityNewsletter from "@/components/ui/sections/homepage/CommodityNewsletter";
import ContactSection from "@/components/ui/sections/homepage/Contact";
import HomePageBanner from "@/components/ui/sections/homepage/HomePageBanner";
import OurClients from "@/components/ui/sections/homepage/OurClients";
import OurSolutions from "@/components/ui/sections/homepage/OurSolutions";
import TestimonialCarousel from "@/components/ui/sections/homepage/TestimonialCarousel";
import UpdateCenter from "@/components/ui/sections/homepage/UpdateCenter";
import WorkWithUs from "@/components/ui/sections/homepage/WorkWithUs";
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
  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  const resp = await fetchCommodityDashboardApi();
  if (resp && resp.statusCode === 200 && resp.data) {
    commodityData = resp.data;
  }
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

  const mcrReportsList: API_MCR_Reports_List_TYPE[] = [];
  const mcrReportsResponse = await fetchMCRReportsList(mfgBody);
  if (
    mcrReportsResponse &&
    mcrReportsResponse.statusCode === 200 &&
    mcrReportsResponse.data &&
    mcrReportsResponse.data.length > 0
  ) {
    mcrReportsList.push(...mcrReportsResponse.data);
  }

  const pcrReportsList: API_PCR_Reports_List_TYPE[] = [];
  const pcrResponse = await fetchPostReportList(body, params);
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

  const priceTrendProductList: API_Price_Trend_List_TYPE[] = [];
  const priceTrendResponse = await fetchPostProducts(params, {
    ...body,
    product_type: "price-trend",
  });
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
