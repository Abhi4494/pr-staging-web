"use client";
// import { Autoplay, Navigation, Pagination } from "swiper/modules";
// import SwiperCarousel from "../../common/carousels/SwiperCarousel.v1";
import Banner from "../../common/CustomBanner";
// import Carousel from "./Carousel";
import CommodityList from "./CommodityList";
import MarketWeServe from "./MarketWeCoveredSection";
import { CommodityCompassData } from "./PageData";
// import { ChevronUp } from "lucide-react";
// import Icon from "@/components/svgs";
import CommodityNewsletter from "./CommodityNewsletter";

type CarouselItem = { id: number; type: string; imageUrl: string; altText: string; text: string };

interface Props {
  h1Text?: string;
  breadCrumb?: string;
  carouselData?: CarouselItem[];
}

function PageContainer({ h1Text, breadCrumb, carouselData }: Props) {
  const {
    bannerData,
    sliderSectionData: { sliderData },
    commodityListData,
    marketWeServeData,
  } = CommodityCompassData;

  const resolvedMarketData = {
    ...marketWeServeData,
    carouselData: carouselData || marketWeServeData.carouselData,
  };

  const newBannerData = {
    ...bannerData,
    h1text: h1Text || bannerData.h1text,
    breadcrumbsList: [
      { name: "home", href: "/", isCurrent: false },
      { name: "Service", href: "/service", isCurrent: false },
      { name: breadCrumb || "Commodity Compass", isCurrent: true },
    ],
  };

  if(false) console.log(sliderData);

  return (
    <>
      <Banner {...newBannerData} />
      {/* <div className="stn-pad-x hidden">
        <SwiperCarousel
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            425: { slidesPerView: 1.5 },
            768: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3.5 },
            1280: { slidesPerView: 4.5 },
          }}
          navigation={{
            nextEl: ".cswiper-button-next",
            prevEl: ".cswiper-button-prev",
          }}
          autoplay={{
            delay: 1000,
            disableOnInteraction: false,
          }}
          modules={[Navigation, Pagination, Autoplay]}
          showNavigation={false} // Optional: Set navigation button visibility
        >
          {sliderData.map((d, index) => {
            const { title, price, currency, unit, trend } = d;
            return (
              <div key={index}>
                <div className="p-3 flex gap-4 items-center justify-between border border-gray-4 rounded-lg transition-all bg-white">
                  <div>
                    <h3 className="text-lg font-medium text-black-1">
                      {title}
                    </h3>
                    <p className="text-sm text-black-2 truncate">{`${currency} ${price} / ${unit}`}</p>
                  </div>
                  <div className="flex items-center space-x-2 overflow-hidden">
                    {trend === "up" && <Icon name="trendUpSvg" />}
                    {trend === "down" && <Icon name="trendDownSvg" />}
                  </div>
                </div>
              </div>
            );
          })}
        </SwiperCarousel>
      </div> */}
      <CommodityNewsletter fileUrl="/pdfs/dummy.pdf" />
      <CommodityList {...commodityListData} />
      <MarketWeServe {...resolvedMarketData} />
    </>
  );
}

export default PageContainer;
