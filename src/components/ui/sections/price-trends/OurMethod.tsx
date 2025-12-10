"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import React from "react";
import Link from "next/link";
const OurMethod = () => {
  return (
    <section className="w-full flex flex-col px-4 items-center py-[25px] md:py-[50px] justify-center our-method-new-sec">
      <h2 className="text-xl md:text-2xl mb-8 md:mb-10 stn-h2 text-center text-white font-normal">
        Our Methodology
      </h2>

      <div className="relative w-full h-auto">
        <Image
          src="/price-trends/methodology-v2.webp"
          alt="100% Authentic Report Gauge"
          width={1200}
          height={450}
          layout="responsive"
          priority
        />
      </div>

      <Link
        //  href="/procurement-resource-product-coverage"
        href="/methodology/price-trends"
        className=" mt-8 md:mt-10 bg-purple-1 text-white relative px-6 py-4  rounded-3xl flex items-center gap-2 hover:bg-purple-2 xl:text-[20px] text-base transition-colors"
      >
        View Detail Methodology
        <ArrowUpRight size={25} />
      </Link>
    </section>
  );
};

export default OurMethod;
