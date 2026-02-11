import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { StaticPageData } from "@/interfaces";

const Banner = ({
  h1Text = "Fill The Form",
  breadCrumb = "Fill The Form",
}: StaticPageData) => {
  return (
    <section className="mb-0 relative">
      <div className="eo-banner-main-form bg-top-center bg-cover  bg-no-repeat">
        <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
          <div>
            <h1 className="stn-h1">{h1Text}</h1>
            {/* <p className="max-w-2xl leading-7 my-3 md:my-4">
                            Join us to unlock opportunities&#33; Start or advance your career with our team&#39;s support, resources, and guidance. Make an impact and let&#39;s grow together&#33;

                        </p> */}
          </div>
          <div>
            <BreadCrumbs className="py-2">
              <BreadCrumb href={"/"} name="Home" />
              <BreadCrumb href={"/careers"} name="Career" />
              <BreadCrumb
                href={"/explore-opportunities"}
                name="Explore Opportunities"
              />
              <BreadCrumb
                name={breadCrumb || "Fill The Form"}
                isCurrent={true}
              />
            </BreadCrumbs>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
