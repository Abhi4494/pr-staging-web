import Link from "next/link";
import Image from "next/image";
import React from "react";

const CommodityNewsletter = () => {
  return (
    <section className="commodity-newsletter-section">
      <div className="section-container flex justify-center">
        <div className="bg-gray-1 rounded-xl border border-gray-4 flex flex-col lg:flex-row xl:gap-30 lg:justify-between items-center mob-lg:m-4 lg:min-w-[900px]">
          {/* Left Section */}
          <div className="lg:flex-[1_1_60%] p-5 md:p-9 tab-sm:p-4 lg:order-1 order-2">
            <h2 className="md:text-[30px] text-[25px] text-purple-1 mb-4">
              Commodity Newsletter
            </h2>
            <ul className="space-y-2 mb-6 text-black-1 text-sm">
              {Array(4)
                .fill(
                  "Get Latest News About Procurement Resources Subscribe for News"
                )
                .map((item, index) => (
                  <li key={index}>
                    <Link href={"/"} className="block">
                      {item}
                    </Link>
                  </li>
                ))}
            </ul>
            <div className="flex items-center px-4 overflow-hidden bg-white rounded-[40px] max-w-md placeholder:text-black-2">
              <input
                type="email"
                placeholder="Enter Email Address"
                className="flex-grow tab-sm:w-full tab-sm:text-xs py-3 focus:outline-none"
              />
              <button className="bg-purple-4 border border-purple-1 text-white px-4 py-1.5 text-sm rounded-[40px] font-medium hover:bg-purple-1 transition-all">
                Subscribe
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="lg:flex-[1_1_40%] w-full relative  lg:h-full h-[50%] lg:order-2 order-1">
            {/* <div className="bg-[#0F172A] text-white rounded-xl p-6 h-full flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider">
                  The Commodity
                </p>
                <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                  Compass
                </h3>
                <p className="text-sm text-gray-300">
                  Fortnightly Insights on Commodity Price Action & Market
                  Dynamics
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="#"
                  className="text-white underline text-sm hover:text-cyan-400 transition-all"
                >
                  View Latest Edition
                </a>
              </div>
            </div> */}
            <Image
              src={"/commodity-sec-img.webp"}
              width={300}
              height={300}
              alt={"commodity new letter"}
              className="w-full h-full rounded-r-xl"
            />
            <div className="absolute bottom-10 left-10 text-white underline underline-offset-4">
              <Link href={"/"}>View All Editions</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommodityNewsletter;
