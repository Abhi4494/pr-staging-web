import { SEO, seoLogo } from "@/data/seoConstants";

export function generateReportSchema(report: Record<string, string>) {
  return {
    "@type": "Report",
    name: report.name,
    description: report.description,
    url: report.url || SEO.BASE_URL,
    image: report.image,
    publisher: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
      url: SEO.BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: seoLogo(),
      },
    },
    author: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
    },
    datePublished: report.datePublished,
    inLanguage: "en",
    isAccessibleForFree: false,
  };
}
