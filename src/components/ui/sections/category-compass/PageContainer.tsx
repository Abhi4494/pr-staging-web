import React from "react";
import Banner from "../../common/CustomBanner";
import CategoryList from "./CategoryList";
import { categoryCompassData } from "./PageData";
// import Introduction from "./IntroductionSection";
import IndustriesWeServe from "./IndustriesWeServedSection";
import ContactUsSec from "./ContactUsSec";

function CategoryCompassPageContainer() {

  const { bannerData, CategoryListData, 
    // IntroductionSectionData,
     IndustriesWeServeData } = categoryCompassData;

  return (
    <>
    <div className="bg-gray-1 space-y-[50px]">
      <Banner {...bannerData} />
      <CategoryList {...CategoryListData} />
      <IndustriesWeServe {...IndustriesWeServeData} />
      {/* <Introduction {...IntroductionSectionData}/> */}
      <ContactUsSec/>
    </div>
    </>
  );
}

export default CategoryCompassPageContainer;
