"use client";
import { API_Category } from "@/interfaces";
import IndusGint from "../IndusGint";
import Banner from "./Banner";
import MarketWeServe from "./MarketWeServe";
import Packaging from "./Packaging";
import ServiceWeOffer from "./ServiceweOffer";
import { createPropsContext } from "@/components/ui/common/new_context_providers/PropsContextProvider";

interface Props extends API_Category {
  slug?: string;
}

export const [IndustryDetailPropsProvider, useIndustryDetailProps] =
  createPropsContext<Props>();

function IndustryDetailContainer(props: Props) {
  return (
    <>
      <IndustryDetailPropsProvider {...props}>
        <Banner />
        <Packaging />
        <MarketWeServe />
        <ServiceWeOffer />
        <IndusGint headingText="Looking For Customization? Contact us" />
      </IndustryDetailPropsProvider>
    </>
  );
}

export default IndustryDetailContainer;
