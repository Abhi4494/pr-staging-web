import { fetchSeoData } from "@/lib/seo-data/api";
import { Children } from "@/types";

interface Props {
  children: Children;
}

export async function generateMetadata() {
  const apiBody = {
    page_name: "ProductionCostReportStore",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle || "Procurement Resource",
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
    },
    keywords: seoData.MetaKeywords,
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
  };
}

function PCRLandingPageLayout(props: Props) {
  const { children } = props;

  return <>{children}</>;
}

export default PCRLandingPageLayout;