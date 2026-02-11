"use client";
import React from "react";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import { useStaticPageData } from "@/hooks/useStaticPageData";

export const Banner = () => {
  const apiBody = {
    slug: "term-and-condition",
  };
  const defaultH1Text = "Term and Conditions";
  const defaultBreadCrumb = "Term and Conditions";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );
  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">
            {h1Text || "Term and Conditions"}
          </h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb
              name={breadCrumb || "Term and Conditions"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
