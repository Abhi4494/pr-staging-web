"use client";
import React from "react";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

type Props = {
  productName?: string;
};
const Banner = ({ productName }: Props) => {
  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">Product</h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              classes="text-gray-2/100"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              classes="text-gray-2/100"
              href={"/resource-center"}
              name="Resource Center"
            />
            <BreadCrumb name={productName??"Price trend Product Detail"} isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
