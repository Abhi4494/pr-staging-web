"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import ImageComp from "../../common/defaults/ImageComp";
import type { Swiper as SwiperType } from "swiper";
import Btn from "../../common/Btn";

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
    image: "/pcr-images/report-inc-1.webp",
  },
  {
    title: "Exhaustive Utilities Breakdown & Costing",
    description: "",
    bullets: [
      "Utility Consumption Unit Metrics",
      "Cost Distribution",
      "Operational Efficiency Insights",
    ],
    image: "/pcr-images/report-inc-2.webp",
  },
  {
    title: "Coherent Process Flow Visualisation",
    description: "",
    bullets: [
      "Utility-Integrated Process Flow Diagrams",
      "Stage-Wise Resource Mapping",
      "Operational Clarity and Bottleneck Identification",
    ],
    image: "/pcr-images/report-inc-3.webp",
  },
  {
    title: "Capital Investment Appraisal",
    description: "",
    bullets: [
      "Process Unit and Equipment Costing",
      "Infrastructure and Working Capital",
      "Plant Commissioning and Contingency Costs",
    ],
    image: "/pcr-images/report-inc-4.webp",
  },
  {
    title: "Comprehensive Construction Cost Analysis",
    description: "",
    bullets: [
      "Civil And Offshore Works",
      "Core And Auxiliary Equipment",
      "Site Development and Commissioning",
    ],
    image: "/pcr-images/report-inc-5.webp",
  },
  {
    title: "Operating Cost Assessment",
    description: "",
    bullets: [
      "Raw Material and Utility Consumption",
      "Labor Requirements and Wages",
      "Depreciation And Fixed Cost Appraisal",
    ],
    image: "/pcr-images/report-inc-6.webp",
  },
  {
    title: "Economic Viability Study",
    description: "",
    bullets: [
      "Income and Expenditure Projections",
      "Profit and Financial Ratio Analysis",
      "ROI and Payback Period Assessment",
    ],
    image: "/pcr-images/report-inc-7.webp",
  },
  {
    title: "Tailored Custom Analyses",
    description: "",
    bullets: [
      "Plant Capacity-Specific Modelling",
      "Regional Cost Adaptation",
      "Scenario-Based Financial Planning",
    ],
    image: "/pcr-images/report-inc-8.webp",
  },
];

const ReportCarousel = () => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isVisibleRef = useRef(false);

  const handleSlideChange = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  // Track whether the carousel section is in the viewport via IntersectionObserver
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Only handle arrow keys when the carousel section is visible on screen
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isVisibleRef.current || !swiperRef.current) return;

    if (e.key === "ArrowLeft") {
      swiperRef.current.slidePrev();
    } else if (e.key === "ArrowRight") {
      swiperRef.current.slideNext();
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <section ref={sectionRef} className="mb-0">
      <div className="bg-[url('/pcr-images/report-inc-bg.webp')] bg-cover w-full stn-pad-x py-[25px] md:py-[50px] relative text-white lg:pt-16">
        <div className="flex items-center justify-between gap-4 md:gap-6 xl:gap-8 mb-6 xl:mb-10">
          <h2 className="text-xl md:text-2xl stn-h2 font-normal text-white">
            Report Inclusions- Here&apos;s the way through our holistic reports
          </h2>
          {/* Arrows */}
          <div className="flex gap-3 justify-end">
            <Btn
              // ref={prevRef}
              disabled={isBeginning}
              pressScale={0.9}
              className="pcr-swiper-prev bg-purple-1 hover:bg-white text-white hover:text-purple-1 w-10 h-10 rounded-md flex items-center justify-center shadow-md disabled:opacity-50 disabled:pointer-events-none"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-5 h-5" />
            </Btn>

            <Btn
              // ref={nextRef}
              disabled={isEnd}
              pressScale={0.9}
              className="pcr-swiper-next bg-purple-1 hover:bg-white text-white hover:text-purple-1 w-10 h-10 rounded-md flex items-center justify-center shadow-md disabled:opacity-50 disabled:pointer-events-none"
              aria-label="Next slide"
            >
              <ArrowRight className="w-5 h-5" />
            </Btn>
          </div>
        </div>
        <div>
          <Swiper
            onInit={(swiper) => {
              swiperRef.current = swiper;
              handleSlideChange(swiper);
            }}
            onSlideChange={handleSlideChange}
            modules={[Navigation]}
            //   slidesPerView="auto"
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              400: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 4,
              },
              1280: {
                slidesPerView: 4,
              },
            }}
            spaceBetween={23}
            navigation={{
              nextEl: ".pcr-swiper-next",
              prevEl: ".pcr-swiper-prev",
            }}
            className="pcr-swiper md:pb-12 relative w-full "
          >
            {reportData.map((item, idx) => {
              // const isActive = idx === activeIndex;
              const showBullets =
                item.bullets && isArrayValidAndNotEmpty(item.bullets);
              return (
                <SwiperSlide key={idx}>
                  <div className="h-full flex flex-col gap-3 rounded-2xl bg-white/20">
                    <ImageComp src={item.image} alt={item.title} />
                    <div className="h-full text-white px-4 py-2 space-y-4">
                      <p className="font-semibold text-lg">{item.title}</p>
                      {!!item.description && <p>{item.description}</p>}
                      {showBullets && (
                        <ul className={`pl-4 space-y-1 list-disc text-gray-5`}>
                          {item.bullets.map((text, i) => (
                            <li key={i}>{text}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default ReportCarousel;

// <div className="hidden md:col-span-5 lg:col-span-3 relative">
//   <div className="bg-white md:absolute h-full md:w-[125%] xl:w-[112%] z-10 p-6 rounded-xl">
//     <div className="mb-4 flex justify-left">
//       <Image
//         src={activeReport.icon}
//         width={100}
//         height={100}
//         alt={activeReport.title}
//         className={`object-contain ${" w-24 h-24"}`}
//       />
//     </div>
//     <h3 className="text-lg font-semibold mb-4 text-purple-3">
//       {activeReport.title}
//     </h3>
//     {!!activeReport.description && (
//       <p className=" text-black-1 mb-4">{activeReport.description}</p>
//     )}
//     {/* Only show bullets on active */}
//     {activeReport.bullets && (
//       <ul className="  space-y-1 text-black-2">
//         {activeReport.bullets.map((text, i) => (
//           <li key={i}>{text}</li>
//         ))}
//       </ul>
//     )}
//   </div>
// </div>
