'use client';
import PriceBanner from '@/components/ui/sections/price-trends/Banner';
import BestInMarket from '@/components/ui/sections/price-trends/BestInMarket';
import MarketReview from '@/components/ui/sections/price-trends/MarketReview';
import React from 'react'

const PriceTrends = () => {
  return (
    <div>
        <PriceBanner/>
        <MarketReview/>
        <BestInMarket/>
    </div>
  );
};

export default PriceTrends