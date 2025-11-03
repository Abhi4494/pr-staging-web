import ServiceweOffer from '@/components/ui/sections/industry-details/ServiceweOffer';
import Banner from '@/components/ui/sections/industry-details/Banner';
import Packaging from '@/components/ui/sections/industry-details/Packaging';
import React from 'react'
import IndusGint from '@/components/ui/sections/industries/IndusGint';

const IndustriesDetail = () => {
  return (
    <div>
        <Banner/>
        <Packaging/>
        <ServiceweOffer/>
         <IndusGint headingText="Looking For Customization? Contact us" />
    </div>
  );
};
export default IndustriesDetail;