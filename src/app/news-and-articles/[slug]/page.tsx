import NewsArticleDetailContainer from "@/components/ui/sections/news-article-detail/NewsArticleDetailContainer";
// import NewsArticleHashTagContainer from "@/components/ui/sections/news-article-hashtag/NewsArticleHashTagContainer";
import { Article, Category } from "@/interfaces";
import { fetchCategories, fetchTagsList } from "@/lib/common/api";
import { fetchNewsArticleDetail } from "@/lib/news-and-articles/api";
import { UrlParams } from "@/types";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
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

  const tagsResponse = await fetchCategories();
  const tagsResponse2 = await fetchTagsList({
    tag_for: "News", // Blog or News
  });

  const isTagResponseValid =
    tagsResponse2.statusCode === 200 && tagsResponse2.data !== undefined;

  const tagsList =
    isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse2.data)
      ? tagsResponse2.data
      : null;

  const tags = !!tagsResponse.data ? tagsResponse.data : null;

  const validTag =
    tags.length > 0 ? tags.find((d: Category) => d.Url === slug) : null;

  if (!(!!article || !!validTag)) notFound();

  return (
    <>
      {article && <NewsArticleDetailContainer {...article} tags={tagsList} />}
      {/* {validTag && <NewsArticleHashTagContainer slug={slug} tag={validTag} />} */}
    </>
  );
};

export default NewsArticleDetail;
