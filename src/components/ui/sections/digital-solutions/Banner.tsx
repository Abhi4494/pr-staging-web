import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";

const Banner =  () => {
    
  return (
    <section className="mb-0 dg-banner-main bg-top-center bg-cover bg-no-repeat">
      <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <div>
          <h1 className="stn-h1">Digital Solutions</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Stay ahead of the competition with our comprehensive press releases.
            Become our partner to change insightful analysis to actionable
            strategic decision that drive business growth
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb name="Reports" isCurrent={true} />
          </BreadCrumbs>
        </div>
      
      </div>
    </section>
  );
};

export default Banner;

