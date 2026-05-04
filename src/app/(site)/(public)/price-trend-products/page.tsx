'use client';
// import OurClientsPcr from '@/components/ui/sections/pcr/OurClientsPcr';
// import Banner from '@/components/ui/sections/price-trend-products/Banner';
// import  HistoricalNav  from '@/components/ui/sections/price-trend-products/HistoricalNav';
// import PriceCarousel from '@/components/ui/sections/price-trend-products/PriceCarousel';
// import ProcurementBasement from '@/components/ui/sections/price-trend-products/ProcurementBasement';
// import ProcurementDatabase from '@/components/ui/sections/price-trend-products/ProcurementDatabase';
// import RelatedNews from '@/components/ui/sections/price-trend-products/RelatedNews';
// import SubscriptionBanner from '@/components/ui/sections/price-trend-products/SubscriptionBanner';
// import SubscriptionPlans from '@/components/ui/sections/price-trends/SubscriptionPlans';
import PriceTrendDetailContainer from '@/components/ui/sections/price-trend-products/PriceTrendDetailPageContainer';

import React from 'react'




const PriceTrendProducts = () => {

    const pageData = {
    id : 0,
    industryId:0,
    productName: "name",
    url:"",
    heading:"",
    analyticsDescription:"",
    otherDescription:"",
    category:null,
    priceTrendProductDetail:null,
    historicalPriceTrend:null,
    pcrReportList:null,
    mcrreportList:null,
    articleList:null,
    seoData:null,
  };

  return (
    <div>
      {/* <Banner />
      <PriceCarousel />
      <ProcurementBasement />
      <SubscriptionBanner />
      <HistoricalNav />
      <SubscriptionPlans />
      <RelatedNews />
      <OurClientsPcr/>
      <ProcurementDatabase /> */}
      <PriceTrendDetailContainer {...pageData} />
    </div>
  );
};


export default PriceTrendProducts;