import { SEO, seoLogo } from "@/data/seoConstants";

export function generateCostAnalysisReportSchema(report: Record<string, string>) {
  return {
    "@type": "Report",
    name: report.name,
    description: report.description,
    url: report.url || SEO.BASE_URL,
    image: report.image || seoLogo(),
    author: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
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
    about: {
      "@type": "ChemicalSubstance",
      name: report.productName,
    },
    ...(report.location
      ? {
          locationCreated: {
            "@type": "Place",
            name: report.location,
          },
        }
      : {}),
    inLanguage: "en",
    isAccessibleForFree: false,
  };
}
