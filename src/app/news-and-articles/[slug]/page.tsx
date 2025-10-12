import NewsArticleDetailContainer from "@/components/ui/sections/news-article-detail/NewsArticleDetailContainer";
import { Article, NewsArticle } from "@/interfaces";
import {
  fetchNewsAndArticles,
  fetchNewsArticleDetail,
} from "@/lib/news-and-articles/api";
import { UrlParams } from "@/types";
import { loadIndustries } from "@/utils/api.helpers";
import { notFound } from "next/navigation";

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

  const tags = await loadIndustries();

  if(!article) notFound();

  return (
    <>
      {article && (
        <NewsArticleDetailContainer {...article} articlesList={articlesList} tags={tags} />
      )}
    </>
  );
};

export default NewsArticleDetail;
