import { SEO, seoLogo, formatSeoDate } from "@/data/seoConstants";

interface NewsArticleSchemaInput {
  headline: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  // Author Module (2026-06-19) — OPTIONAL list of Person `@id` refs to
  // attribute authorship to. When provided, overrides the default
  // Organization author with an array of Person references. The Person
  // nodes themselves are emitted as standalone @graph entries via
  // `generateAuthorsPersonSchemas` (see `src/lib/seo-data/authorSchema.tsx`).
  // Backwards-compatible: callers that don't pass this still get the
  // Organization author, so any other news surface is unaffected. Mirrors
  // the same param on `reportSchema` / `costAnalysisReportSchema`.
  authorRefs?: Array<{ id: string }>;
}

export function generateNewsArticleSchema(article: NewsArticleSchemaInput) {
  const pageUrl = article.url || SEO.BASE_URL;

  return {
    "@type": "NewsArticle",
    "@id": `${pageUrl}#article`,
    headline: article.headline,
    description: article.description,
    url: pageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    image: {
      "@type": "ImageObject",
      url: article.image || seoLogo(),
    },
    datePublished: formatSeoDate(article.datePublished || ""),
    // dateModified (2026-07-22): emitted ONLY when the caller passes a truthy
    // value — which now comes exclusively from the API's dedicated
    // `jsonDateModified` field. When absent the key is omitted entirely rather
    // than faking a modification date.
    // OLD (preserved per repo rule "never delete old code") — always emitted,
    // falling back to the PUBLISH date, which misreported the article as
    // "modified" on its publish date:
    //   dateModified: formatSeoDate(article.dateModified || article.datePublished || ""),
    ...(article.dateModified
      ? { dateModified: formatSeoDate(article.dateModified) }
      : {}),
    inLanguage: "en",
    // OLD (preserved per repo rule "never delete old code") — always emitted
    // an Organization author. Now overridden when real-author `authorRefs` are
    // passed in so Google attributes the article to actual humans (E-E-A-T).
    // author: {
    //   "@type": "Organization",
    //   name: SEO.ORG_NAME,
    //   url: SEO.BASE_URL,
    // },
    author:
      article.authorRefs && article.authorRefs.length > 0
        ? // Real authors → array of @id refs resolved against the Person nodes
          // spread into the same @graph. Same shape as reportSchema's author.
          article.authorRefs.map((a) => ({ "@id": a.id }))
        : // Fallback: no qualifying authors → keep the prior Organization author
          // so existing behaviour is byte-identical when none are passed.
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
        width: 600,
        height: 60,
      },
    },
  };
}
