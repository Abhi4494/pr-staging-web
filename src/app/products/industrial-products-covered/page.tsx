import PageContainer from "@/components/ui/sections/industrial-products-covered/PageContainer";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { pageSeoData } from "@/utils/api.helpers";

export default async function IndustrialProductsCovered() {
  const apiBody = { slug: "products/industrial-products-covered" };
  let h1Text = "Industrial Products Covered";
  let breadCrumb = "Industrial Products Covered";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Reports", href: "production-cost-report-store" },
    { name: breadCrumb, href: "products/industrial-products-covered" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <PageContainer h1Text={h1Text} breadCrumb={breadCrumb} />
    </>
  );
}
