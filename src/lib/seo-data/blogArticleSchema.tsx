import { SEO, seoLogo } from "@/data/seoConstants";

export function generateBlogArticleSchema(article: Record<string, string>) {
  return {
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.url || SEO.BASE_URL,
    },
    headline: article.headline,
    description: article.description,
    url: article.url || SEO.BASE_URL,
    image: {
      "@type": "ImageObject",
      url: article.image || seoLogo(),
    },
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
    },
    publisher: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
      logo: {
        "@type": "ImageObject",
        url: seoLogo(),
      },
    },
  };
}
