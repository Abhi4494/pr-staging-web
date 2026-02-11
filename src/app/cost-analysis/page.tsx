"use client";
import CostAnalysisBanner from "@/components/ui/sections/cost-analysis/CostAnalysisBanner";
import CostAnalysisContainer from "@/components/ui/sections/cost-analysis/CostAnalysisContainer";
import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import { useStaticPageData } from "@/hooks/useStaticPageData";

function CostAnalysisPage() {
  const apiBody = {
    slug: "cost-analysis",
  };

  const defaultH1Text = "Cost Analysis";
  const defaultBreadCrumb = "Cost Analysis";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <>
      <CostAnalysisBanner
        h1Text={h1Text || defaultH1Text}
        breadCrumb={breadCrumb}
      />
      <SearchProvider>
        <CostAnalysisContainer />
      </SearchProvider>
    </>
  );
}

export default CostAnalysisPage;
