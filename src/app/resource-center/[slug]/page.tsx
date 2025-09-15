// 'use client';
import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
import Banner from "@/components/ui/sections/price-trend-products/Banner";
import HistoricalNav from "@/components/ui/sections/price-trend-products/HistoricalNav";
import PriceCarousel from "@/components/ui/sections/price-trend-products/PriceCarousel";
import ProcurementBasement from "@/components/ui/sections/price-trend-products/ProcurementBasement";
import ProcurementDatabase from "@/components/ui/sections/price-trend-products/ProcurementDatabase";
import RelatedNews from "@/components/ui/sections/price-trend-products/RelatedNews";
import SubscriptionBanner from "@/components/ui/sections/price-trend-products/SubscriptionBanner";
import SubscriptionPlans from "@/components/ui/sections/price-trends/SubscriptionPlans";
import { fetchPostPriceTrendsProductDetail } from "@/lib/price-trends/api";

import React from "react";

const PriceTrendProducts = async () => {

  const response = await fetchPostPriceTrendsProductDetail();
  console.log(response.data, "price trends");
  
  return (
    <div>
      <Banner />
      <PriceCarousel />
      <ProcurementBasement />
      <SubscriptionBanner />
      <HistoricalNav />
      <SubscriptionPlans />
      <RelatedNews />
      <OurClientsPcr />
      <ProcurementDatabase />
    </div>
  );
};

export default PriceTrendProducts;
