"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { StaticPageData } from "@/interfaces";

const Banner = ({
  h1Text = "Complexity Reduction",
  breadCrumb = "Complexity Reduction",
}: StaticPageData) => {
  return (
    <section
      className={`mb-0 lg:bg-[url('/complexity-reduction/banner.webp')] md:gradient-md-only lg:bg-cover lg:bg-top-center lg:bg-no-repeat gradient-md-only`}
    >
      <div className="stn-pad-x py-[25px] md:py-[50px] lg:pb-[150px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Uncover hidden inefficiencies across SKUs, packaging, raw materials,
            and suppliers. Our Complexity Tool visualizes key drivers and
            quantifies their impact. Simplify operations and drive smarter,
            faster decisions with data-backed clarity
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb
              name={breadCrumb || "Complexity Reduction"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
