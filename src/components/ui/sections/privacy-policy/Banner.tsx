"use client";
import React from "react";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import { usePageH1Text } from "@/hooks/usePageH1Text";

export const Banner = () => {
  const apiBody = {
    slug: "privacy-policy",
  };
  const defaultH1Text = "Privacy Policy";

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        <div>
          <h1 className="stn-h1 text-white">{h1Text || "Privacy Policy"}</h1>
          <BreadCrumbs>
            <BreadCrumb
              name="Home"
              href="/"
              separator={<span className={`mx-1 text-gray-2`}>/</span>}
            />
            <BreadCrumb name="Privacy Policy" isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
