import CategoryCompassPageContainer from "@/components/ui/sections/category-compass/PageContainer";
import { fetchSeoData } from "@/lib/seo-data/api";

export async function generateMetadata() {
  const apiBody = {
    slug: "category-compass",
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

function CategoryCompassPage() {
  return (
    <>
      <CategoryCompassPageContainer />
    </>
  );
}

export default CategoryCompassPage;
