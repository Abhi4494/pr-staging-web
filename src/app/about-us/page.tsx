import React from "react";
import AboutUsContainer from "@/components/ui/sections/about-us/AboutUsContainer";
import { fetchCounterValues } from "@/lib/common/api";
import { API_COUNTER_TYPE } from "@/types";

const AboutUs = async () => {
  const counterValues = {};
  const response = await fetchCounterValues();
  if (
    typeof response !== "string" &&
    response.statusCode === 200 &&
    response.data &&
    Object.values(response.data).length > 0
  ) {
    Object.assign(counterValues, response.data);
  }

  return (
    <div>
      <AboutUsContainer counterValues={counterValues as API_COUNTER_TYPE} />
    </div>
  );
};

export default AboutUs;

// import AboutUsSec from '@/components/ui/sections/about-us/AboutUsSec';
// import Banner from '@/components/ui/sections/about-us/Banner';
// import StickyLinks from '@/components/ui/sections/about-us/StickyLinks';
// import OurCommitment from '@/components/ui/sections/about-us/OurCommitment';
// import ServiceWeOffer from '@/components/ui/sections/about-us/ServiceWeOffer';
// import OurClients from '@/components/ui/sections/homepage/OurClients';
// import WorkWithUs from '@/components/ui/sections/homepage/WorkWithUs';
// import NeedSolutions from '@/components/ui/sections/about-us/NeedSolutions';
// import WhyChoose from '@/components/ui/sections/about-us/WhyChoose';
