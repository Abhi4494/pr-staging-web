import React from "react";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

interface BannerProps {
  h1Text?: string;
  breadCrumb?: string;
}

export const Banner = ({ h1Text = "Contact Us", breadCrumb = "Contact Us" }: BannerProps) => {
  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">{h1Text}</h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb name={breadCrumb} isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
