"use client";
import SwiperCarousel from "../../common/carousels/SwiperCarousel.v1";
import Banner from "../../common/CustomBanner";
// import Carousel from "./Carousel";
import CommodityList from "./CommodityList";
import MarketWeServe from "./MarketWeCoveredSection";
import { CommodityCompassData } from "./PageData";

function PageContainer() {
  const { bannerData, commodityListData, marketWeServeData } =
    CommodityCompassData;
  const slides = ["Slide 1", "Slide 2", "Slide 3", "Slide 4"];

  return (
    <>
      <Banner {...bannerData} />
      <SwiperCarousel
        slides={slides}
        autoplayDelay={3000} // Optional: Set autoplay delay to 3 seconds
        showPagination={true} // Optional: Set pagination visibility
        showNavigation={true} // Optional: Set navigation button visibility
      />
      {/* <Carousel/> */}
      <CommodityList {...commodityListData} />
      <MarketWeServe {...marketWeServeData} />
    </>
  );
}

export default PageContainer;
