// components/ReportInclusions.tsx
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Section from "../../containers/Section";
import { H2, H3 } from "../../containers/Header";
import Icon from "@/components/svgs";
import type { Swiper as SwiperType } from "swiper";
import Btn from "../../common/Btn";

// data.ts
const reportInclusions = [
  {
    id: 1,
    title: "Market Overview",
    description:
      "Global market performance, segmentation, regional analysis, price trends, and competitive landscape.",
    popOverContent: [
      {
        id: 1,
        item: "Regional supply and demand dynamics",
      },
      {
        id: 2,
        item: "Competitive landscape and price trend analysis",
      },
      {
        id: 3,
        item: "Market segmentation and growth drivers   ",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 2,
    title: "Executive Summary",
    description:
      "Consolidated view of production costs, income and expenditure projections, and key profitability indicators.",
    popOverContent: [
      {
        id: 1,
        item: "Summarised Cost and Revenue Projections",
      },
      {
        id: 2,
        item: "Key Profitability and Performance Indicators",
      },
      {
        id: 3,
        item: "High-Level Financial Conclusions",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 3,
    title: "Detailed Process Flow",
    description:
      "Manufacturing steps, process descriptions, flow diagrams, and technology-specific considerations.",
    popOverContent: [
      {
        id: 1,
        item: "Step-By-Step Manufacturing Operations",
      },
      {
        id: 2,
        item: "Technology and Process Flow Diagrams",
      },
      {
        id: 3,
        item: "Critical Operational Parameters",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 4,
    title: "Raw Material & Utilities Assessment",
    description:
      "Raw material specifications, consumption norms, sourcing costs, and utility requirements with cost breakdowns.",
    popOverContent: [
      {
        id: 1,
        item: "Raw Material Specifications and Sourcing Analysis",
      },
      {
        id: 2,
        item: "Utility Requirement and Consumption Norms",
      },
      {
        id: 3,
        item: "Detailed Procurement Cost Breakdown",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 5,
    title: "Capital Investment Outline",
    description:
      "Land, machinery, civil works, auxiliary equipment, engineering charges, contingency allocation, and working capital needs.",
    popOverContent: [
      {
        id: 1,
        item: "Land, Civil Works, and Core Machinery Costs",
      },
      {
        id: 2,
        item: "Auxiliary Equipment and Engineering Charges",
      },
      {
        id: 3,
        item: "Contingency and Working Capital Allocation",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 6,
    title: "Variable & Fixed Cost Structure",
    description:
      "Raw material, utilities, labour, maintenance, overheads, depreciation, insurance, and financing cost analysis.",
    popOverContent: [
      {
        id: 1,
        item: "Raw Material, Utility, and Labour Cost Breakdown",
      },
      {
        id: 2,
        item: "Maintenance, Overheads, and Insurance Analysis",
      },
      {
        id: 3,
        item: "Depreciation and Financing Cost Appraisal",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 7,
    title: "Project Economics",
    description:
      "Comprehensive financial evaluation including revenue projections, operating expenditure, NPV, IRR, and payback period.",
    popOverContent: [
      {
        id: 1,
        item: "Revenue and Operating Expenditure Projections ",
      },
      {
        id: 2,
        item: "NPV, IRR, and Payback Period Analysis",
      },
      {
        id: 3,
        item: "Comprehensive Profitability Assessment",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 8,
    title: "Techno-Economic Parameters",
    description:
      "Core plant performance metrics, cost indicators, and capacity-based benchmarks.",
    popOverContent: [
      {
        id: 1,
        item: "Production Capacity and Yield Metrics",
      },
      {
        id: 2,
        item: "Cost Per Unit and Efficiency Indicators",
      },
      {
        id: 3,
        item: "Capacity-Based Benchmarking Data",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  // ... more cards
];
export default function ReportInclusionsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reportIsHover, setReportIsHover] = useState(false);

  const swiperRef = useRef<{ swiper: SwiperType } | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null!);
  const isVisibleRef = useRef(false);

  const totalSlides = reportInclusions.length;

  // Calculate slides per view based on current window width
  const getSlidesPerView = () => {
    if (typeof window === "undefined") return 4;
    const width = window.innerWidth;
    if (width >= 1280) return 4;
    if (width >= 768) return 2.5;
    if (width >= 425) return 1.5;
    return 1;
  };

  const handleNext = useCallback(() => {
    if (!swiperRef.current) return;
    const swiper = swiperRef.current.swiper;
    const slidesPerView = Math.floor(getSlidesPerView());
    const lastVisibleIndex = activeIndex + slidesPerView - 1;

    // If we're on the last page and there are remaining slides
    if (lastVisibleIndex >= totalSlides - 1) {
      // Navigate to next slide individually
      if (activeIndex < totalSlides - 1) {
        const nextIndex = activeIndex + 1;
        setActiveIndex(nextIndex);
        swiper.slideTo(nextIndex);
      }
    } else {
      // Normal navigation (move by page)
      swiper.slideNext();
    }
  }, [activeIndex, totalSlides]);

  const handlePrev = useCallback(() => {
    if (!swiperRef.current) return;
    const swiper = swiperRef.current.swiper;
    const slidesPerView = Math.floor(getSlidesPerView());
    const firstSlideOfLastPage = totalSlides - slidesPerView;

    // If we're on or after the first slide of the last page
    if (activeIndex >= firstSlideOfLastPage && activeIndex > 0) {
      // Navigate to previous slide individually
      const prevIndex = activeIndex - 1;
      setActiveIndex(prevIndex);
      swiper.slideTo(prevIndex);
    } else {
      // Normal navigation (move by page)
      swiper.slidePrev();
    }
  }, [activeIndex, totalSlides]);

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
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isVisibleRef.current) return;

      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    },
    [handlePrev, handleNext]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <Section containerRef={sectionRef} className="bg-white text-center py-[50px]">
      <H2 className="mb-6 font-regular">Report Inclusions</H2>

      <Swiper
        ref={swiperRef}
        modules={[Navigation, Pagination]}
        slideToClickedSlide={true}
        loop={false}
        // spaceBetween={20}
        slidesPerView={1.2}
        // slidesPerView={"auto"}
        // centeredSlides={true}
        onSlideChange={(swiper) => {
          console.log("Active Index:", swiper.activeIndex);
          setActiveIndex(swiper.activeIndex);
        }}
        // navigation={{
        //   nextEl: ".mcr-custom-swiper-next",
        //   prevEl: ".mcr-custom-swiper-prev",
        // }}
        navigation={false} // Disable default navigation
        pagination={{
          el: ".mcr-custom-pagination",
          clickable: true,
          renderBullet: (index, className) => {
            return `<span class="${className} custom-bullet"></span>`;
          },
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          425: { slidesPerView: 1.5 },
          768: { slidesPerView: 2.5 },
          1280: { slidesPerView: 4 },
        }}
        className=""
      >
        {reportInclusions.map((card, index) => {
          const isActive = activeIndex === index;
          return (
            <SwiperSlide
              key={card.id}
              className={`cursor-pointer ${isActive ? "h-auto!" : "scale-90"}`}
            >
              <div className="h-full">
                {isActive && (
                  <div className="absolute inset-0 z-0 m-6 bg-black/67 backdrop-blur-sm"></div>
                )}
                <div
                  className={`h-full relative rounded p-6 transition-all duration-300 ${
                    isActive
                      ? "md:px-8 md:py-10 bg-active-report-caro border-2 border-purple-lg scale-100 mx-[10px]"
                      : "md:p-10  bg-white scale-100"
                  }`}
                  onMouseOver={() => {
                    if (isActive) setReportIsHover(true);
                  }}
                  onMouseLeave={() => {
                    setReportIsHover(false);
                  }}
                >
                  <div className="relative">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={500}
                      height={500}
                      className="rounded-lg mb-5 object-cover w-full"
                    />
                    <H3
                      defaultClass={false}
                      className={`text-lg lg:text-2xl font-medium text-purple-1`}
                    >
                      {card.title}
                    </H3>
                    <p className="text-dark-purple-1 mt-2 leading-6">
                      {card.description}
                    </p>
                  </div>
                  <ul
                    className={`text-sm md:text-base absolute bg-popover text-white text-left flex flex-col justify-center gap-4 px-4 py-8 ${
                      reportIsHover && isActive
                        ? "inset-0 backdrop-blur-sm"
                        : "hidden"
                    } `}
                  >
                    {card.popOverContent.map(({ id, item }) => {
                      return (
                        <li
                          key={id}
                          className="flex capitalize items-baseline gap-2"
                        >
                          <Icon name="dot" />
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </SwiperSlide>
          );
        })}

        {/* Carousel Navigation */}
        <div className="w-full flex justify-center items-center gap-3 py-4 mt-4">
          <Btn
            onClick={handlePrev}
            disabled={activeIndex === 0}
            pressScale={0.9}
            className={` mcr-custom-swiper-prev rounded-[40px] bg-white border border-purple-1 hover:bg-purple-1 text-purple-1 hover:text-white p-2 disabled:bg-gray-400 disabled:opacity-55 disabled:pointer-events-none`}
          >
            <ArrowLeft
              className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
              strokeWidth={1.5}
            />
          </Btn>
          {/* <span className="text-gray-5">Our Digital Offerings</span> */}
          <div className="mcr-custom-pagination w-fit! flex justify-center items-center gap-2 mob-sm:hidden"></div>
          <Btn
            onClick={handleNext}
            disabled={activeIndex === totalSlides - 1}
            pressScale={0.9}
            className={`mcr-custom-swiper-next rounded-[40px] bg-white border border-purple-1 hover:bg-purple-1 text-purple-1 hover:text-white p-2 disabled:bg-gray-400 disabled:opacity-55 disabled:pointer-events-none`}
          >
            <ArrowRight
              className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
              strokeWidth={1.5}
            />
          </Btn>
        </div>
      </Swiper>
    </Section>
  );
}
