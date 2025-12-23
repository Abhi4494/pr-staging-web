"use client"
import CostAnalysisBanner from "@/components/ui/sections/cost-analysis/CostAnalysisBanner";
import CostAnalysisContainer from "@/components/ui/sections/cost-analysis/CostAnalysisContainer";
import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";

function CostAnalysisPage() {
  return (
    <>
      <CostAnalysisBanner />
      <SearchProvider>
        <CostAnalysisContainer />
      </SearchProvider>
    </>
  );
}

export default CostAnalysisPage;
