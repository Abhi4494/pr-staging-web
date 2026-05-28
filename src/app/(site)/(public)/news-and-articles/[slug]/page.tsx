import NewsArticleDetailContainer from "@/components/ui/sections/news-article-detail/NewsArticleDetailContainer";
// import NewsArticleHashTagContainer from "@/components/ui/sections/news-article-hashtag/NewsArticleHashTagContainer";
import { Article } from "@/interfaces";
import { fetchTagsList } from "@/lib/common/api";
import { fetchNewsArticleDetail } from "@/lib/news-and-articles/api";
import { UrlParams } from "@/types";
import {
  isArrayValidAndNotEmpty,
  seoImage,
  seoImageObj,
} from "@/utils/helpers";
// import { loadIndustries } from "@/utils/api.helpers";
import { notFound } from "next/navigation";
import { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateNewsArticleSchema } from "@/lib/seo-data/newsArticleSchema";

export const revalidate = 300;

const getArticleData = cache(async (slug: string) => {
  const body = { url: slug };
  const response = await fetchNewsArticleDetail(body);
  if (response && response.statusCode === 200 && response.data) {
    return response.data as Article;
  }
  return null;
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const seoData = await getArticleData(slug);

  if (!seoData) return;

  return {
    title: seoData.MetaTitle,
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
      type: "article",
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

const NewsArticleDetail = async ({ params }: UrlParams) => {
  const { slug } = await params;

  const results = await Promise.allSettled([
    getArticleData(slug),
    fetchTagsList({ tag_for: "News" }),
  ]);

  const article = results[0].status === "fulfilled" ? results[0].value : null;

  // OLD (crashed in prod 2026-05-28): the `{ statusCode: 500, data: null }` fallback
  // only fires on promise REJECTION, but fetchTagsList swallows all errors and
  // returns `null` on failure — so tagsResponse became null and .statusCode threw
  // "Cannot read properties of null (reading 'statusCode')" on every backend hiccup.
  // const tagsResponse =
  //   results[1].status === "fulfilled"
  //     ? results[1].value
  //     : { statusCode: 500, data: null };
  //
  // const isTagResponseValid =
  //   tagsResponse.statusCode === 200 && tagsResponse.data !== undefined;
  //
  // const tagsList =
  //   isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse.data)
  //     ? tagsResponse.data
  //     : null;

  // NEW: null-guard the fulfilled value too (matches the pattern used in blog/[slug]/page.tsx)
  const tagsResponse =
    results[1].status === "fulfilled" ? results[1].value : null;
  const isTagResponseValid =
    tagsResponse &&
    tagsResponse.statusCode === 200 &&
    tagsResponse.data !== undefined;

  const tagsList =
    isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse.data)
      ? tagsResponse.data
      : null;

  if (!article) notFound();

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/news-and-articles/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "News and Articles", url: "news-and-articles" },
    { name: article.BreadCrumb || article.Title || slug, url: `${slug}` },
  ]);

  const newsArticleSchema = generateNewsArticleSchema({
    headline: article.MetaTitle || article.Title,
    description: article.MetaDescription || article.ShortDescription,
    url: pageUrl,
    image: article.BannerImage || article.CardImage || "",
    datePublished: article.PublishedDate || "",
    dateModified: article.PublishedDate || "",
  });

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", "@graph": [breadcrumbSchema, newsArticleSchema] }} />
      <NewsArticleDetailContainer {...article} tags={tagsList} />
      {/* {validTag && <NewsArticleHashTagContainer slug={slug} tag={validTag} />} */}
    </>
  );
};

export default NewsArticleDetail;
