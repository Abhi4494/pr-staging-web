"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import React from "react";
import Btn from "../../common/Btn";

type Props = {
  className?: string;
};

const OurMethod = ({ className }: Props) => {
  return (
    <section
      className={`w-full flex flex-col justify-center ${className || ""}`}
    >
      <h2 className="text-xl md:text-2xl mb-8 md:mb-10 stn-h2 stn-pad-x text-center text-white font-normal rounded-b-[40px] bg-dark-purple-1 py-5">
        {/* Our Methodology */}
        Our Price Analysis Methodology
      </h2>

      <div className="relative flex flex-col items-center justify-center w-full h-auto stn-pad-x">
        <Image
          src="/price-trends/price-trend-methodology.webp"
          alt="100% Authentic Report Gauge"
          width={1200}
          height={450}
          layout="responsive"
          // `priority` removed 2026-05-04 — this methodology illustration is
          // below the fold on every route that renders OurMethod (price-trends,
          // resource-center/[slug], etc.). Preloading it stole bandwidth from
          // the real LCP resource and bloated <head> with a srcset preload.
          // Default lazy loading is correct for below-fold imagery.
          // priority
        />
        <Btn
          //  href="/procurement-resource-product-coverage"
          href="/methodology/price-trends"
          pressScale={0.97}
          className=" mt-8 md:mt-10 bg-purple-1 text-white relative px-6 py-4  rounded-3xl flex items-center gap-2 hover:bg-purple-2 xl:text-[20px] text-base transition-colors"
        >
          View Detail Methodology
          <ArrowUpRight size={25} />
        </Btn>
      </div>
    </section>
  );
};

export default OurMethod;
