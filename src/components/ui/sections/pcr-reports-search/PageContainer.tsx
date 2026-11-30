"use client";

import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import PCRReportsContainer from "@/components/ui/sections/pcr-reports-search/PCRReportsContainer";
import PCRSearchBanner from "@/components/ui/sections/pcr-reports-search/PCRSearchBanner";

export default function PageContainer() {
  return (
    <>
      <PCRSearchBanner />
      <SearchProvider>
        <PCRReportsContainer slug="" />
      </SearchProvider>
    </>
  );
}
