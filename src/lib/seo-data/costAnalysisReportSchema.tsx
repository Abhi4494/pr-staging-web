import { SEO, seoLogo } from "@/data/seoConstants";

// Author Module wiring (2026-04-27):
//   `authorRefs` is the same optional escape hatch we added to
//   `reportSchema.tsx` for MCR. When the PCR layout has resolved a non-empty
//   list of public-profile authors, it passes their JSON-LD `@id` refs in
//   here so the Report's `author` field becomes an array of Person
//   references (resolved by Google against the standalone Person nodes
//   spread into the same @graph). When absent → falls back to the prior
//   Organization author (so any caller not yet wired to the Author Module
//   keeps working unchanged).
//
// Why a dedicated input type now:
//   The previous signature was `Record<string, string>`, which prevented
//   typing `authorRefs` as `Array<{ id: string }>`. Promoting to an
//   explicit interface mirrors `reportSchema.tsx` and is the only sane way
//   to add a non-string optional field.
interface CostAnalysisReportSchemaInput {
  name: string;
  description: string;
  url: string;
  image?: string;
  productName: string;
  location?: string;
  // Optional Person `@id` refs — see Author Module note above.
  authorRefs?: Array<{ id: string }>;
}

export function generateCostAnalysisReportSchema(
  report: CostAnalysisReportSchemaInput,
) {
  return {
    "@type": "Report",
    name: report.name,
    description: report.description,
    url: report.url || SEO.BASE_URL,
    image: report.image || seoLogo(),
    // OLD (preserved per memory rule "never delete old code"):
    //   Always emitted Organization author. Now overridden when authorRefs
    //   are passed in so Google attributes the report to actual humans.
    // author: {
    //   "@type": "Organization",
    //   name: SEO.ORG_NAME,
    // },
    author:
      report.authorRefs && report.authorRefs.length > 0
        ? // When real authors exist, emit an array of @id references that
          // resolve against Person nodes elsewhere in the @graph (see
          // `generateAuthorsPersonSchemas` in `authorSchema.tsx`).
          report.authorRefs.map((a) => ({ "@id": a.id }))
        : // Fallback: no authors → keep prior Organization author so
          // crawlers always see SOME attribution.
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
