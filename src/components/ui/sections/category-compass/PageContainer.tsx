"use client";
import React from "react";
import Banner from "../../common/CustomBanner";
import CategoryList from "./CategoryList";
import { categoryCompassData } from "./PageData";
// import Introduction from "./IntroductionSection";
import IndustriesWeServe from "./IndustriesWeServedSection";
import ContactUsSec from "./ContactUsSec";

interface Props {
  h1Text?: string;
  breadCrumb?: string;
}

function CategoryCompassPageContainer({ h1Text, breadCrumb }: Props) {
  const {
    bannerData,
    CategoryListData,
    // IntroductionSectionData,
    IndustriesWeServeData,
  } = categoryCompassData;

  const newBannerData = {
    ...bannerData,
    h1text: h1Text || bannerData.h1text,
    breadcrumbsList: [
      { name: "home", href: "/", isCurrent: false },
      { name: "Service", href: "/service", isCurrent: false },
      { name: breadCrumb || "Category Compass", isCurrent: true },
    ],
  };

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
