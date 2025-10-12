'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import React from 'react';
import Link from 'next/link';

const AuthenticReport = () => {
  return (
    <section className="w-full flex flex-col items-center py-[25px] px-4 xl:py-0 justify-center bg-white">
      <h2 className="text-xl md:text-2xl mb-4 md:mb-0 stn-h2 text-center text-purple-1 relative xl:top-32 z-10 font-normal">
        100 % Authentic Report
      </h2>

      <div className="relative w-full h-auto">
        <Image
          src="/price-trends/authentic-report.webp"
          alt="100% Authentic Report Gauge"
          width={1300}
          height={500}
          layout="responsive"
          priority
        />
      </div>

      <Link
        // href="/product-coverage"
        href="/resource-center"
        className="bg-purple-1 text-white relative px-4 py-6 xl:bottom-72 xl:px-12 xl:py-8 rounded-3xl flex items-center gap-2 hover:bg-purple-2 xl:text-[20px] text-base transition-colors"
      >
        View Procurement Resource Product Coverage
        <ArrowUpRight size={22} />
      </Link>
    </section>
  );
};

export default AuthenticReport;
