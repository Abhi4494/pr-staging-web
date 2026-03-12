import PageContainer from "@/components/ui/sections/explore-opportunities/PageContainer";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

export type Job = {
  id: string;
  category?: string;
  title: string;
  description: string;
  locations: string[];
  href: string;
};

async function ExploreOpportunities() {
  const apiBody = { slug: "explore-opportunities" };
  let h1Text = "Explore Opportunities";
  let breadCrumb = "Career";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Career", href: "careers" },
    { name: "Explore Opportunities", href: "explore-opportunities" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <PageContainer h1Text={h1Text} breadCrumb={breadCrumb} />
    </>
  );
}

export default ExploreOpportunities;
