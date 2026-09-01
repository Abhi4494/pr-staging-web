"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { API_COMMODITY_HOME_PAGE } from "@/types";
import LineGraph from "../../graphs/MyLine";
import useAuth from "@/hooks/useAuth";
import Btn from "../../common/Btn";

type Props = {
  commodityData: API_COMMODITY_HOME_PAGE;
};

const MarketReview = (props: Props) => {
  const {
    commodityData: { CommodityPriceDatabase: commodityPriceDatabase = [] },
  } = props;

  const swiperArray = commodityPriceDatabase
    .map((data) => {
      const { ProductData } = data;
      return ProductData;
    })
    .flat()
    .map((product) => {
      const {
        ProductName,
        ProductUrl,
        Incoterm,
        cal_value,
        Region,
        Unit,
        price_index,
        cal_value_type,
      } = product;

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
        url: ProductUrl,
        price: price_index[0]?.NewPrice,
        date: price_index[0]?.month_year,
        change: cal_value,
        unit: Unit,
        changeLabel: cal_value_type,
        trendIcon: trendIcon,
        color: color,
        region: Region,
        incoterm: Incoterm,
        lineData: {
          id: ProductName,
          color:
            color === "red"
              ? "var(--trend-down)"
              : color === "green"
                ? "var(--trend-up)"
                : "",
          data: price_index
            .slice()
            .reverse()
            .map((line) => {
              return {
                x: line.Date,
                y: line.NewPrice,
              };
            }),
        },
      };
    })
    .filter((product) => !!product.price);

  const isUserLoggedIn = useAuth();

  return (
    <section className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col">
      <div className="flex justify-between items-center mb-6 mob-md:items-end mob-sm:flex-col">
        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1">
          Market Review
        </h2>
        <div className="flex gap-2">
          <Btn
            aria-label="Previous market review"
            // disabled={isBeginning}
            pressScale={0.9}
            className="swiper-button-prev-custom-marketreview rounded-lg bg-purple-1 hover:bg-purple-700 text-white p-2 disabled-class"
          >
            <ArrowLeft
              className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
              strokeWidth={1.5}
            />
          </Btn>
          <Btn
            aria-label="Next market review"
            // disabled={isEnd}
            pressScale={0.9}
            className="swiper-button-next-custom-marketreview rounded-lg bg-purple-1 hover:bg-purple-700 text-white p-2 disabled-class"
          >
            <ArrowRight
              className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
              strokeWidth={1.5}
            />
          </Btn>
        </div>
      </div>

      {/* Swiper - middle */}
      <div className="w-full  relative">
        <Swiper
          modules={[Autoplay, Navigation]}
          autoplay={{
            delay: 2000,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".swiper-button-next-custom-marketreview",
            prevEl: ".swiper-button-prev-custom-marketreview",
          }}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            420: { slidesPerView: 1 },
            640: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2 },
            1280: { slidesPerView: 2.5 },
            1536: { slidesPerView: 3.5 },
          }}
          loop={true}
        >
          {swiperArray.map((item, idx) => (
            <SwiperSlide key={idx} className="h-auto! md:max-h-[190px] md:max-w-[540px]">
              <Btn
                href={
                  isUserLoggedIn
                    ? `/price-trend-dashboard/${item.name.toLowerCase()}`
                    : `/resource-center/${item.url}`
                }
                pressScale={0.98}
                className="group"
              >
                <div className="bg-gray-1 border-1 border-gray-4 flex flex-col gap-5 items-start justify-between rounded-lg p-5 w-full h-full">
                  <p className="font-medium basis-full sm:max-xl:truncate">
                    <span className="text-dark-purple-2 text-lg group-hover:underline">
                      {item.name}
                    </span>{" "}
                    <span className="text-black-2 text-sm">{`(${item.incoterm}, ${item.region}, ${item.unit})`}</span>
                  </p>
                  <div className="flex gap-2 justify-between w-full">
                    <div className="flex flex-col gap-2 basis-[40%]">
                      <div className="flex justify-between gap-4">
                        <div className="text-lg font-medium text-black-1">
                          {item.price.toFixed(2)}
                        </div>
                        <div
                          className={`flex  items-center text-${
                            item.color === "red"
                              ? "trend-down"
                              : item.color === "green"
                                ? "trend-up"
                                : ""
                          } text-lg font-medium`}
                        >
                          <p>{item.change}%</p>
                          {item.trendIcon}
                        </div>
                      </div>
                      <div className="flex justify-between items-center gap-4 sm:truncate">
                        <div className="text-base text-black-2">
                          {item.date}
                        </div>
                        <div className="text-base text-black-2">
                          {item.changeLabel}
                        </div>
                      </div>
                    </div>
                    <div className="basis-[50%]">
                      {item.color !== "" ? (
                        <LineGraph
                          data={[item.lineData]}
                          colors={{ datum: "color" }}
                          pointSize={0}
                          enableGridX={false}
                          enableGridY={false}
                          axisBottom={null}
                          axisLeft={null}
                        />
                      ) : (
                        <div className="w-full border border-black-1 mt-3"></div>
                      )}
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
              </Btn>{" "}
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
