import { fetchSeoData } from "@/lib/seo-data/api";
import { Children } from "@/types";
import { notFound } from "next/navigation";

interface Props {
  children: Children;
}

export async function generateMetadata() {
  const apiBody = {
    page_name: "AllMRRReport",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  // if (seoData === undefined) return;
  if (true) return;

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

function AllMCRReports(props: Props) {
  const { children } = props;

  if(true){
    notFound();
  }

  return <>{children}</>;
}

export default AllMCRReports;