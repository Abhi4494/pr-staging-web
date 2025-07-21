'use client';

import AuthenticReport from '@/components/ui/sections/price-trends/AuthenticReport';
import PriceBanner from '@/components/ui/sections/price-trends/Banner';
import BestInMarket from '@/components/ui/sections/price-trends/BestInMarket';
import MarketReview from '@/components/ui/sections/price-trends/MarketReview';
import ReportsCounter from '@/components/ui/sections/price-trends/ReportsCounter';
import OurMethod from '@/components/ui/sections/price-trends/OurMethod';
import React from 'react'
import ScheduleaDemo from '@/components/ui/sections/complexity-reduction/ScheduleaDemo';
import SubscriptionPlans from '@/components/ui/sections/price-trends/SubscriptionPlans';
import OurClientsPcr from '@/components/ui/sections/pcr/OurClientsPcr';
import ComplexityTestimonial from '@/components/ui/sections/complexity-reduction/ComplexityTestimonial';

const PriceTrends = () => {
  return (
    <div>
      <PriceBanner />
      <MarketReview />
      <BestInMarket />
      <ReportsCounter />
      <AuthenticReport />
      <OurMethod />
      <ScheduleaDemo maxWidthClass="max-w-[1400px] xl:pt-[90px]" />
      <SubscriptionPlans />
      <OurClientsPcr />
      <ComplexityTestimonial className="py-12" />
    </div>
  );
};

export default PriceTrends;
// deplu=ying comment