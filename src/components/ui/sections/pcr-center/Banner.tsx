"use client";
import BreadCrumb, { BreadCrumbs } from "@/components/ui/common/BreadCrumbs";
import React from "react";

interface Props {
  breadcrumb: string;
  h1Text: string;
}

export const Banner = (props: Props) => {
  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">{props.h1Text || "Industries"}</h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              name="Reports"
              href="/products/industrial-products-covered"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              name={props.breadcrumb || "Industry Details"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
