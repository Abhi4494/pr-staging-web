import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { StaticPageData } from "@/interfaces";

const Banner = ({
  h1Text = "Digital Solutions",
  breadCrumb = "Digital Solutions",
}: StaticPageData) => {
  return (
    <section className="mb-0 dg-banner-main bg-top-center bg-cover bg-no-repeat">
      <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Digital Solutions"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Our Digital Solutions convert complex procurement and cost
            intelligence into structured, usable digital formats. We build
            always-on cost models, price trackers, and procurement dashboards
            that help teams monitor inputs, benchmark suppliers, evaluate
            scenarios, and support negotiations with confidence.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            <BreadCrumb href={"/service"} name="Service" />
            <BreadCrumb
              name={breadCrumb || "Digital Solutions"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
