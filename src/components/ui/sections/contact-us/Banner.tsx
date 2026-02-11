"use client";
import React from "react";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import { H1Text } from "@/interfaces";
import { useStaticPageData } from "@/hooks/useStaticPageData";

export const Banner = ({ h1Text = "Contact Us" }: H1Text) => {
  const apiBody = {
    slug: "contact-us",
  };

  const defaultH1Text = h1Text || "Contact Us";
  const defaultBreadCrumb = "Contact Us";

  const { h1Text: h1, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">{h1 || defaultH1Text}</h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb name={breadCrumb || "Contact Us"} isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
