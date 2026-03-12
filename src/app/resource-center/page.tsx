import PageContainer from "@/components/ui/sections/price-trend-coverage/PageContainer";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { pageSeoData } from "@/utils/api.helpers";

export default async function PriceTrendCoverage() {
  const apiBody = { slug: "resource-center" };
  let h1Text = "Price Trend Coverage";
  let breadCrumb = "Resource Center";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "resource-center" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <PageContainer h1Text={h1Text} breadCrumb={breadCrumb} />
    </>
  );
}
