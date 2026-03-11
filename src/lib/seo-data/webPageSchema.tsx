import { SEO } from "@/data/seoConstants";

export function generateWebPageSchema(page: Record<string, string>) {
  return {
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: page.url || SEO.BASE_URL,
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      name: SEO.ORG_NAME,
      url: SEO.BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
    },
  };
}
