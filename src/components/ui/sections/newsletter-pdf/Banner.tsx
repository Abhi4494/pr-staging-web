"use client";
import React from "react";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

interface Props {
  breadCrumb?: string;
}

export const Banner = ({ breadCrumb }: Props) => {
  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          {/* <h1 className="stn-h1 text-white">Newsletter</h1> */}
          <div className="stn-h1 text-white font-heading">Newsletter</div>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />

            <BreadCrumb
              name="Newsletter"
              href="/newsletter"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              name={breadCrumb || "2025 Week 28 - Week 29"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
