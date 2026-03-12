import { SEO, seoLogo, formatSeoDate } from "@/data/seoConstants";

interface NewsArticleSchemaInput {
  headline: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}

export function generateNewsArticleSchema(article: NewsArticleSchemaInput) {
  const pageUrl = article.url || SEO.BASE_URL;

  return {
    "@type": "NewsArticle",
    "@id": `${pageUrl}#article`,
    headline: article.headline,
    description: article.description,
    url: pageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    image: {
      "@type": "ImageObject",
      url: article.image || seoLogo(),
    },
    datePublished: formatSeoDate(article.datePublished || ""),
    dateModified: formatSeoDate(article.dateModified || article.datePublished || ""),
    inLanguage: "en",
    author: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
      url: SEO.BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
      url: SEO.BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: seoLogo(),
        width: 600,
        height: 60,
      },
    },
  };
}
