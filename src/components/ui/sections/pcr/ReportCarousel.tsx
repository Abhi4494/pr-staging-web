"use client";

import React, { use, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import type { Swiper as SwiperType } from "swiper";

const reportData = [
  {
    title: "Key Process Information",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as:",
    bullets: [
      "Consumption of Raw Material",
      "Product Creation",
      "Block Flow Diagram",
      "Description of the Manufacturing Facility",
    ],
    icon: "/pcr-images/icon9.webp",
  },
  {
    title: "Utilities Consumption",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as:",
    bullets: [
      "Consumption of Raw Material",
      "Product Creation",
      "Block Flow Diagram",
      "Description of the Manufacturing Facility",
    ],
    icon: "/pcr-images/icon8.webp",
  },
  {
    title: "Process Flow Diagram",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as:",
    bullets: [
      "Consumption of Raw Material",
      "Product Creation",
      "Block Flow Diagram",
      "Description of the Manufacturing Facility",
    ],
    icon: "/pcr-images/icon7.webp",
  },
  {
    title: "Capital Cost Analysis",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as:",
    bullets: [
      "Consumption of Raw Material",
      "Product Creation",
      "Block Flow Diagram",
      "Description of the Manufacturing Facility",
    ],
    icon: "/pcr-images/icon6.webp",
  },
  {
    title: "Implementation Schedule",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as:",
    bullets: [
      "Consumption of Raw Material",
      "Product Creation",
      "Block Flow Diagram",
      "Description of the Manufacturing Facility",
    ],
    icon: "/pcr-images/icon5.webp",
  },
  {
    title: "Construction Cost Details",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as:",
    bullets: [
      "Consumption of Raw Material",
      "Product Creation",
      "Block Flow Diagram",
      "Description of the Manufacturing Facility",
    ],
    icon: "/pcr-images/icon4.webp",
  },
  {
    title: "Operating Cost Analysis",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as:",
    bullets: [
      "Consumption of Raw Material",
      "Product Creation",
      "Block Flow Diagram",
      "Description of the Manufacturing Facility",
    ],
    icon: "/pcr-images/icon3.webp",
  },
];

const ReportCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeReport, setActiveReport] = useState(reportData[0]);

  return (
    <section className="mb-0">
      <div className="bg-[#23005A] w-full px-4 md:pl-[36px] py-[25px] md:py-[50px] relative text-white lg:pt-16">
        <h2 className="text-xl md:text-2xl stn-h2 font-normal mb-6 text-white">
          Report Inclusions
        </h2>
        <div className="grid grid-cols-12 gap-3">
          <div className="hidden md:block md:col-span-5 lg:col-span-3 relative">
            <div className="bg-white md:absolute h-fit md:w-[125%] xl:w-[112%] z-10 p-6 rounded-xl">
              <div className="mb-4 flex justify-left">
                <Image
                  src={activeReport.icon}
                  width={100}
                  height={100}
                  alt={activeReport.title}
                  className={`object-contain ${" w-24 h-24"}`}
                />
              </div>
              <h3 className="text-lg font-semibold mb-4 text-purple-3">
                {activeReport.title}
              </h3>
              <p className=" text-black-1 mb-4">{activeReport.description}</p>
              {/* Only show bullets on active */}
              {activeReport.bullets && (
                <ul className="  space-y-1 text-black-2">
                  {activeReport.bullets.map((text, i) => (
                    <li key={i}>{text}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="col-span-12 md:col-span-7 lg:col-span-9 overflow-hidden">
            <Swiper
              modules={[Navigation]}
              //   slidesPerView="auto"
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                400: {
                  slidesPerView: 1.6,
                },
                640: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 4,
                },
                1280: {
                  slidesPerView: 5.9,
                },
              }}
              loop={true}
              spaceBetween={10}
              centeredSlides={false}
              grabCursor
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
                setActiveReport(reportData[swiper.realIndex]);
              }}
              navigation={{
                nextEl: ".pcr-swiper-next",
                prevEl: ".pcr-swiper-prev",
              }}
              className="pcr-swiper md:pb-12 relative right-0 w-full md:right-38 lg:right-40 md:w-[160%] lg:w-[120%]"
            >
              {reportData.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <SwiperSlide key={idx} className={`!h-auto`}>
                    <div
                      className={`md:min-h-[300px] rounded-xl px-4 py-6  ${
                        isActive
                          ? "md:opacity-0 h-[422px] md:h-auto bg-white"
                          : "relative bg-white/60 "
                      }`}
                    >
                      <div className="mb-4 flex justify-left">
                        <Image
                          src={item.icon}
                          width={100}
                          height={100}
                          alt={item.title}
                          className={`object-contain w-18 h-18`}
                        />
                      </div>
                      <h3
                        className={`md:text-sm font-semibold mb-2 text-purple-3 ${
                          isActive ? "text-lg" : "text-base"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`md:text-xs text-black-1 mb-2 leading-6 ${
                          isActive ? "text-base" : "text-xs"
                        }`}
                      >
                        {item.description}
                      </p>

                      {/* Only show bullets on active */}
                      {isActive && (
                        <ul className="md:hidden pl-4 text-sm space-y-1 list-disc text-black-2">
                          {item.bullets.map((text, i) => (
                            <li key={i}>{text}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>

        {/* Arrows */}
        <div className="flex gap-3 justify-end mt-6">
          <button
            // ref={prevRef}
            className="pcr-swiper-prev bg-white text-purple-1 w-10 h-10 rounded-md flex items-center justify-center shadow-md hover:bg-gray-200"
            aria-label="Previous slide"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            // ref={nextRef}
            className="pcr-swiper-next bg-white text-purple-1 w-10 h-10 rounded-md flex items-center justify-center shadow-md hover:bg-gray-200"
            aria-label="Next slide"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReportCarousel;
