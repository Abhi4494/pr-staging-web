import { SEO, seoLicense } from "@/data/seoConstants";

export function generatePriceTrendDatasetSchema(dataset: {
  name: string;
  description: string;
  url?: string;
  keywords?: string[];
  spatialCoverage?: string[];
  variableMeasured?: string;
}) {
  return {
    "@type": "Dataset",
    name: dataset.name,
    description: dataset.description,
    url: dataset.url || SEO.BASE_URL,
    keywords: dataset.keywords || [],
    temporalCoverage: "2014/..",
    ...(dataset.spatialCoverage
      ? { spatialCoverage: dataset.spatialCoverage }
      : {}),
    variableMeasured: dataset.variableMeasured || `${dataset.name} (USD/MT)`,
    creator: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
      url: SEO.BASE_URL,
    },
    provider: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
    },
    isAccessibleForFree: false,
    license: seoLicense(),
  };
}
