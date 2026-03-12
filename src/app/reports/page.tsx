import PageContainer from "@/components/ui/sections/mcr-reports/PageContainer";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { pageSeoData } from "@/utils/api.helpers";

async function MCRReports() {
  const apiBody = { slug: "reports" };
  let h1Text = "Reports";
  let breadCrumb = "Reports";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "reports" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <PageContainer h1Text={h1Text} breadCrumb={breadCrumb} />
    </>
  );
}

export default MCRReports;
