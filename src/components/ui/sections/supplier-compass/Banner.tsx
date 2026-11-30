import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { StaticPageData } from "@/interfaces";

const Banner = ({
  h1Text = "Supplier Compass",
  breadCrumb = "Supplier Compass",
}: StaticPageData) => {
  return (
    <section className="mb-0 supp-banner-main bg-top-center bg-cover bg-no-repeat">
      <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Supplier Compass"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Gain insights into suppliers by analysing performance, capacity,
            certifications, and risks. Optimize sourcing strategies and enhance
            procurement efficiency with data-driven decisions.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            <BreadCrumb href={"/service"} name="Service" />
            <BreadCrumb
              name={breadCrumb || "Supplier Compass"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
