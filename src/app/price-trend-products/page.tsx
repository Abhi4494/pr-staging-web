'use client';
import Banner from '@/components/ui/sections/price-trend-products/Banner';
import { HistoricalNav } from '@/components/ui/sections/price-trend-products/HistoricalNav';
import PriceCarousel from '@/components/ui/sections/price-trend-products/PriceCarousel';
import ProcurementBasement from '@/components/ui/sections/price-trend-products/ProcurementBasement';
import SubscriptionBanner from '@/components/ui/sections/price-trend-products/SubscriptionBanner';

import React from 'react'


const PriceTrendProducts = () => {
  return (
    <div>
      <Banner />
      <PriceCarousel />
      <ProcurementBasement />
      <SubscriptionBanner />
      <HistoricalNav />
    </div>
  );
};


export default PriceTrendProducts;