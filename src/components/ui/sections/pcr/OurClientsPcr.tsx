"use client";

import Image from "next/image";
import React from "react";

const CLIENT_COUNT = 35;

const OurClientsPcr = () => {
  const clients = Array.from({ length: CLIENT_COUNT });

  return (
    <section className="w-full mb-0 pcr-banner text-white py-[25px] md:py-[50px]  px-[25px] md:px-[50px] lg:px-[100px] relative z-1">
      <h2 className="text-xl md:text-2xl stn-h2 text-center font-normal mb-[25px] md:mb-[50px] text-white">
        Our Clients
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4 max-w-7xl mx-auto mb-[30px] xl:mb-[40px]">
        {clients.map((_, idx) => (
          <div
            key={idx}
            className="bg-white/10 p-6 rounded flex items-center justify-center"
          >
            <Image
              src="/pcr-images/basf.webp"
              alt="Client Logo"
              width={120}
              height={60}
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurClientsPcr;
