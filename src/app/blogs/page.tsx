import { cache } from "react";
import { fetchBlogsList } from "@/lib/blog-listings/api";
import { fetchSeoData } from "@/lib/seo-data/api";
import { convertDataToBlogList, seoImage, seoImageObj } from "@/utils/helpers";
import BlogListClient from "@/components/ui/sections/blog-listings/BlogListClient";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

export type BlogContent = {
  id: number;
  headline: string;
  content: string;
  date: string;
  blogBgImage: string;
  Url: string;
  categoryName?: string;
};

export const revalidate = 300; // ISR: revalidate every 5 minutes

// Cached so generateMetadata + page component share one API call
const getCachedSeoData = cache(async () => {
  return fetchSeoData({ slug: "blogs" });
});

export async function generateMetadata() {
  const response = await getCachedSeoData();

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

export default async function BlogListing() {
  const [seoResponse, blogsResponse] = await Promise.allSettled([
    getCachedSeoData(),
    fetchBlogsList({ page: 1, limit: 3, search_text: "" }),
  ]);

  // Extract SEO h1 and breadcrumb
  const seoData =
    seoResponse.status === "fulfilled" &&
    seoResponse.value?.statusCode === 200
      ? seoResponse.value.data
      : null;

  const h1Text = seoData?.page_name || "Blogs";
  const breadCrumb = seoData?.BreadCrumb || "Blogs";

  // Extract carousel blogs
  const blogsRes =
    blogsResponse.status === "fulfilled" ? blogsResponse.value : null;
  const latestBlogs: BlogContent[] =
    blogsRes?.statusCode === 200 ? convertDataToBlogList(blogsRes.data) : [];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: breadCrumb, url: "blogs" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <BlogListClient
        latestBlogs={latestBlogs}
        h1Text={h1Text}
        breadCrumb={breadCrumb}
      />
    </>
  );
}
