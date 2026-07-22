import { SEO, seoLogo, formatSeoDate } from "@/data/seoConstants";

interface PCRReportSchemaInput {
  name: string;
  description: string;
  url: string;
  productName: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  // Author Module wiring (2026-06-04 — PCR product pass):
  //   Optional Person `@id` refs. When the layout has resolved a non-empty
  //   list of public-profile authors (those that passed `hasPublicProfile`),
  //   it passes their JSON-LD `@id`s here so the Report's `author` becomes an
  //   array of Person references — resolved by Google against the standalone
  //   Person nodes spread into the same @graph (see `generateAuthorsPersonSchemas`).
  //   Absent / empty → falls back to the prior Organization author, so every
  //   existing caller keeps working unchanged. Mirrors `costAnalysisReportSchema`.
  authorRefs?: Array<{ id: string }>;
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
    // dateModified (2026-07-22): emitted ONLY when the caller passes a truthy
    // value — which now comes exclusively from the API's dedicated
    // `jsonDateModified` field. When absent the key is omitted entirely rather
    // than faking a modification date.
    // OLD (preserved per repo rule "never delete old code") — always emitted,
    // falling back to the CREATE/publish date, which misreported the report as
    // "modified" on its create date:
    //   dateModified: formatSeoDate(report.dateModified || report.datePublished || ""),
    ...(report.dateModified
      ? { dateModified: formatSeoDate(report.dateModified) }
      : {}),
    inLanguage: "en",
    isAccessibleForFree: false,
    about: {
      "@type": "ChemicalSubstance",
      name: report.productName,
    },
    // OLD (preserved per repo rule "never delete old code"):
    //   Always emitted Organization author. Now overridden when authorRefs
    //   are passed in so Google attributes the report to actual humans.
    // author: {
    //   "@type": "Organization",
    //   name: SEO.ORG_NAME,
    // },
    author:
      report.authorRefs && report.authorRefs.length > 0
        ? // Real authors → array of @id refs resolved against Person nodes
          // elsewhere in the @graph (see `generateAuthorsPersonSchemas`).
          report.authorRefs.map((a) => ({ "@id": a.id }))
        : // Fallback: no authors → keep prior Organization author so crawlers
          // always see SOME attribution.
          {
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
