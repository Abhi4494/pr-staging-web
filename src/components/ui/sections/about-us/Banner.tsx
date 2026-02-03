import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";

const Banner = ({
  h1Text = "Reliable Research for Real Procurement Decisions",
}: {
  h1Text?: string;
}) => {
  return (
    <section
      className={`mb-0 lg:bg-[url('/about/banner.webp')] md:gradient-md-only lg:bg-cover lg:bg-top-center lg:bg-no-repeat gradient-md-only`}
    >
      <div className="stn-pad-x py-[25px] md:py-[50px] lg:pb-[150px] space-y text-white">
        <div>
          <h1 className="stn-h1">
            {/* Leading with Innovation */}
            {h1Text || "Reliable Research for Real Procurement Decisions"}
          </h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            {/* Our offerings include comprehensive market reports, strategic consulting, and detailed consumer behaviour analysis, all designed to empower your  */}
            We help you work with accurate cost models, clear price data, and
            structured plant economics you can trust.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb name="About Us" isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
