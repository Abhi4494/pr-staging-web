"use client";
import CostAnalysisBanner from "@/components/ui/sections/cost-analysis/CostAnalysisBanner";
import CostAnalysisContainer from "@/components/ui/sections/cost-analysis/CostAnalysisContainer";
import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import { usePageH1Text } from "@/hooks/usePageH1Text";

function CostAnalysisPage() {
  const apiBody = {
    slug: "cost-analysis",
  };

  const defaultH1Text = "Cost Analysis";

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  return (
    <>
      <CostAnalysisBanner h1Text={h1Text || defaultH1Text} />
      <SearchProvider>
        <CostAnalysisContainer />
      </SearchProvider>
    </>
  );
}

export default CostAnalysisPage;
