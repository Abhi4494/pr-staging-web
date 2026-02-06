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
  const tagsResponse =
    results[1].status === "fulfilled"
      ? results[1].value
      : { statusCode: 500, data: null };

  const isTagResponseValid =
    tagsResponse.statusCode === 200 && tagsResponse.data !== undefined;

  const tagsList =
    isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse.data)
      ? tagsResponse.data
      : null;

  if (!article) notFound();

  return (
    <>
      <NewsArticleDetailContainer {...article} tags={tagsList} />
      {/* {validTag && <NewsArticleHashTagContainer slug={slug} tag={validTag} />} */}
    </>
  );
};

export default NewsArticleDetail;
