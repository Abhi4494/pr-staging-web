import { SEO, seoLogo, formatSeoDate } from "@/data/seoConstants";

interface ReportSchemaInput {
  name: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  // Author Module (2026-04-25) — OPTIONAL list of Person `@id` refs to
  // attribute authorship to. When provided, overrides the default
  // Organization author with an array of Person references. The Person
  // nodes themselves should be emitted as standalone @graph entries via
  // `generateAuthorPersonSchema` (see `src/lib/seo-data/authorSchema.tsx`).
  // Backwards-compatible: callers that don't pass this still get the
  // Organization author, so existing surfaces (PCR, etc.) are unaffected.
  authorRefs?: Array<{ id: string }>;
}

export function generateReportSchema(report: ReportSchemaInput) {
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
          // point at the Person nodes elsewhere in the @graph. Google
          // resolves @id references within a single JSON-LD payload, so
          // the Person nodes (with full name, sameAs, jobTitle) get
          // attributed as the authors of this report.
          report.authorRefs.map((a) => ({ "@id": a.id }))
        : // Fallback: no authors passed → keep prior Organization author.
          // This preserves behavior for any future caller that hasn't been
          // wired to the Author Module yet.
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
