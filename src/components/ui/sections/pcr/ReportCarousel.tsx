"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
// import type { Swiper as SwiperType } from "swiper";

const reportData = [
  {
    title: "Key Process & Technical Evaluation",
    description: "",
    bullets: [
      "Raw Material Consumption",
      "Product Yield",
      "Block Flow Diagrams",
      "Facility Specifications",
    ],
    icon: "/pcr-images/icon9.webp",
  },
  {
    title: "Exhaustive Utilities Breakdown & Costing",
    description: "",
    bullets: [
      "Utility Consumption Unit Metrics",
      "Cost Distribution",
      "Operational Efficiency Insights",
    ],
    icon: "/pcr-images/icon8.webp",
  },
  {
    title: "Coherent Process Flow Visualisation",
    description: "",
    bullets: [
      "Utility-Integrated Process Flow Diagrams",
      "Stage-Wise Resource Mapping",
      "Operational Clarity and Bottleneck Identification",
    ],
    icon: "/pcr-images/icon7.webp",
  },
  {
    title: "Capital Investment Appraisal",
    description: "",
    bullets: [
      "Process Unit and Equipment Costing",
      "Infrastructure and Working Capital",
      "Plant Commissioning and Contingency Costs",
    ],
    icon: "/pcr-images/icon6.webp",
  },
  {
    title: "Comprehensive Construction Cost Analysis",
    description: "",
    bullets: [
      "Civil And Offshore Works",
      "Core And Auxiliary Equipment",
      "Site Development and Commissioning",
    ],
    icon: "/pcr-images/icon5.webp",
  },
  {
    title: "Operating Cost Assessment",
    description: "",
    bullets: [
      "Raw Material and Utility Consumption",
      "Labor Requirements and Wages",
      "Depreciation And Fixed Cost Appraisal",
    ],
    icon: "/pcr-images/icon4.webp",
  },
  {
    title: "Economic Viability Study",
    description: "",
    bullets: [
      "Income and Expenditure Projections",
      "Profit and Financial Ratio Analysis",
      "ROI and Payback Period Assessment",
    ],
    icon: "/pcr-images/icon3.webp",
  },
  {
    title: "Tailored Custom Analyses",
    description: "",
    bullets: [
      "Plant Capacity-Specific Modelling",
      "Regional Cost Adaptation",
      "Scenario-Based Financial Planning",
    ],
    icon: "/pcr-images/icon1.webp",
  },
];

const ReportCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeReport, setActiveReport] = useState(reportData[0]);

  return (
    <section className="mb-0">
      <div className="bg-[#23005A] w-full px-4 md:pl-[36px] py-[25px] md:py-[50px] relative text-white lg:pt-16">
        <h2 className="text-xl md:text-2xl stn-h2 font-normal mb-6 text-white">
          Report Inclusions- Here&apos;s the way through our holistic reports
        </h2>
        <div className="grid grid-cols-12 gap-3">
          <div className="hidden md:block md:col-span-5 lg:col-span-3 relative">
            <div className="bg-white md:absolute h-full md:w-[125%] xl:w-[112%] z-10 p-6 rounded-xl">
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
              {!!activeReport.description && (
                <p className=" text-black-1 mb-4">{activeReport.description}</p>
              )}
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
                      {!!item.description && (
                        <p
                          className={`md:text-xs text-black-1 mb-2 leading-6 ${
                            isActive ? "text-base" : "text-xs"
                          }`}
                        >
                          {item.description}
                        </p>
                      )}

                      {/* Only show bullets on active */}
                      {true && (
                        <ul className={`pl-4 space-y-1 list-disc text-black-2 ${isActive ? "text-base" : "line-clamp-4 text-xs"}`}>
                          {item.bullets.map((text, i) => (
                            <li key={i}>
                              {text}
                            </li>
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
