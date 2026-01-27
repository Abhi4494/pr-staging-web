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

const PriceTrends = async () => {
  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  const resp = await fetchCommodityDashboardApi();
  if (resp && resp.statusCode === 200 && resp.data) {
    commodityData = resp.data;
  }
  return (
    <div>
      <PriceBanner />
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
  );
};

export default PriceTrends;
// deplu=ying comment
