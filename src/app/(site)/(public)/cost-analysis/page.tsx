import CostAnalysisBanner from "@/components/ui/sections/cost-analysis/CostAnalysisBanner";
import PageContainer from "@/components/ui/sections/cost-analysis/PageContainer";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

async function CostAnalysisPage() {
  const apiBody = { slug: "cost-analysis" };
  let h1Text = "Cost Analysis";
  let breadCrumb = "Cost Analysis";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "cost-analysis" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <CostAnalysisBanner
        h1Text={h1Text}
        breadCrumb={breadCrumb}
      />
      <PageContainer />
    </>
  );
}

export default CostAnalysisPage;
