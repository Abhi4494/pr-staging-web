import React from "react";
import { ChevronRight } from "lucide-react";
import Btn from "../../common/Btn";

const ComingSoon = () => {
  return (
    <section className="stn-pad-x pb-[25px] md:pb-[50px]">
      <h2 className="text-xl md:text-2xl stn-h1 font-normal text-purple-1 mb-4">
        Coming Soon
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-xl  shadow-[1px_2px_4px_0_#EBEFFF] p-6  hover:shadow-xl transition-all flex flex-col justify-between">
          <h3 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
            Supplier Risk
          </h3>
          <p className="text-black-1 text-base md:text-lg mb-8 leading-relaxed">
            Supplier Risk helps sourcing and procurement teams identify and
            monitor potential risks across their supplier base. It assesses
            exposure across geopolitical, financial, operational, and regulatory
            factors, enabling teams to anticipate disruptions, strengthen
            supplier strategies, and support continuity planning with structured
            risk insights.
          </p>
          <Btn
            href="/contact-us"
            pressScale={0.97}
            className="flex items-center gap-1 text-purple-2 text-lg font-medium group w-max border-b border-bg-purple-2 pb-1 mt-auto"
          >
            Contact Us
            <span className="inline-flex bg-purple-2 rounded-xs text-white  transition-transform duration-300 group-hover:translate-x-2">
              <ChevronRight size={19} />
            </span>
          </Btn>
        </div>
        {/* Card 2 */}
        <div className="bg-white rounded-xl  shadow-[1px_2px_4px_0_#EBEFFF] p-6  hover:shadow-xl transition-all flex flex-col justify-between">
          <h3 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
            Supplier Database
          </h3>
          <p className="text-black-1 text-base md:text-lg mb-8 leading-relaxed">
            Supplier Database provides procurement teams with a structured
            repository of supplier and market intelligence. It supports supplier
            discovery, comparison, and evaluation by consolidating data on
            market presence, capabilities, and trends, helping teams make
            informed sourcing and supplier selection decisions.
          </p>
          <Btn
            href="/contact-us"
            pressScale={0.97}
            className="flex items-center gap-1 text-purple-2 text-lg font-medium group w-max border-b border-bg-purple-2 pb-1 mt-auto"
          >
            Contact Us
            <span className="inline-flex bg-purple-2 rounded-xs text-white  transition-transform duration-300 group-hover:translate-x-2">
              <ChevronRight size={19} />
            </span>
          </Btn>
        </div>
      </div>
    </section>
  );
};

export default ComingSoon;
