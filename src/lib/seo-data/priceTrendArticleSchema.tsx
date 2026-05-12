import { SEO, seoLogo, formatSeoDate } from "@/data/seoConstants";

export function generatePriceTrendArticleSchema(article: Record<string, string>) {
  return {
    "@type": "Article",
    "@id": `${(article.url || SEO.BASE_URL)}#article`,
    headline: article.headline,
    description: article.description,
    url: article.url || SEO.BASE_URL,
    image: article.image || seoLogo(),
    datePublished: formatSeoDate(article.datePublished || ""),
    dateModified: formatSeoDate(article.dateModified || ""),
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
      },
    },
  };
}
