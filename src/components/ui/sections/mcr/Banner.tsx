import { BreadCrumbProps } from "@/types";
import Counter from "../../common/Counter";
import Banner from "@/components/ui/common/CustomBanner";
import React from "react";
import { fetchCounterValues } from "@/lib/common/api";
import { pageH1Text } from "@/utils/api.helpers";

type Props = {
  content?: {
    h1: string;
    para: string;
  }; // Adjust type as needed
  breadCrumbsList: BreadCrumbProps[];
  stats: string[];
};

async function MCRBanner({ content, breadCrumbsList, stats }: Props) {
  if (false) console.log(stats);
  const apiBody = {
    slug: "manufacturing-plant-project-report",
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
        count: data.total_mrr_reports,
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

  return (
    <>
      <Banner
        sectionClassName="mcr-banner-gradient lg:bg-[url(/mcr-images/banner.webp)] bg-no-repeat bg-cover text-white"
        h1text={h1Text || content?.h1}
        paraText={content?.para}
        breadcrumbsList={breadCrumbsList}
        paraclassName="text-gray-5"
        leftColProps={{ xs: 12, lg: 9, xl: 6 }}
      >
        {typeof response !== "string" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left text-white max-w-4xl mt-4 md:mt-8">
            {modifiedStats.map((item, index) => (
              <div
                key={index}
                className="bg-black-1/50 p-6 flex flex-col justify-center min-h-[138px]"
              >
                <Counter
                  // target={index === 0 ? 3133 : index === 1 ? 1000 : 79}
                  target={item.count as number}
                  duration={1000}
                  content="+"
                  className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
                />
                <p className="mt-1 opacity-60">{item.label}</p>
              </div>
            ))}
          </div>
        )}
      </Banner>
    </>
  );
}

export default MCRBanner;
