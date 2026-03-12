import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import PCRReportsContainer from "@/components/ui/sections/pcr-reports-search/PCRReportsContainer";
import PCRSearchBanner from "@/components/ui/sections/pcr-reports-search/PCRSearchBanner";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { pageSeoData } from "@/utils/api.helpers";

export default async function PCRSearchReport() {
  const apiBody = { slug: "search" };
  let breadCrumb = "Search";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "search" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <PCRSearchBanner />
      <SearchProvider>
        <PCRReportsContainer slug="" />
      </SearchProvider>
    </>
  );
}
