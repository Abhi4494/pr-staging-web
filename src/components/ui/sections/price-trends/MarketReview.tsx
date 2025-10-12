"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { ArrowDown, ArrowUp } from "lucide-react";
import { API_COMMODITY_HOME_PAGE } from "@/types";

type Props = {
  commodityData: API_COMMODITY_HOME_PAGE;
};

const MarketReview = (props: Props) => {
  const {
    commodityData: { CommodityPriceDatabase: commodityPriceDatabase = [] },
  } = props;

  console.log(commodityPriceDatabase, "dc");

  const swiperArray = commodityPriceDatabase
    .map((data) => {
      const { ProductData } = data;
      return ProductData;
    })
    .flat()
    .map((product) => {
      const { ProductName, Incoterm, cal_value, Region, Unit, price_index } =
        product;

      const trendIcon =
        Number(cal_value) === 0 ? (
          ""
        ) : Number(cal_value) < 0 ? (
          <ArrowDown size={15} color="var(--trend-up)" />
        ) : (
          <ArrowUp size={12} color="var(--trend-down)" />
        );
      const color =
        Number(cal_value) === 0 ? "" : Number(cal_value) > 0 ? "red" : "green";
      return {
        name: ProductName,
        price: price_index[0]?.NewPrice,
        change: cal_value,
        unit: Unit,
        changeLabel: "% 6mo",
        trendIcon: trendIcon,
        color: color,
        region: Region,
        incoterm: Incoterm,
      };
    })
    .filter((product) => !!product.price);

  console.log(swiperArray, "vc");

  return (
    <section className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col">
      <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1  mb-6">
        Market Review
      </h2>

      {/* Swiper - middle */}
      <div className="w-full  relative">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            420: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
            1280: { slidesPerView: 4 },
          }}
          loop={true}
        >
          {swiperArray.map((item, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-gray-1 border-1 border-gray-4 flex items-center justify-between rounded-lg flex-wrap p-5  w-full h-full">
                <div className="w-full flex flex-col gap-2">
                  <p className="text-black-1 text-lg font-medium basis-full truncate">
                    {item.name}
                  </p>
                  <div className="flex justify-between gap-4">
                    <div className="text-[17px] font-medium text-black-1">
                      {item.price.toFixed(2)}
                    </div>
                    <div
                      className={`flex  items-center text-${
                        item.color === "red"
                          ? "trend-down"
                          : item.color === "green"
                          ? "trend-up"
                          : ""
                      } text-[17px] font-medium`}
                    >
                      <p>{item.change}</p>
                      {item.trendIcon}
                    </div>
                  </div>
                  <div className="flex justify-between items-center gap-4">
                    <div className="text-base text-black-3-1">{item.unit}</div>
                    <div className="text-base text-black-3-1">
                      {item.changeLabel}
                    </div>
                  </div>
                  <div className="flex justify-between items-center gap-4">
                    <div className="text-base text-black-3-1">
                      {item.region}
                    </div>
                    <div className="text-base text-black-3-1">
                      {item.incoterm}
                    </div>
                  </div>
                </div>

                <div className="mt-3 hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="127"
                    height="38"
                    viewBox="0 0 127 38"
                    fill="none"
                  >
                    <path
                      d="M1 35.5L15.5028 13.1571L26.5525 35.5L36.9116 18.9857H45.1989H51.4144L67.2983 13.1571L85.2541 8.3L99.0663 18.9857L126 1.5"
                      stroke="#32C08B"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default MarketReview;

// const cardData = [
//   {
//     name: "Aluminum",
//     price: "3.98",
//     change: "-5.6",
//     unit: "USD/Pound",
//     changeLabel: "% W-0-W",
//   },
//   {
//     name: "Aluminum",
//     price: "3.98",
//     change: "-5.6",
//     unit: "USD/Pound",
//     changeLabel: "% W-0-W",
//   },
//   {
//     name: "Aluminum",
//     price: "3.98",
//     change: "-5.6",
//     unit: "USD/Pound",
//     changeLabel: "% W-0-W",
//   },

//   {
//     name: "Aluminum",
//     price: "3.98",
//     change: "-5.6",
//     unit: "USD/Pound",
//     changeLabel: "% W-0-W",
//   },
// ];
