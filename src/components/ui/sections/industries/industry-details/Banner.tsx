"use client";
import BreadCrumb, { BreadCrumbs } from "@/components/ui/common/BreadCrumbs";
import React from "react";
import { useIndustryDetailProps } from "./IndustryDetailContainer";

export const Banner = () => {
  const { CategoryName, BreadCrumb: breadCrumb } = useIndustryDetailProps();

  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">{CategoryName || "Industries"}</h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              name="Industries"
              href="/industries"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              name={breadCrumb || "Industry Details"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
