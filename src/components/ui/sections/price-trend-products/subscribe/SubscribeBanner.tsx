"use client";

import BreadCrumb, { BreadCrumbs } from "@/components/ui/common/BreadCrumbs";
import React from "react";
import { usePriceTrendSubscribe } from "./SubscribeContainer";
import { containsString } from "@/utils/helpers";
import { pathForPriceTrendProduct } from "@/lib/price-trends/lang";

const SubscribeBanner = ({ isUserLoggedIn }: { isUserLoggedIn: boolean }) => {
  // `staticWords` (2026-08-19): localized-route-only; undefined on EN, so the
  // <h1> below falls back to the original hardcoded "Product".
  const { productName, breadcrumb, slug, langCode, staticWords } =
    usePriceTrendSubscribe();

  const url = containsString(slug, "-price-trends")
    ? slug
    : slug + "-price-trends";

  // ORIGINAL (EN-only breadcrumb link — pointed the product crumb at the
  // un-prefixed /resource-center/{slug} even on localized routes):
  //   const redirectUrl = isUserLoggedIn
  //     ? `price-trend-dashboard/${url}`
  //     : `/resource-center/${url}`;
  // Now: localize the product breadcrumb via the shared PT URL builder when a
  // langCode is present; EN is the default and keeps the un-prefixed path. The
  // logged-in dashboard path is language-agnostic and stays unchanged.
  const redirectUrl = isUserLoggedIn
    ? `price-trend-dashboard/${url}`
    : pathForPriceTrendProduct(slug, langCode || "EN");

  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          {/* ORIGINAL (hardcoded EN, pre-2026-08-19):
              <h1 className="stn-h1 text-white">Product</h1> */}
          <h1 className="stn-h1 text-white">
            {staticWords?.product || "Product"}
          </h1>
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
