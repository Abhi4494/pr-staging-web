// "use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
// import Image from "next/image";
import Counter from "../../common/Counter";
import { fetchCounterValues } from "@/lib/common/api";
import { pageH1Text } from "@/utils/api.helpers";

const Banner = async () => {
  const apiBody = {
    slug: "production-cost-report-store",
  };
  const results = await Promise.allSettled([
    fetchCounterValues(),
    pageH1Text(apiBody),
  ]);

  const response = results[0].status === "fulfilled" ? results[0].value : null;
  const h1Text = results[1].status === "fulfilled" ? results[1].value : "";

  let modifiedStats: Record<string, string | number>[] = [];
  if (
    typeof response !== "string" &&
    response.statusCode === 200 &&
    Object.keys(response.data).length > 0
  ) {
    const { data } = response;
    modifiedStats = [
      {
        id: 1,
        label: "Reports",
        count: data.total_pcr_reports,
      },
      {
        id: 1,
        label: "Customers",
        count: data.happy_customers,
      },
      {
        id: 1,
        label: "Industries",
        count: data.total_industries,
      },
    ];
  }

  console.log(h1Text);

  return (
    <section className="mb-0 pcr-banner-main bg-top-center bg-cover bg-no-repeat">
      <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Production Cost Report"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Our reports deliver end-to-end project evaluation, analysing
            manufacturing processes, material flows, and complete cost
            structures (capital/operational) to determine viability. We provide
            technical specifications, precise production cost-breakups, and
            detailed financial breakdowns covering raw materials, equipment,
            labour, and financing, giving you complete visibility for informed
            decision-making.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb name="Reports" isCurrent={true} />
          </BreadCrumbs>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left text-white max-w-3xl my-4 md:my-8">
          {modifiedStats.map((item, index) => {
            return (
              <div
                key={index}
                className="bg-black/40 backdrop-blur-sm p-6 flex flex-col justify-center min-h-[138px]"
              >
                <Counter
                  target={item.count as number}
                  duration={1000}
                  content="+"
                  className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
                />
                <p className="text-md mt-1 opacity-60">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Banner;

{
  /* <div className="bg-black/40 backdrop-blur-sm p-6 flex flex-col justify-center min-h-[138px]">
  <Counter
    target={3133}
    duration={4000}
    content="+"
    className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
  />
  <p className="text-md mt-1 opacity-60">Reports</p>
</div>

<div className="bg-black/40 backdrop-blur-sm p-6 flex flex-col justify-center min-h-[138px]">
  <Counter
    target={1000}
    duration={4000}
    content="+"
    className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
  />
  <p className="text-md mt-1 opacity-60">Customers</p>
</div>

<div className="bg-black/40 backdrop-blur-sm p-6 flex flex-col justify-center min-h-[138px]">
  <Counter
    target={79}
    duration={4000}
    content="+"
    className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
  />
  <p className="text-md mt-1 opacity-60">Industries</p>
</div> */
}
