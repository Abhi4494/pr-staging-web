"use client";

import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import CostAnalysisContainer from "@/components/ui/sections/cost-analysis/CostAnalysisContainer";

export default function PageContainer() {
  return (
    <SearchProvider>
      <CostAnalysisContainer />
    </SearchProvider>
  );
}
