"use client";
import React from "react";
import MCRSearchBanner from "./MCRSearchBanner";
import { SearchProvider } from "../../common/new_context_providers/SearchContext";
import MCRReportsContainer from "./MCRReportsContainer";
import { usePageH1Text } from "@/hooks/usePageH1Text";

type Props = {
//   children: React.ReactNode;
  slug: string;
};

export default function MCRSearchReportsPage({ slug }: Props) {
  if (false) console.log(slug,"d");

      const apiBody = {
        slug: "mrrsearch",
      };
    
      const defaultH1Text = "Reports & Tools";
    
      const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  return (
    <>
      <MCRSearchBanner h1Text={h1Text || defaultH1Text} />
      <SearchProvider>
        <MCRReportsContainer slug={slug} />
      </SearchProvider>
    </>
  );
}
