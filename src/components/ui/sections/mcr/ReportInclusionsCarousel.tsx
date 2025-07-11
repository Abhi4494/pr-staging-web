// components/ReportInclusions.tsx
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Section from "../../containers/Section";
import { H2, H3 } from "../../containers/Header";
import Icon from "@/components/svgs";

// data.ts
const reportInclusions = [
  {
    id: 1,
    title: "Detail Process Flow 1",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as...",
    popOverContent: [
      {
        id: 1,
        item: "Consumption of Raw Material",
      },
      {
        id: 2,
        item: "Product Creation",
      },
      {
        id: 3,
        item: "Block Flow Diagram",
      },
      {
        id: 4,
        item: "Block Flow Diagram",
      },
      {
        id: 5,
        item: "Block Flow Diagram",
      },
      {
        id: 6,
        item: "Block Flow Diagram",
      },
      {
        id: 7,
        item: "Description of the Manufacturing Facility",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 2,
    title: "Detail Process Flow 2",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as...",
    popOverContent: [
      {
        id: 1,
        item: "Consumption of Raw Material",
      },
      {
        id: 2,
        item: "Product Creation",
      },
      {
        id: 3,
        item: "Block Flow Diagram",
      },
      {
        id: 4,
        item: "Block Flow Diagram",
      },
      {
        id: 5,
        item: "Block Flow Diagram",
      },
      {
        id: 6,
        item: "Block Flow Diagram",
      },
      {
        id: 7,
        item: "Description of the Manufacturing Facility",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 3,
    title: "Detail Process Flow 3",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as...",
    popOverContent: [
      {
        id: 1,
        item: "Consumption of Raw Material",
      },
      {
        id: 2,
        item: "Product Creation",
      },
      {
        id: 3,
        item: "Block Flow Diagram",
      },
      {
        id: 4,
        item: "Block Flow Diagram",
      },
      {
        id: 5,
        item: "Block Flow Diagram",
      },
      {
        id: 6,
        item: "Block Flow Diagram",
      },
      {
        id: 7,
        item: "Description of the Manufacturing Facility",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 4,
    title: "Detail Process Flow 4",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as...",
    popOverContent: [
      {
        id: 1,
        item: "Consumption of Raw Material",
      },
      {
        id: 2,
        item: "Product Creation",
      },
      {
        id: 3,
        item: "Block Flow Diagram",
      },
      {
        id: 4,
        item: "Block Flow Diagram",
      },
      {
        id: 5,
        item: "Block Flow Diagram",
      },
      {
        id: 6,
        item: "Block Flow Diagram",
      },
      {
        id: 7,
        item: "Description of the Manufacturing Facility",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 5,
    title: "Detail Process Flow 5",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as...",
    popOverContent: [
      {
        id: 1,
        item: "Consumption of Raw Material",
      },
      {
        id: 2,
        item: "Product Creation",
      },
      {
        id: 3,
        item: "Block Flow Diagram",
      },
      {
        id: 4,
        item: "Block Flow Diagram",
      },
      {
        id: 5,
        item: "Block Flow Diagram",
      },
      {
        id: 6,
        item: "Block Flow Diagram",
      },
      {
        id: 7,
        item: "Description of the Manufacturing Facility",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  {
    id: 6,
    title: "Detail Process Flow 6",
    description:
      "Evaluation of significant technical parameters along with process descriptions such as...",
    popOverContent: [
      {
        id: 1,
        item: "Consumption of Raw Material",
      },
      {
        id: 2,
        item: "Product Creation",
      },
      {
        id: 3,
        item: "Block Flow Diagram",
      },
      {
        id: 4,
        item: "Block Flow Diagram",
      },
      {
        id: 5,
        item: "Block Flow Diagram",
      },
      {
        id: 6,
        item: "Block Flow Diagram",
      },
      {
        id: 7,
        item: "Description of the Manufacturing Facility",
      },
    ],
    image: "/mcr-images/feature.webp",
  },
  // ... more cards
];

export default function ReportInclusionsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reportIsHover, setReportIsHover] = useState(false);

  return (
    <Section className="bg-white text-center py-[50px]">
      <H2 className="mb-6 font-regular">Report Inclusions</H2>

      <Swiper
        modules={[Navigation, Pagination]}
        loop={true}
        // spaceBetween={20}
        slidesPerView={1.2}
        // slidesPerView={"auto"}
        centeredSlides={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        navigation={{
          nextEl: ".mcr-custom-swiper-next",
          prevEl: ".mcr-custom-swiper-prev",
        }}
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
          1280: { slidesPerView: 3.5 },
        }}
        className=""
      >
        {reportInclusions.map((card, index) => {
          const isActive = activeIndex === index;
          return (
            <SwiperSlide key={card.id} className="">
              <div>
                <div className="absolute inset-0 z-0 m-6 bg-black/67 backdrop-blur-sm"></div>
                <div
                  className={`relative rounded p-6 transition-all duration-300 ${
                    isActive
                      ? "md:px-8 md:py-10 bg-active-report-caro border-2 border-purple-lg scale-100 mx-[10px]"
                      : "md:p-12 bg-white scale-95"
                  }`}
                  onMouseOver={() => {
                    if (isActive) setReportIsHover(true);
                  }}
                  onMouseLeave={() => {
                    setReportIsHover(false);
                  }}
                >
                  <div className="relative ">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={300}
                      height={200}
                      className="rounded-lg mb-5 object-cover w-full "
                    />
                    <H3
                      defaultClass={false}
                      className="text-lg lg:text-2xl font-medium text-purple-1"
                    >
                      {card.title}
                    </H3>
                    <p className="text-dark-purple-1 mt-2 leading-6">
                      {card.description}
                    </p>
                  </div>
                  <ul
                    className={`text-sm md:text-base absolute bg-popover text-white text-left flex flex-col justify-between gap-4 px-4 py-8 ${
                      reportIsHover && isActive
                        ? "inset-0 backdrop-blur-sm"
                        : "hidden"
                    } `}
                  >
                    {card.popOverContent.map(({ id, item }) => {
                      return (
                        <li key={id} className="flex items-center gap-2">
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
          <button
            className={`mcr-custom-swiper-prev rounded-[40px] bg-white border border-purple-1 hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer`}
          >
            <ArrowLeft
              className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
              strokeWidth={1.5}
            />
          </button>
          {/* <span className="text-gray-5">Our Digital Offerings</span> */}
          <div className="mcr-custom-pagination w-fit! flex justify-center items-center gap-2 mob-sm:hidden"></div>
          <button
            className={`mcr-custom-swiper-next rounded-[40px] bg-white border border-purple-1 hover:bg-purple-1 text-purple-1 hover:text-white p-2 cursor-pointer`}
          >
            <ArrowRight
              className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </Swiper>
    </Section>
  );
}
