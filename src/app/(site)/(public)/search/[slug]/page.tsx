"use client";

import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import PCRReportsContainer from "@/components/ui/sections/pcr-reports-search/PCRReportsContainer";
import PCRSearchBanner from "@/components/ui/sections/pcr-reports-search/PCRSearchBanner";
import { UrlParams } from "@/types";
import React from "react";

export default function PCRSearchReport({ params }: UrlParams) {
  const slug = React.use(params);

  return (
    <>
      <PCRSearchBanner />
      <SearchProvider>
        <PCRReportsContainer {...slug} />
      </SearchProvider>
    </>
  );
}
