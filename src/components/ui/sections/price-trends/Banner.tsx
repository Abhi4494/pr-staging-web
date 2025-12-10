"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";

const PriceBanner = () => {
  return (
    <section
      className={`mb-0 lg:bg-[url('/price-trends/banner.webp')] md:gradient-md-only lg:bg-cover lg:bg-top-center lg:bg-no-repeat gradient-md-only`}
    >
      <div className="stn-pad-x py-[25px] md:py-[50px] lg:pb-[150px] space-y text-white">
        <div>
          <h1 className="stn-h1">Price Trends</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Stay ahead of raw material markets with Procurement Resource, your
            trusted partner for real-time prices, sharp insights, and smarter
            sourcing decisions. Fueling the world&apos;s top procurement teams with
            intelligence that drives results.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb name="Reports" isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default PriceBanner;
