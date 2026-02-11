"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { StaticPageData } from "@/interfaces";

const Banner = ({
  h1Text = "Spend Analytics",
  breadCrumb = "Spend Analytics",
}: StaticPageData) => {
  return (
    <section
      className={`mb-0 lg:bg-[url('/spend-analytics/banner.webp')] md:gradient-md-only lg:bg-cover lg:bg-top-center lg:bg-no-repeat gradient-md-only`}
    >
      <div className="stn-pad-x py-[25px] md:py-[50px] lg:pb-[150px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Spend Analytics"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Gain complete visibility into procurement spend across suppliers,
            categories, regions, and business units. Analyze cost drivers,
            identify savings opportunities, manage tail spend, and strengthen
            compliance with data-driven insights that support smarter sourcing
            decisions.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb
              name={breadCrumb || "Spend Analytics"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
