"use client";

import React from "react";
import Image from "next/image";
import PriceTrenForm from "./PriceTrendForm";

const PriceTrendScheduleDemo = ({
  className = "",
  h2Text = "",
  ptext = "",
  formp1 = "",
  formp2 = "",
}) => {
  return (
    <section className={`${className || ""} px-4 stn-pad-x mx-auto`}>
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        {/* LEFT SIDE */}
        <div className="relative w-full md:w-1/2  border-1 border-gray-4 rounded-xl overflow-hidden min-h-[450px] md:min-h-[auto]">
          <Image
            src="/complexity-reduction/demo.webp"
            alt="Schedule Demo"
            fill
            className="object-cover rounded-xl"
            // `priority` removed 2026-05-04 (follow-up sweep — first sweep
            // missed this common/ copy of the Schedule-A-Demo card). It's a
            // below-fold CTA on every page that imports it (resource-center/
            // [slug], price-trend-products, supplier-compass, industry-details,
            // procure-360, sourcing-compass) — none of those use it as LCP.
            // priority
          />

          <div className="absolute bottom-0 w-full p-3 md:p-4">
            <div className="p-3 complexity-demo  rounded-md">
              <h2 className="stn-h2 text-purple-1 mb-4 text-left">
                {h2Text || "Schedule A Demo"}
              </h2>
              <p className="text-[15px] md:text-[17px] 2xl:text-lg leading-relaxed">
                {ptext ||
                  "Struggling with too many SKUs, fragmented sourcing, or complex packaging structures? Let our team walk you through how our Complexity Intelligence Tool simplifies operations, reduces costs, and improves visibility across your supply chain."}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="@container w-full md:w-1/2 bg-gray-1 border-1 border-gray-4 rounded-xl p-4 md:p-5 flex flex-col justify-between">
          <div>
            <p className="text-md text-left md:text-xl font-semibold text-black-1 mb-1">
              {formp1 || "Our Team will be happy to assist you"}
            </p>
            <p className="text-sm text-left text-black-1 opacity-[0.6] mb-6">
              {formp2 || "We are just a text away"}
            </p>

            <PriceTrenForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceTrendScheduleDemo;
