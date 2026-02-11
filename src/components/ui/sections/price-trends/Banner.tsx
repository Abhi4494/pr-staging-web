"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import Button from "../../common/Button";
import { ArrowUpRight } from "lucide-react";
import { useStaticPageData } from "@/hooks/useStaticPageData";

const PriceBanner = () => {
  const apiBody = {
    slug: "price-trends",
  };

  const defaultH1Text = "Price Trends";
  const defaultBreadCrumb = "Reports";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <section
      className={`mb-0 lg:bg-[url('/price-trends/banner-new.webp')] md:gradient-md-only lg:bg-cover lg:bg-top-center lg:bg-no-repeat gradient-md-only`}
    >
      <div className="stn-pad-x py-[25px] md:py-[50px] lg:pb-[150px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Price Trends"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Stay ahead of raw material markets with Procurement Resource, your
            trusted partner for real-time prices, sharp insights, and smarter
            sourcing decisions. Fueling the world&apos;s top procurement teams
            with intelligence that drives results.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb name={breadCrumb || "Reports"} isCurrent={true} />
          </BreadCrumbs>
        </div>
        <Button
          className="bg-white/16 hover:bg-white/8 border border-white backdrop-blur-[6.349999904632568px] px-6 py-5 rounded-3xl flex gap-2 lg:translate-y-8 max-lg:mt-6 w-fit font-medium"
          link="/resource-center"
          label="View Procurement Resource Product Coverage"
          Icon={ArrowUpRight}
          iconClassNames="max-[472px]:scale-125"
        />
      </div>
    </section>
  );
};

export default PriceBanner;
