import CategoryCompassPageContainer from "@/components/ui/sections/category-compass/PageContainer";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { fetchCategories } from "@/lib/common/api";
import { Category } from "@/interfaces";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "category-compass",
  };

  const response = await pageSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (!seoData) return;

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
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      url: seoData.CanonicalUrl,
      siteName: "Procurement Resource",
      type: "website",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

async function CategoryCompassPage() {
  const apiBody = { slug: "category-compass" };
  let h1Text = "Category Compass";
  let breadCrumb = "Category Compass";

  const [seoResp, categoriesResp] = await Promise.allSettled([
    pageSeoData(apiBody),
    fetchCategories(),
  ]);

  if (seoResp.status === "fulfilled" && seoResp.value && seoResp.value?.statusCode === 200 && seoResp.value.data) {
    h1Text = seoResp.value.data.page_name || h1Text;
    breadCrumb = seoResp.value.data.BreadCrumb || breadCrumb;
  }

  const carouselData =
    categoriesResp.status === "fulfilled" &&
    categoriesResp.value?.data &&
    Array.isArray(categoriesResp.value.data)
      ? (categoriesResp.value.data as Category[]).map((category) => ({
          id: Number(category.CategoryId),
          type: "card",
          imageUrl: category.CategoryImage,
          altText: category.CategoryName,
          text: category.CategoryName,
        }))
      : [];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Service", href: "service" },
    { name: breadCrumb, href: "category-compass" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <CategoryCompassPageContainer h1Text={h1Text} breadCrumb={breadCrumb} carouselData={carouselData} />
    </>
  );
}

export default CategoryCompassPage;
