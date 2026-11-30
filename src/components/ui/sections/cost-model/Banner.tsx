"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { StaticPageData } from "@/interfaces";

const Banner = ({
  h1Text = "Digital Cost Models",
  breadCrumb = "Should Cost Model",
}: StaticPageData) => {
  return (
    <section
      className={`mb-0 lg:bg-[url('/cost-model/banner.webp')] md:gradient-md-only lg:bg-cover lg:bg-top-center lg:bg-no-repeat gradient-md-only`}
    >
      <div className="stn-pad-x py-[25px] md:py-[50px] lg:pb-[150px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Digital Cost Models"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Use our <strong> Digital Cost Model Tool </strong> to move beyond
            static spreadsheets and guesswork. Get a live, production-ready view
            of what a product should cost, how each input contributes, and where
            negotiation levers sit across suppliers, processes, grades, and
            regions.{" "}
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb
              name={breadCrumb || "Should Cost Model"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
