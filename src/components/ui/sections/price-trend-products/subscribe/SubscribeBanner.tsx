"use client";

import BreadCrumb, { BreadCrumbs } from "@/components/ui/common/BreadCrumbs";
import React from "react";
import { usePriceTrendSubscribe } from "./SubscribeContainer";
import { containsString } from "@/utils/helpers";

const SubscribeBanner = ({ isUserLoggedIn }: { isUserLoggedIn: boolean }) => {
  const { productName, breadcrumb, slug } = usePriceTrendSubscribe();

  const url = containsString(slug, "-price-trends")
    ? slug
    : slug + "-price-trends";

  const redirectUrl = isUserLoggedIn
    ? `price-trend-dashboard/${url}`
    : `/resource-center/${url}`;

  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">Product</h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              classes="text-gray-2/70"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              classes="text-gray-2/70 capitalize"
              href={redirectUrl}
              name={productName}
            />
            <BreadCrumb name={breadcrumb} isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default SubscribeBanner;
