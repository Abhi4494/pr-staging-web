import { fetchSeoData } from "@/lib/seo-data/api";
import ErrorSec from "./error-404/page";

async function NotFound() {

  return (
    <>
      <ErrorSec />
    </>
  );
}

export default NotFound;


export async function generateMetadata() {
  const apiBody = {
    page_name: "PageNotFound",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle || "Page Not Found",
    description: seoData.MetaDescription || "Page Not Found",
    alternates: {
      canonical: seoData.CanonicalUrl || "/pagenotfound",
    },
    keywords: seoData.MetaKeywords || "Page Not Found",
    robots: {
      index: seoData.IsIndex !== undefined ? !!seoData.IsIndex : true,
      follow: seoData.IsFollow !== undefined ? !!seoData.IsFollow : true,
    },
    other: {
      "meta-tags": seoData.MetaTags || null,
      breadcrumb: seoData.BreadCrumb || "Page Not Found",
    },
  };
}
