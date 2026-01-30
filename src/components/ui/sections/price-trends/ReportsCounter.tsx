"use client";
import React from "react";
import Counter from "../../common/Counter";
import { fetchCounterValues } from "@/lib/common/api";
import { API_COUNTER_TYPE } from "@/types";

const ReportsCounter = () => {
  const [counterValues, setCounterValues] =
    React.useState<API_COUNTER_TYPE | null>(null);

  React.useEffect(() => {
    async function fetchCounter() {
      const response = await fetchCounterValues();
      if (response && response.statusCode === 200) {
        setCounterValues(response.data);
      } else {
        setCounterValues(null);
      }
    }
    fetchCounter();
  }, []);

  const counterArray = [
    {
      id: 1,
      label: "Products",
      count: counterValues?.total_pt_product,
    },
    {
      id: 2,
      label: "Regions",
      count: 100,
      // count: (counterValues?.total_pcr_reports || 0) + (counterValues?.total_mrr_reports || 0),
    },
    {
      id: 3,
      label: "Subscriptions",
      count: counterValues?.Subscriptions,
    },
  ];

//   const count = 3133;
  return (
    <section className=" bg-gray-1 w-full stn-pad-x px-4 py-[25px] md:py-[50px]">
      <div className="max-w-7xl text-center mx-auto">
        <h2 className="text-xl md:text-2xl mb-4 md:mb-0 stn-h2 text-center text-purple-1 md:pt-7 font-normal">
          {/* We draw on our experience, but
          <br className="hidden sm:block" />
          never rest on our laurels */}
          Backed by experience, powered by results. 
        </h2>

        <div className="md:pt-18 md:pb-9 grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x-1 divide-gray-5">
          {counterArray.map(
            (counter, index) =>
              counter.count && (
                <div key={index} className="flex flex-col items-center px-4">
                  <div className="text-purple-2 main-new-cls text-5xl md:text-6xl font-medium">
                    <span className="flex items-center">
                      <Counter target={counter.count} duration={1000} />
                      <span>+</span>
                    </span>
                  </div>
                  <p className="text-black-2 text-2xl mt-2.5">
                    {counter.label}
                  </p>
                </div>
              )
          )}
        </div>
      </div>
    </section>
  );
};

export default ReportsCounter;
