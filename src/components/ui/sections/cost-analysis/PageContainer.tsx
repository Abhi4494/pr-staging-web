"use client";

import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import CostAnalysisContainer from "@/components/ui/sections/cost-analysis/CostAnalysisContainer";

export default function PageContainer() {
  return (
    // seedSearchFromUrl: prefill the PCR search box (and pre-filter the
    // report list) from the ?search= param that the websearch "View All"
    // button appends (2026-08-13).
    <SearchProvider seedSearchFromUrl>
      <CostAnalysisContainer />
    </SearchProvider>
  );
}
