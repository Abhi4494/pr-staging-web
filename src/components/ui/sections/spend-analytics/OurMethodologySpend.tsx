"use client";
import React from "react";
// import Image from "next/image";
// import { ArrowUpRight } from "lucide-react";
// import Link from "next/link";
import { spendMethodology } from "./SpendData";
import Icon from "@/components/svgs";
// import ImageComp from "../../common/defaults/ImageComp";

const OurMethodologySpend = () => {
  // const sectionStyle = {
  //     background: "var(--grDIENT, linear-gradient(180deg, #000 17.6%, #2C0065 97.83%))",
  // }

  const data = spendMethodology;

  return (
    <section
      className={`relative w-full flex flex-col spend-analytics-methodology lg:bg-[url('/spend-analytics/methodology.webp')] lg:bg-cover lg:bg-top-center lg:bg-no-repeat`}
    >
      <div className="h-full w-full grid md:grid-cols-2 items-center justify-between py-[25px] md:py-[50px]">
        <div className="col-span-1 md:bg-white/10 px-4 md:px-8 pb-8 md:py-8 md:mr-4">
          <h2 className="stn-h2 text-left text-white font-normal mb-4">
            Our Methodology for Spend Analytics
          </h2>
          <p className="text-gray-2">
            Our methodology consolidates and cleans spend data across systems,
            builds clear visibility dashboards, identifies savings and risk
            opportunities, and delivers actionable roadmaps for cost reduction
            and supplier optimisation.
          </p>
        </div>
        <div className="col-span-1 stn-pad-x flex flex-col gap-4 mt-4">
          <div className="text-white flex flex-col gap-3">
            {data.map((item, index) => {
              const { id, title, subtitle } = item;
              return (
                <div
                  key={index}
                  className="flex gap-3 md:gap-0 justify-end items-center relative shadow"
                >
                  <div className="md:absolute flex items-center left-0 top-0 min-w-18 h-full">
                    <div className="hidden xl:block absolute z-0  top-1 rounded-lg">
                      <Icon name="spendMethodList" />
                    </div>
                    <div className="z-2 relative z-1 bg-purple-method left-0 p-2 rounded-lg min-w-18 text-5xl">
                      0{id}
                    </div>
                  </div>
                  <div className="relative z-1 md:basis-[80%] lg:basis-[85%] xl:basis-[90%] flex flex-col self-end w-full px-6 py-3 gap-2 rounded border border-white bg-white/5 drop-shadow-[9.1px]">
                    <p className="font-semibold text-lg">{title}</p>
                    <p className="text-gray-2">{subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {/* <Link
            href="/complexity-reduction-methodology"
            className="inline-flex self-end items-center text-white underline hover:underline hover:text-[#ba99ff] text-base md:text-lg font-medium transition-all ease-in-out"
          >
            View Detail Methodology
            <ArrowUpRight size={25} className="ml-1  w-5 h-5 md:w-6 md:h-6" />
          </Link> */}
        </div>
      </div>
    </section>
  );
};

export default OurMethodologySpend;

// max-w-6xl 2xl:max-w-7xl h-auto mx-auto
{
  /* <ImageComp
  src="/spend-analytics/methodology.webp"
  alt="Transformation Banner"
  width={960}
  height={600}
  defaultClassName="relative w-full h-full"
  defaultImageClassName="absolute"
/> */
}

// w-full max-w-6xl 2xl:max-w-7xl mx-auto mt-6 md:text-right text-center
