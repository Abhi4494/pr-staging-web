"use client";
import React from "react";
import Banner from "../../common/CustomBanner";
import CategoryList from "./CategoryList";
import { categoryCompassData } from "./PageData";
// import Introduction from "./IntroductionSection";
import IndustriesWeServe from "./IndustriesWeServedSection";
import ContactUsSec from "./ContactUsSec";
import { usePageH1Text } from "@/hooks/usePageH1Text";

function CategoryCompassPageContainer() {
  const {
    bannerData,
    CategoryListData,
    // IntroductionSectionData,
    IndustriesWeServeData,
  } = categoryCompassData;

  const apiBody = {
    slug: "category-compass",
  };

  const defaultH1Text = bannerData.h1text;

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  const newBannerData = { ...bannerData, h1text: h1Text || bannerData.h1text };

  return (
    <>
      <div className="bg-gray-1 space-y-[50px]">
        <Banner {...newBannerData} />
        <CategoryList {...CategoryListData} />
        <IndustriesWeServe {...IndustriesWeServeData} />
        {/* <Introduction {...IntroductionSectionData}/> */}
        <ContactUsSec />
      </div>
    </>
  );
}

export default CategoryCompassPageContainer;
