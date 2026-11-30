"use client";
import React from "react";
import MCRSearchBanner from "./MCRSearchBanner";
import { SearchProvider } from "../../common/new_context_providers/SearchContext";
import MCRReportsContainer from "./MCRReportsContainer";
import { useStaticPageData } from "@/hooks/useStaticPageData";

type Props = {
  //   children: React.ReactNode;
  slug: string;
};

export default function MCRSearchReportsPage({ slug }: Props) {
  if (false) console.log(slug, "d");

  const apiBody = {
    slug: "mrrsearch",
  };

  const defaultH1Text = "Reports & Tools";
  const defaultBreadCrumb = "Reports & Tools";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <>
      <MCRSearchBanner
        h1Text={h1Text || defaultH1Text}
        breadCrumb={breadCrumb}
      />
      <SearchProvider>
        <MCRReportsContainer slug={slug} />
      </SearchProvider>
    </>
  );
}
