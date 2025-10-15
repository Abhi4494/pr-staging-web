import NewsArticleDetailContainer from "@/components/ui/sections/news-article-detail/NewsArticleDetailContainer";
import NewsArticleHashTagContainer from "@/components/ui/sections/news-article-hashtag/NewsArticleHashTagContainer";
import { Article, Category, NewsArticle } from "@/interfaces";
import { fetchCategories } from "@/lib/common/api";
import {
  fetchNewsAndArticles,
  fetchNewsArticleDetail,
} from "@/lib/news-and-articles/api";
import { UrlParams } from "@/types";
// import { loadIndustries } from "@/utils/api.helpers";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const body = {
    url: slug,
  };
  // const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  const response = await fetchNewsArticleDetail(body);

  // const { price_trend_seo_data: seoData } = response.data;
  const seoData = response.data;

  if (seoData === undefined) return;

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
  };
}

const NewsArticleDetail = async ({ params }: UrlParams) => {
  const { slug } = await params;

  const body = {
    url: slug,
  };

  let article: Article | undefined = undefined;
  const response = await fetchNewsArticleDetail(body);
  if (response && response.statusCode === 200 && response.data) {
    article = response.data as Article;
  }

  const apiParams = {
    page: 1,
    limit: 5,
  };

  const articlesList: NewsArticle[] = [];
  const resp = await fetchNewsAndArticles(undefined, apiParams);
  if (resp && resp.statusCode === 200 && resp.data) {
    articlesList.push(...resp.data);
  }

  const tagsResponse = await fetchCategories();

  const tags = !!tagsResponse.data ? tagsResponse.data : null;

  const validTag =
    tags.length > 0 ? tags.find((d: Category) => d.Url === slug) : null;

  if (!(!!article || !!validTag)) notFound();

  return (
    <>
      {article && (
        <NewsArticleDetailContainer
          {...article}
          articlesList={articlesList}
          tags={tags}
        />
      )}
      {validTag && <NewsArticleHashTagContainer slug={slug} tag={validTag} />}
    </>
  );
};

export default NewsArticleDetail;
