"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const swiperSlides = [
  { title: "Live, Verified Prices" },
  { title: "Actionable Market Intelligence" },
  { title: "Custom-Built for Procurement" },
];

const backDrop =
  "before:absolute before:z-0 before:inset-0 before:backdrop-brightness-50 before:rounded-xl";

const BestInMarket = () => {
  return (
    <section className="w-full best-in-market stn-pad-x px-4 py-[35px] md:py-[70px] ">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* LEFT COLUMN (Main Slider) */}
        <div className="lg:col-span-2 rounded-xl overflow-hidden bg-[url('/price-trends/best-market.webp')] relative  bg-cover bg-center bg-no-repeat">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            pagination={{
              el: ".custom-pagination-new",
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} w-2.5 h-2.5 rounded-full transition-colors duration-300"></span>`;
              },
            }}
            navigation={false}
          >
            {swiperSlides.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div className="w-full flex items-center justify-start p-6 md:p-6">
                  <h2 className="text-white stn-h2 font-semibold leading-tight">
                    {item.title}
                  </h2>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="w-[40%] sm:w-[50%] md:w-[16%] lg:w-[25%] xl:w-[14%] 2xl:w-[15%] p-6">
            <div className="custom-pagination-new flex items-center justify-center space-x-2 bg-new-bor rounded-full px-2 py-2" />
          </div>
        </div>

        {/* RIGHT CARD 1 */}
        <div className="price-trends-gradient-best-in-market rounded-xl p-6 text-white flex flex-col justify-center ">
          <p className="text-2xl font-medium mb-2">Sharp, Strategic Insights</p>
          <p className="">
            Know what&apos;s driving prices and where markets are headed
          </p>
        </div>

        {/* BOTTOM BLOCK GRID */}
        <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Card 1 - Latest Tech */}
          <div
            className={`relative rounded-xl min-h-80  bg-[url('/price-trends/latest.webp')] bg-cover bg-bottom-right  text-white p-6 ${backDrop}`}
          >
            <p className="text-2xl font-medium mb-2 relative z-1">
              Procurement-Ready Tools
            </p>
            <p className="text-lg mb-4 relative z-1 xl:w-1/2 min-md:max-lg:w-1/3 max-sm:min-[375px]:w-1/2">
              Built for sourcing teams — with customization, multi-currency
              views, and expert support.
            </p>
          </div>

          {/* Card 2 - Chart/Graph */}
          <div className="bg-white rounded-xl">
            <div className="min-h-80 bg-[url('/price-trends/dashbaord.webp')] relative  bg-contain bg-no-repeat bg-center"></div>
          </div>

          {/* Card 3 - Stats */}
          <div
            className={`relative min-h-80 bg-[url('/price-trends/accurate.webp')]  bg-cover bg-bottom-right rounded-xl text-white p-6 ${backDrop}`}
          >
            <p className="text-2xl font-medium mb-2 relative z-1">
              Verified Stats
            </p>
            <p className="text-lg mb-4 relative z-1 xl:w-1/2 min-md:max-lg:w-1/3 max-sm:min-[375px]:w-3/4">
              Sourced directly from manufacturers, traders, and on-ground market
              participants, then validated by analysts for accuracy and
              consistency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestInMarket;
