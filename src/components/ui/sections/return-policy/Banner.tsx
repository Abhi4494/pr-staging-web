"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { usePageH1Text } from "@/hooks/usePageH1Text";

const Banner = () => {
  const apiBody = {
    slug: "return-policy",
  };
  const defaultH1Text = "Return/Refund Policy";

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  return (
    <section className="mb-0 rp-banner-main bg-top-center bg-cover bg-no-repeat">
      <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Return/Refund Policy"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Welcome to Procurement Resource. By using our services, including
            purchasing reports, you agree to our terms. Our offerings are
            designed for your internal business use, focusing on delivering
            accurate market research insights, price trends and consulting
            Services.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            <BreadCrumb name="Return/Refund Policy" isCurrent={true} />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;
