import { SEO, seoLogo, formatSeoDate } from "@/data/seoConstants";

interface PCRReportSchemaInput {
  name: string;
  description: string;
  url: string;
  productName: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}

export function generatePCRReportSchema(report: PCRReportSchemaInput) {
  const pageUrl = report.url || SEO.BASE_URL;

  return {
    "@type": "Report",
    "@id": `${pageUrl}#report`,
    name: report.name,
    description: report.description,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    image: report.image || seoLogo(),
    datePublished: formatSeoDate(report.datePublished || ""),
    dateModified: formatSeoDate(report.dateModified || report.datePublished || ""),
    inLanguage: "en",
    isAccessibleForFree: false,
    about: {
      "@type": "ChemicalSubstance",
      name: report.productName,
    },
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
  };
}
