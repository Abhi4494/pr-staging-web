import NewsAndArticlesContainer from "@/components/ui/sections/news-article-listings/NewsAndArticlesContainer";
import { fetchSeoData } from "@/lib/seo-data/api";
import React from "react";

export async function generateMetadata() {
  const apiBody = {
    page_name: "AllNewsArticle",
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

const NewsArticleListings = () => {
  return (
    <>
      <NewsAndArticlesContainer />
    </>
  );
};

export default NewsArticleListings;
