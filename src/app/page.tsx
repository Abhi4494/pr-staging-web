import CommodityDashboard from "@/components/ui/sections/homepage/CommodityDashboard";
import CommodityNewsletter from "@/components/ui/sections/homepage/CommodityNewsletter";
import ContactSection from "@/components/ui/sections/homepage/Contact";
import HomePageBanner from "@/components/ui/sections/homepage/HomePageBanner";
import OurClients from "@/components/ui/sections/homepage/OurClients";
import OurSolutions from "@/components/ui/sections/homepage/OurSolutions";
import TestimonialCarousel from "@/components/ui/sections/homepage/TestimonialCarousel";
import UpdateCenter from "@/components/ui/sections/homepage/UpdateCenter";
import WorkWithUs from "@/components/ui/sections/homepage/WorkWithUs";
import { fetchCommodityDashboardApi } from "@/lib/homepage/api";
import { API_COMMODITY_HOME_PAGE } from "@/types";

export default async function Home() {
  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  const resp = await fetchCommodityDashboardApi();
  if (resp && resp.statusCode === 200 && resp.data) {
    commodityData = resp.data;
  }

  // console.log(commodityData,"w")
  return (
    <>
      <HomePageBanner />
      <CommodityDashboard commodityData={commodityData} />
      <OurSolutions />
      <UpdateCenter />
      <OurClients />
      <TestimonialCarousel />
      {/* <div>other sections</div> */}
      <ContactSection />
      <CommodityNewsletter />
      <WorkWithUs />
    </>
  );
}
