"use client";
import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import PartofourTeam from "@/components/ui/sections/career/PartofourTeam";
import Contact from "@/components/ui/sections/contact-us/Contact";
import Banner from "@/components/ui/sections/explore-opportunities/Banner";
import Jobfilter from "@/components/ui/sections/explore-opportunities/Jobfilter";
import { useStaticPageData } from "@/hooks/useStaticPageData";
import { handleScrollIntoView } from "@/utils/helpers";
import React from "react";

export type Job = {
  id: string;
  category?: string;
  title: string;
  description: string;
  locations: string[]; // e.g. ["Delhi NCR", "Remote"]
  href: string;
};

const ExploreOpportunities = () => {
  const jobCardsRef = React.useRef<HTMLDivElement | null>(null);
  // const [jobList, setJobList] = React.useState();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    handleScrollIntoView<HTMLDivElement>(
      jobCardsRef,
      "start",
      "smooth",
      "start",
    );
  }

  const apiBody = {
    slug: "explore-opportunities",
  };

  const defaultH1Text = "Explore Opportunities";
  const defaultBreadCrumb = "Career";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );
  return (
    <>
      <SearchProvider>
        <div>
          <Banner
            h1Text={h1Text || defaultH1Text}
            breadCrumb={breadCrumb}
            handleSubmit={handleSubmit}
          />
          <Jobfilter
            // jobs={jobs}
            ref={jobCardsRef}
          />
          <PartofourTeam />
          <Contact />
        </div>
      </SearchProvider>
    </>
  );
};

export default ExploreOpportunities;

// const jobs: Job[] = [
//   {
//     id: "1",
//     // category: "Market Research and Analytics",
//     title: "Pricing Analyst",
//     description:
//       "Build and maintain dynamic cost models for a wide range of commodities and feedstocks. You will conduct primary and secondary research to gather critical market intelligence, analyse pricing data, and generate actionable insights.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "2",
//     // category: "Market Research and Analytics",
//     title: "Senior Pricing Analyst",
//     description:
//       "Drive profitability by architecting advanced cost models for complex commodities and feedstocks. Spearhead market intelligence initiatives through primary and secondary research, uncover strategic insights through deep pricing analysis, and implement data-driven pricing strategies that deliver measurable business impact.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "3",
//     // category: "Market Research and Analytics",
//     title: "Content writer",
//     description:
//       "As a Content Writer, you'll craft diverse formats—from pricing articles and newsletters to blogs and in-depth reports. Your most critical asset? A versatile and adaptable writing style, paired with a genuine curiosity to master new subjects and formats. A strong scientific background is essential, providing the foundational knowledge necessary for success in this role.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "4",
//     // category: "Market Research and Analytics",
//     title: "Sr. Content Writer",
//     description:
//       "Suited for content creators with a demonstrated experience in market research, business insights, and market intelligence content, but we don’t limit you to this! Content writers with full-time work experience of more than 2 years and a science background in their graduation are welcome!",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "5",
//     // category: "Market Research and Analytics",
//     title: "Business Analyst",
//     description:
//       "Develop comprehensive production cost reports and dynamic price trend dashboards through detailed analysis of manufacturing data, feedstock markets, and pricing dynamics to enable data-driven operational decisions and strategic planning.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
//   {
//     id: "6",
//     // category: "Market Research and Analytics",
//     title: "Senior Business Analyst",
//     description:
//       "Drive strategic insights by conducting rigorous primary and secondary research to collect critical market and operational data. This role focuses on synthesizing this intelligence through in-depth price trend analysis, cost model development, and detailed assessment of feedstock variables, manufacturing reports, and pricing dynamics. The position will further leverage comprehensive expenditure analysis to produce actionable, data-backed recommendations that directly enhance operational and financial outcomes for key stakeholders.",
//     locations: ["Noida", "In Office"],
//     href: "/jobs/pricing-analyst",
//   },
// ];
