import React from "react";
import Banner from "../../common/CustomBanner";
import CategoryList from "./CategoryList";
import { categoryCompassData } from "./PageData";

function CategoryCompassPageContainer() {

  const { bannerData, CategoryListData } = categoryCompassData;

  return (
    <>
      <Banner {...bannerData} />
      <CategoryList {...CategoryListData} />
    </>
  );
}

export default CategoryCompassPageContainer;
