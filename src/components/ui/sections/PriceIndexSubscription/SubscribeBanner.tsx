"use client";

import BreadCrumb, { BreadCrumbs } from "@/components/ui/common/BreadCrumbs";
import React from "react";
import { usePriceIndexSubscribe } from "./SubscribeContainer";
import { StaticPageData } from "@/interfaces";

const SubscribeBanner = ({ h1Text = "Product" }: StaticPageData) => {
  const { breadcrumb } = usePriceIndexSubscribe();

  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">{h1Text || "Product"}</h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              classes="text-gray-2/70"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              classes="text-gray-2/70 capitalize"
              href={`/price-trends`}
              name={"Price Trends"}
            />
            <BreadCrumb name={breadcrumb} isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default SubscribeBanner;
