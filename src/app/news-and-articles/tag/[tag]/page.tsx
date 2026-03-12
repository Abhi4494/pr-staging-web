import NewsArticleHashTagContainer from "@/components/ui/sections/news-article-hashtag/NewsArticleHashTagContainer";
import { fetchNewsTagDetail } from "@/lib/common/api";
import { ApiBody, ApiParams, UrlParams } from "@/types";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { notFound } from "next/navigation";
import { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

const pageData = cache(async (body: ApiBody, params?: ApiParams) => {
  try {
    const response = await fetchNewsTagDetail(body, params);
    const isErrorCase =
      response === null || response?.statusCode !== 200 || !response?.data;

    if (isErrorCase) {
      return null;
    }

    return { data: response.data, totalArticles: response.totalItems };
  } catch (err) {
    console.log(err);
    return null;
  }
});

export async function generateMetadata({ params }: UrlParams<"tag">) {
  const { tag } = await params;

  const resp = await pageData({ TagUrl: tag }, { page: 1, limit: 1 });

  const seoData = resp ? resp.data : undefined;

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

async function NewsHashTagPage({ params }: UrlParams<"tag">) {
  const { tag } = await params;

  const tagDetailResponse = await pageData(
    { TagUrl: tag },
    { page: 1, limit: 1 },
  );

  if (tagDetailResponse === null) notFound();
  const { data, totalArticles } = tagDetailResponse;

  const hashTag = {
    id: data.id,
    name: data.TagName,
    breadcrumb: data.BreadCrumb,
    url: data.TagUrl,
    description: data.ShortDescription,
    totalArticles,
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "News and Articles", url: "news-and-articles" },
    { name: data.TagName, url: `${tag}` },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <div>
        {true && (
          <NewsArticleHashTagContainer
            slug={tag}
            hashTag={hashTag}
            totalArticles={totalArticles}
          />
        )}
      </div>
    </>
  );
}

export default NewsHashTagPage;
