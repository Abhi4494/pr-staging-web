import ServiceweOffer from "@/components/ui/sections/industry-details/ServiceweOffer";
import Banner from "@/components/ui/sections/industry-details/Banner";
import Packaging from "@/components/ui/sections/industry-details/Packaging";
import React from "react";
import IndusGint from "@/components/ui/sections/industries/IndusGint";
import MarketWeServe from "@/components/ui/sections/industry-details/MarketWeServe";
import { notFound } from "next/navigation";

const IndustriesDetail = () => {
  return notFound();

  return (
    <div>
      <Banner />
      <Packaging />
      <MarketWeServe />
      <ServiceweOffer />
      <IndusGint headingText="Looking For Customization? Contact us" />
    </div>
  );
};
export default IndustriesDetail;
