"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import Counter from "../../common/Counter";
import { API_COUNTER_TYPE } from "@/types";
import { useStaticPageData } from "@/hooks/useStaticPageData";

type Props = {
  counterValues: API_COUNTER_TYPE;
};

const Banner = (props: Props) => {
  // Example: Replace with your actual data fetching logic
  // For demonstration, using a mock response object

  const { counterValues } = props;

  let modifiedStats: Record<string, string | number>[] = [];
  if (
    Object.keys(counterValues).length > 0 &&
    Object.values(counterValues).every((value) => !!value)
  ) {
    modifiedStats = [
      {
        id: 1,
        label: "Industries",
        count: counterValues.total_industries,
      },
      {
        id: 2,
        label: "Projects",
        count: counterValues.total_products,
      },
      {
        id: 3,
        label: "Clients",
        count: counterValues.happy_customers,
      },
      {
        id: 4,
        label: "Countries",
        count: counterValues.total_countries,
      },
    ];
  }

  const apiBody = {
    slug: "industries",
  };

  const defaultH1Text = "Industries We Cater To";
  const defaultBreadCrumb = "Industries";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <section className="mb-0 indus-banner-main bg-top-center bg-cover bg-no-repeat">
      <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Industries We Cater To"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            With over 1,000 industrial products in our database, you&apos;ll
            find detailed cost analyses tailored to your specific business
            needs. Can&apos;t find your particular product? Contact our team -
            we&apos;ll develop a custom solution to meet your exact
            requirements.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            {/* <BreadCrumb href={"/"} name="Page" /> */}
            <BreadCrumb name={breadCrumb || "Industries"} isCurrent={true} />
          </BreadCrumbs>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left text-white max-w-4xl my-4 md:my-8">
          {modifiedStats.length > 0 &&
            modifiedStats.map((item, index) => {
              return (
                <div
                  key={index}
                  className="bg-black/40 backdrop-blur-sm p-6 flex flex-col justify-center min-h-[138px]"
                >
                  <Counter
                    start={Math.floor(Number(item.count) / 2)}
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

//   const response = {
//     statusCode: 200,
//     data: {
//       total_reports: 9,
//       happy_customers: 4500,
//       total_industries: 300,
//       total_countries: 40,
//     },
//   };
