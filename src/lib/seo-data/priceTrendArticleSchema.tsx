import { SEO, seoLogo, formatSeoDate } from "@/data/seoConstants";

// Author Module wiring (2026-06-17):
//   `authorRefs` is the same optional escape hatch already wired into
//   `reportSchema.tsx` (MCR), `costAnalysisReportSchema.tsx` (PCR report)
//   and `pcrReportSchema.tsx` (PCR product). When the resource-center (PT)
//   page has resolved a non-empty list of public-profile authors, it passes
//   their JSON-LD `@id` refs in here so the Article's `author` field becomes
//   an array of Person references (resolved by Google against the standalone
//   Person nodes spread into the same @graph via `generateAuthorsPersonSchemas`).
//   When absent → falls back to the prior Organization author so any caller
//   not yet wired to the Author Module (e.g. the /price-trends/[slug] clean
//   route) keeps working byte-identically.
//
// Why a dedicated input type now:
//   The previous signature was `Record<string, string>`, which can't type
//   `authorRefs` as `Array<{ id: string }>`. Promoting to an explicit
//   interface mirrors the other three RD-page schema generators and is the
//   only sane way to add a non-string optional field. All string fields stay
//   optional so the existing object-literal callers compile unchanged.
interface PriceTrendArticleSchemaInput {
  headline?: string;
  description?: string;
  url?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  // Optional Person `@id` refs — see Author Module note above.
  authorRefs?: Array<{ id: string }>;
}

export function generatePriceTrendArticleSchema(
  article: PriceTrendArticleSchemaInput,
) {
  return {
    "@type": "Article",
    "@id": `${(article.url || SEO.BASE_URL)}#article`,
    headline: article.headline,
    description: article.description,
    url: article.url || SEO.BASE_URL,
    image: article.image || seoLogo(),
    datePublished: formatSeoDate(article.datePublished || ""),
    // dateModified (2026-07-22): emitted ONLY when the caller passes a truthy
    // value — which now comes exclusively from the API's dedicated
    // `jsonDateModified` field. When absent the key is omitted entirely.
    // OLD (preserved per repo rule "never delete old code") — always emitted
    // (this page correctly sourced it from ModifiedDate, but is now unified onto
    // jsonDateModified with the other RD pages):
    //   dateModified: formatSeoDate(article.dateModified || ""),
    ...(article.dateModified
      ? { dateModified: formatSeoDate(article.dateModified) }
      : {}),
    // OLD (preserved per memory rule "never delete old code"):
    //   Always emitted Organization author. Now overridden when authorRefs
    //   are passed in so Google attributes the article to actual humans.
    // author: {
    //   "@type": "Organization",
    //   name: SEO.ORG_NAME,
    //   url: SEO.BASE_URL,
    // },
    author:
      article.authorRefs && article.authorRefs.length > 0
        ? // Real authors → emit an array of @id references resolved against
          // the Person nodes elsewhere in the @graph.
          article.authorRefs.map((a) => ({ "@id": a.id }))
        : // Fallback: no authors → keep prior Organization author so crawlers
          // always see SOME attribution.
          {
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
