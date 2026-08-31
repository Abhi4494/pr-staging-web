"use client";
import React from "react";
import { useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight /*ArrowRight */,
  ChevronUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { preventDefault } from "@/utils/helpers";
import LinkPendingIndicator from "@/components/ui/common/LinkPendingIndicator";

const solutions = [
  {
    title: "Category Compass",
    description:
      "Category Compass offers insights into industries, segments, and value chains, helping you understand cost influences and fit within sourcing strategies.",
    features: [
      {
        id: 1,
        label: "Competitor Benchmarking",
        url: "category-compass",
      },
      {
        id: 2,
        label: "Category Insights",
        url: "category-compass",
      },
      {
        id: 3,
        label: "Should Cost Model",
        url: "digital-should-cost-model",
      },
      {
        id: 4,
        label: "Regulatory Landscape",
        url: "category-compass",
      },
      {
        id: 5,
        label: "Supplier Landscape",
        url: "category-compass",
      },
    ],
    image: "/our-sol-img-1.webp", // Replace with actual image paths
    url: "category-compass",
  },
  {
    title: "Commodity Compass",
    description:
      "Commodity Compass provides real-time insights, including price tracking, news analysis, and forecasts, to support proactive procurement and sourcing decisions.",
    features: [
      {
        id: 1,
        label: "Price Tracking",
        url: "commodity-compass",
      },
      {
        id: 2,
        label: "News Analysis",
        url: "commodity-compass",
      },
      {
        id: 3,
        label: "Forecasting Models",
        url: "commodity-compass",
      },
      {
        id: 4,
        label: "Benchmark Reports",
        url: "commodity-compass",
      },
    ],
    image: "/our-sol-img-2.webp",
    url: "commodity-compass",
  },
  {
    title: "Data Analytics & Automation",
    description:
      "Consolidated pricing, cost models, spend, supplier, and market data into structured dashboards and automated workflows, enabling faster analysis, consistent tracking, and informed procurement decisions.",
    features: [
      {
        id: 1,
        label: "Spend Analytics",
        url: "spend-analytics",
      },
      {
        id: 2,
        label: "Complexity Reduction Program",
        url: "complexity-reduction",
      },
      {
        id: 3,
        label: "Supplier Performance Dashboards",
        url: "data-analytics-automation",
      },
    ],
    image: "/our-sol-img-3.webp",
    url: "data-analytics-automation",
  },
  {
    title: "Supplier Compass",
    description:
      "Supplier Compass offers insights on global suppliers' capabilities, locations, certifications, and strengths to help you assess risks and make informed sourcing decisions.",
    features: [
      {
        id: 1,
        label: "Supplier Scouting",
        url: "supplier-compass",
      },
      {
        id: 2,
        label: "Supplier Risk Assessment",
        url: "supplier-compass",
      },
      {
        id: 3,
        label: "Supplier Benchmarking",
        url: "supplier-compass",
      },
      {
        id: 4,
        label: "Supplier Chain Disruptions",
        url: "supplier-compass",
      },
      {
        id: 5,
        label: "Supplier Landscape",
        url: "supplier-compass",
      },
    ],
    image: "/our-sol-img-4.webp",
    url: "supplier-compass",
  },
  {
    title: "Digital Solutions",
    description:
      "Our digital solutions turn complex procurement data into clear dashboards that support faster, more confident sourcing and cost decisions.",
    features: [
      {
        id: 1,
        label: "Pricing Dashboard",
        url: "digital-solutions",
      },
      {
        id: 2,
        label: "Digital cost model",
        url: "digital-should-cost-model",
      },
      {
        id: 3,
        label: "Sourcing Compass",
        url: "sourcing-compass",
      },
      {
        id: 4,
        label: "Procure 360",
        url: "procure-360",
      },
      {
        id: 5,
        label: "Sustainability Tracker",
        url: "digital-solutions",
      },
    ],
    image: "/our-sol-img-5.webp",
    url: "digital-solutions",
  },
  // Add more cards as needed
];

export default function OurSolutions() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((prev) => (prev - 1 + solutions.length) % solutions.length);
  const next = () => setActiveIndex((prev) => (prev + 1) % solutions.length);

  const toggle = (index: number) => {
    setActiveIndex((prev) => (prev === index ? Infinity : index));
  };

  return (
    <>
      <section className="our-solutions">
        <div className="os-container px-[36px] tab-sm:px-4">
          <div className="heading-area text-center">
            <h2 className="stn-h2 font-medium text-purple-1 mb-2">
              Our Solutions
            </h2>
          </div>
          {/* Lg upto 1024px screen */}
          <div className="tab-lg:hidden relative w-full py-10 pt-5 bg-white text-black flex flex-col items-center">
            {/* Left arrow */}
            {/* a11y: icon-only carousel control — the lucide <svg> exposes no
                accessible name, so screen readers/Lighthouse flag "Buttons must
                have discernible text". aria-label supplies the name; type="button"
                prevents any accidental form submission. — 2026-07-13 */}
            <button
              type="button"
              aria-label="Previous solution"
              onClick={prev}
              className="transition-all absolute left-0 top-1/2 -translate-y-1/2 z-10 text-purple-1 hover:-translate-x-[10px] active:scale-90"
            >
              <ChevronLeft size={62} />
            </button>

            <div className="relative w-full min-h-80 flex items-center justify-center">
              {solutions.map((item, id) => {
                const isActive = id === activeIndex;
                const length = solutions.length;
                const offset = (length + (id - activeIndex)) % length;
                return (
                  <React.Fragment key={id}>
                    <div
                      //   className={`custom-card ${
                      //     isActive ? "top-card" : `bottom-card-${offset}`
                      //   }`}
                      className={`absolute w-full xl:max-w-7xl screen-1366 xl:grid grid-cols-2 flex desk-sm:right-15 ${
                        isActive && "z-10"
                      }`}
                    >
                      {/* Left Section */}
                      <div
                        className={`left-section basis-2/5 flex justify-end transition-all duration-500 ${
                          isActive ? "top-card" : `bottom-card-${offset}`
                        }`}
                      >
                        {/* Image */}
                        <div
                          className={`flex-shrink-0 xl:w-1/2 w-[70%] h-60 md:h-auto `}
                        >
                          <Image
                            src={item.image}
                            alt={item.title}
                            width={500}
                            height={500}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>
                        {/* <div className="flex flex-col rounded-xl overflow-hidden">
                        </div> */}
                      </div>
                      {/* Right Section */}
                      {isActive && (
                        <div className="right-section basis-3/5 xl:m-2 xl:ml-0 ml-0 flex items-center bg-os-right p-6 min-h-[272px] ">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
                            <div className="content col-span-3/5 xl:min-h-[190px]">
                              <h3 className="text-lg xl:text-2xl font-semibold text-purple-1 mb-2 overflow-auto xl:min-w-lg">
                                {item.title}
                              </h3>
                              <p className="text-md text-gray-700">
                                {item.description}
                              </p>
                            </div>
                            <div className="features col-span-2/5 row-span-2 flex flex-col gap-4">
                              {item.features.map((feature, i) => (
                                <Link
                                  key={i}
                                  href={`/${feature.url}`}
                                  onClick={() =>
                                    feature.url === "#" && preventDefault
                                  }
                                  className="relative text-md text-purple-1 flex items-center gap-2 hover:font-medium hover:cursor-pointer active:scale-[0.98] transition-transform duration-100"
                                >
                                  <span className="w-2 h-2 bg-purple-1 rounded-full"></span>
                                  {feature.label}
                                  <LinkPendingIndicator />
                                </Link>
                              ))}
                            </div>
                            <div className="col-span-1 text-purple-1">
                              <Link
                                href={`/${item.url}`}
                                className="relative link-btn flex active:scale-[0.98] transition-transform duration-100"
                                onClick={() =>
                                  item.url === "#" && preventDefault
                                }
                              >
                                <>Find Out More</>
                                <span className="ml-2 hidden bg-purple-2 transition-all p-1">
                                  <ChevronRight color={"#fff"} size={18} />
                                </span>
                                <LinkPendingIndicator />
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            {/* Right arrow */}
            {/* a11y: icon-only carousel control — see the "Previous solution"
                button above for rationale (axe "button-name"). — 2026-07-13 */}
            <button
              type="button"
              aria-label="Next solution"
              onClick={next}
              className="transition-all absolute right-0 top-1/2 -translate-y-1/2 z-10 text-purple-1 hover:hover:translate-x-[10px] active:scale-90"
            >
              <ChevronRight size={62} />
            </button>
          </div>
          {/* accordian for 1023px and smaller screen */}
          <div className="lg:hidden w-full divide-y divide-gray-200">
            {solutions.map((item, index) => (
              <div key={index}>
                <button
                  className="w-full flex justify-between items-center py-4 text-left text-lg font-medium text-gray-800 focus:outline-none active:scale-[0.99] transition-transform duration-100"
                  onClick={() => toggle(index)}
                >
                  <h3 className="text-lg font-semibold text-purple-1 mb-2">
                    {item.title}
                  </h3>
                  {activeIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {activeIndex === index && (
                  <div className="flex mob-lg:flex-col transition-all duration-300 ease-in-out bg-os-right">
                    {/* img section */}
                    <div className={`basis-2/5`}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={500}
                        height={500}
                        className=" h-full object-cover"
                      />
                    </div>
                    {/* content section */}
                    <div className="right-section basis-3/5 flex items-center p-4 md:p-6 min-h-[272px] ">
                      <div className="grid grid-cols-1 md:grid-cols-1 gap-2 items-center">
                        <div className="content col-span-3/5">
                          <p className="text-md text-gray-700">
                            {item.description}
                          </p>
                        </div>
                        <div className="features col-span-2/5 row-span-2 flex flex-col gap-2">
                          {item.features.map((feature, i) => (
                            <Link
                              key={i}
                              href={`/${feature.url}`}
                              onClick={() =>
                                feature.url === "#" && preventDefault
                              }
                              className="relative text-md text-purple-1 flex items-center gap-2 active:scale-[0.98] transition-transform duration-100"
                            >
                              <span className="w-2 h-2 bg-purple-1 rounded-full"></span>
                              {feature.label}
                              <LinkPendingIndicator />
                            </Link>
                          ))}
                        </div>
                        <div className="col-span-1 text-purple-1 mt-4">
                          <Link
                            href={`/${item.url}`}
                            className="relative link-btn flex active:scale-[0.98] transition-transform duration-100"
                            onClick={() => item.url === "#" && preventDefault}
                          >
                            <>Find Out More</>
                            <span className="ml-2 hidden bg-purple-2 transition-all p-1">
                              <ChevronRight color={"#fff"} size={18} />
                            </span>
                            <LinkPendingIndicator />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* Cards stack */
//   <div className="relative flex items-center w-full">
//     {solutions.map((item, index) => {
//       const isActive = index === activeIndex;
//       const offset = index - activeIndex;

//       return (
//         <div
//           key={index}
//           className={` transition-all duration-500 ease-in-out rounded-xl shadow-lg overflow-hidden
//       ${
//         isActive
//           ? "z-20 scale-100 opacity-100"
//           : "z-10 scale-90 opacity-40"
//       }
//     `}
//           style={{
//             transform: `translateX(${offset * 100}%) scale(${
//               isActive ? 1 : 0.9
//             })`,
//             width: isActive ? "100%" : "90%",
//             maxWidth: isActive ? "100%" : "480px",
//           }}
//         >
//           <div className="flex flex-col md:flex-row bg-gradient-to-r from-white via-purple-50 to-white rounded-xl overflow-hidden">
//             {/* Image */}
//             <div className="flex-shrink-0 w-full md:w-1/2 h-60 md:h-auto">
//               <Image
//                 src={item.image}
//                 alt={item.title}
//                 width={23}
//                 height={23}
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             {/* Content */}
//             <div className="p-6 flex flex-col justify-between w-full md:w-1/2">
//               <div>
//                 <h3 className="text-xl font-semibold text-purple-700 mb-2">
//                   {item.title}
//                 </h3>
//                 <p className="text-sm text-gray-700">
//                   {item.description}
//                 </p>
//               </div>
//               <div className="mt-4 flex flex-col gap-1">
//                 {item.features.map((feature, i) => (
//                   <div
//                     key={i}
//                     className="text-sm text-purple-600 flex items-center gap-2"
//                   >
//                     <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
//                     {feature}
//                   </div>
//                 ))}
//               </div>

//               <a
//                 href="#"
//                 className="mt-4 text-sm text-purple-600 font-semibold flex items-center gap-1"
//               >
//                 Find Out More <ArrowRight size={14} />
//               </a>
//             </div>
//           </div>
//         </div>
//       );
//     })}
//   </div>
