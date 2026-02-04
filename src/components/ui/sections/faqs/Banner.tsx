"use client";
import React from "react";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import { H1Text } from "@/interfaces";

export const Banner = ({ h1Text = "Frequently Asked Question" }: H1Text) => {
  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">
            {h1Text || "Frequently Asked Question"}
          </h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb name="FAQs" isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
