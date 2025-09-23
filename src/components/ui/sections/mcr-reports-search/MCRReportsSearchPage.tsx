"use client";
import React from "react";
import MCRSearchBanner from "./MCRSearchBanner";
import { SearchProvider } from "../../common/new_context_providers/SearchContext";
import MCRReportsContainer from "./MCRReportsContainer";

type Props = {
//   children: React.ReactNode;
  slug: string;
};

export default function MCRSearchReportsPage({ slug }: Props) {
  if (false) console.log(slug,"d");
  return (
    <>
      <MCRSearchBanner />
      <SearchProvider>
        <MCRReportsContainer slug={slug} />
      </SearchProvider>
    </>
  );
}
