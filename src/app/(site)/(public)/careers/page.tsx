import Banner from "@/components/ui/sections/career/Banner";
import GrowwithUs from "@/components/ui/sections/career/GrowwithUs";
import Overview from "@/components/ui/sections/career/Overview";
import PartofourTeam from "@/components/ui/sections/career/PartofourTeam";
import React from "react";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

const Careers = async () => {
  const apiBody = { slug: "careers" };
  let h1Text = "Discover Your Potential";
  let breadCrumb = "Career";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, url: "careers" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <div>
        <Banner h1Text={h1Text} breadCrumb={breadCrumb} />
        <Overview />

        <section className="w-full md:pb-[30px] pb-[20px]">
          <div className="text-center pt-10 pb-6">
            <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1">
              Grow With Us
            </h2>
          </div>
          <GrowwithUs />
        </section>

        <PartofourTeam />
      </div>
    </>
  );
};

export default Careers;
