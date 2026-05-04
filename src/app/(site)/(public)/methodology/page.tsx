import MethodologyContainer from "@/components/ui/sections/methodology/MethodologyContainer";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

async function MethodologyPage() {
  const apiBody = { slug: "methodology" };
  let h1Text = "Methodology";
  let breadCrumb = "Methodology";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, href: "methodology" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <MethodologyContainer h1Text={h1Text} breadCrumb={breadCrumb} />
    </>
  );
}

export default MethodologyPage;
