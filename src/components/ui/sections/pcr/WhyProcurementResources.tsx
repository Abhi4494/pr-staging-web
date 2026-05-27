// components/WhyProcurementResources.jsx
"use client";

import Image from "next/image";
import React from "react";
const features = [
  {
    id: "01",
    title: " Right People - Specialized Expertise",
    desc: `Our analysts combine decades of industry experience with localized market knowledge. We provide accurate, region-specific cost breakdowns tailored to your manufacturing needs. From automotive components to electronics assembly, our experts translate complex data into strategic insights.`,
    img: "/pcr-images/small-image.webp",
  },
  {
    id: "02",
    title: "Right Methodology - Precision Analysis",
    desc: `We employ rigorous cost-modelling techniques across labour, materials and logistics. Our reports benchmark your operations against regional competitors and industry standards. Every analysis identifies concrete optimization opportunities in your production chain.`,
    img: "/pcr-images/small-image.webp",
  },
  {
    id: "03",
    title: "Right Support - Decision-Ready Insights",
    desc: `We transform raw data into executable strategies with clear cost-saving recommendations. Our team provides ongoing consultation to implement findings effectively. From supplier negotiations to capacity planning, we ensure you derive maximum value.`,
    img: "/pcr-images/small-image.webp",
  },
  // {
  //   id: "04",
  //   title: "Right Support",
  //   desc: `These reports provide in-depth insights into the cost factors influencing the manufacturing of consumer electronics across different regions.`,
  //   img: "/pcr-images/small-image.webp",
  // },
];

const WhyProcurementResources = () => {
  return (
    <section className="bg-[#f9f9fb] px-4 my-[25px] md:my-[50px] md:px-8"> 
      <div className="max-w-7xl mx-auto flex flex-col 2xl:w-full 2xl:max-w-none xl:flex-row gap-10 items-center">
        {/* Left image */}
        <div className="w-full xl:w-1/2">
          <Image
            src="/pcr-images/image1.webp"
            width={500}
            height={500}
            alt="Procurement Office"
            className="rounded-lg shadow-md w-full object-cover"
          />

          <div className="mt-4">
            <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-2">
              What makes Procurement Resource the best fit for your market intelligence reports?
            </h2>
          </div>
        </div>

        {/* Right content */}
        <div className="w-full xl:w-1/2 space-y-6">
          {features.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-4 border-b border-gray-200 pb-6"
            >
              <div className="text-2xl md:text-3xl main-new-cls  font-medium text-purple-3 min-w-[2rem]">
                {item.id}
              </div>
              <div className="flex-1">
                {/* <h4 className="text-2xl md:text-3xl font-medium text-purple-3 mb-1">
                  {item.title}
                </h4> */}
                <h3 className="text-2xl md:text-3xl font-medium text-purple-3 mb-1">
                  {item.title}
                </h3>
                <p className="text-base md:text-lg text-gray-6 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <Image
                src={item.img}
                width={500}
                height={500}
                alt={item.title}
                className="w-20 h-20 object-cover rounded-md mob-sm:hidden"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyProcurementResources;
