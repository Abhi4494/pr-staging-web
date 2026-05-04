import MCRSearchReportsPage from "@/components/ui/sections/mcr-reports-search/MCRReportsSearchPage";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { pageSeoData } from "@/utils/api.helpers";

async function MCRReportsSearch() {
  const apiBody = { slug: "mrrsearch" };
  let breadCrumb = "Search";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "mrrsearch" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <MCRSearchReportsPage slug={""} />
    </>
  );
}

export default MCRReportsSearch;
