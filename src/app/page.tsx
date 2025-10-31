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
import {
  API_COMMODITY_HOME_PAGE,
  API_MCR_Reports_List_TYPE,
  API_PCR_Reports_List_TYPE,
  API_Price_Trend_List_TYPE,
} from "@/types";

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

  const mcrReportsList: API_MCR_Reports_List_TYPE[] = [];
  const mcrReportsResponse = await fetchMCRReportsList(body, params);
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
      <OurClients />
      <TestimonialCarousel />
      {/* <div>other sections</div> */}
      <ContactSection />
      <CommodityNewsletter />
      <WorkWithUs />
      <Toastify />
    </>
  );
}
