"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { usePageH1Text } from "@/hooks/usePageH1Text";

const Banner = () => {
  const apiBody = {
    slug: "data-analytics-automation",
  };

  const defaultH1Text = "Data Analytics and Automation";

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  return (
    <section className="mb-0 data-banner-main bg-top-center bg-cover bg-no-repeat">
      <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <div>
          <h1 className="stn-h1">
            {h1Text || "Data Analytics and Automation"}
          </h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Organise complex procurement data into actionable insights through
            automated dashboards and streamlined reporting. Our tools help teams
            make faster, more informed decisions with ease.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            <BreadCrumb name="Service" href={"/service"} isCurrent={false} />
            <BreadCrumb name="Data Analytics and Automation" isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
