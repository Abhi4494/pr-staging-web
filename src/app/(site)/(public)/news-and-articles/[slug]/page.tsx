import NewsArticleDetailContainer from "@/components/ui/sections/news-article-detail/NewsArticleDetailContainer";
// import NewsArticleHashTagContainer from "@/components/ui/sections/news-article-hashtag/NewsArticleHashTagContainer";
import { Article } from "@/interfaces";
import { fetchTagsList } from "@/lib/common/api";
import { fetchNewsArticleDetail } from "@/lib/news-and-articles/api";
import { UrlParams } from "@/types";
import {
  isArrayValidAndNotEmpty,
  seoImage,
  seoImageObj,
  pageTemporarilyUnavailable,
} from "@/utils/helpers";
// import { loadIndustries } from "@/utils/api.helpers";
import { notFound } from "next/navigation";
import { cache } from "react";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateNewsArticleSchema } from "@/lib/seo-data/newsArticleSchema";
// Author Module wiring (2026-06-19 — News & Articles pass). Mirrors the RD-page
// pattern (see `src/app/(site)/(public)/cost-analysis/[slug]/layout.tsx`):
//   `fetchNewsArticleAuthors` → POST master/news-and-articles/authors. Cached
//     via createCachedHandler; returns null on any failure (handler swallows
//     errors so the page can't crash on a bad authors response).
//   `hasPublicProfile` → editorial gate: only authors with BOTH author_slug
//     AND linkedin_url are surfaced (applied once here at the data boundary).
//   `Author` → shared SUMMARY shape consumed by AuthorsSection.
//   `generateAuthorsPersonSchemas` → Person @graph nodes; their stable `@id`s
//     are referenced from the NewsArticle schema's `author` field via authorRefs.
import {
  fetchNewsArticleAuthors,
  hasPublicProfile,
  type Author,
} from "@/lib/author/api";
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";

// REVALIDATE BUMP 300s → 86400s / full day (2026-07-30). Same rationale as the
// blog route: news articles are editorial (not time-sensitive), so a 5-min
// window bought little freshness while leaving long-tail slugs cold (full axios
// TTFB ~1.5s on the cache miss) on many visits and dragging the CrUX LCP p75. A
// full-day window keeps article HTML warm at the edge → lower TTFB on far more
// visits. Manual /admin/revalidate path bust covers admin-save staleness until
// on-demand purge is wired (project_rd_ondemand_revalidation_deferred). Per-CWV:
// LCP via the TTFB half only — the hero-image `priority`/`sizes` fix in
// NewsArticleDetailContainer is the render-delay half. Reversible — restore 300.
// OLD (preserved per repo rule "never delete old code"):
//   export const revalidate = 300;
export const revalidate = 86400;

// ISR ELIGIBILITY (2026-06-22). `revalidate` ALONE is INERT on a dynamic
// `[slug]` segment — verified on a clean local prod build + `next start` that
// the sibling RD routes served `Cache-Control: private, no-cache, no-store` (no
// `x-nextjs-cache`) and the build table marked them `ƒ (Dynamic)` with a BLANK
// Revalidate column, despite their `revalidate = 300`. In Next 15 a parametric
// route only becomes ISR-eligible when it ALSO exports `generateStaticParams`;
// without it there is no static-generation pass for the cache to attach to, so
// every request re-renders. Returning `[]` prerenders ZERO slugs at build
// (build stays fast — no enumerating every article) while flipping the segment
// into ISR mode: `dynamicParams` defaults to true, so the first hit for any
// slug renders on-demand AND caches for `revalidate` seconds. Confirmed on the
// RD routes: route flips to `● (SSG)` and serves `s-maxage=300` +
// `x-nextjs-cache: MISS→HIT`.
export async function generateStaticParams() {
  return [];
}

const getArticleData = cache(async (slug: string) => {
  const body = { url: slug };
  const response = await fetchNewsArticleDetail(body);
  if (response && response.statusCode === 200 && response.data) {
    return response.data as Article;
  }
  return null;
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  let seoData;
  try {
    seoData = await getArticleData(slug);
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  if (!seoData) return;

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
    },
    keywords: seoData.MetaKeywords,
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      url: seoData.CanonicalUrl,
      siteName: "Procurement Resource",
      type: "article",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

const NewsArticleDetail = async ({ params }: UrlParams) => {
  const { slug } = await params;

  // Author Module (2026-06-19): authors fetched in PARALLEL alongside the
  // article + tags — it depends only on `slug`, so there's no reason to await
  // it serially. Fully fail-soft: the handler returns null on any error, so a
  // bad authors response can never reject this allSettled or break the page;
  // the "About the Author" card simply doesn't render.
  const results = await Promise.allSettled([
    getArticleData(slug),
    fetchTagsList({ tag_for: "News" }),
    fetchNewsArticleAuthors(slug),
  ]);

  // DOUBLE-COLLAPSE GUARD (transient-vs-genuine-404 fix, 2026-09-08):
  // getArticleData -> fetchNewsArticleDetail can now throw a plain Error for
  // a transient failure (5xx/network — see isTransientApiError). But
  // Promise.allSettled NEVER rejects: it captures any thrown/rejected
  // promise as a "rejected" entry instead of letting it propagate. Without
  // this check that rejection would silently fall through to
  // `article = null` below, hit `if (!article) notFound()`, and render the
  // exact same hard 404 the fix is meant to prevent — allSettled acts as an
  // implicit double-collapse here, same as a wrapping try/catch would.
  // (2026-09-08) Render the fallback inline rather than throwing — this
  // route is ISR, and a thrown error during on-demand generation does not
  // reach error.tsx (see reports/[slug]/layout.tsx for the full writeup).
  // The other two allSettled entries (tags, authors) are deliberately
  // fail-soft and are NOT treated this way.
  if (results[0].status === "rejected") {
    try {
      revalidatePath(`/news-and-articles/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  const article = results[0].status === "fulfilled" ? results[0].value : null;

  // OLD (crashed in prod 2026-05-28): the `{ statusCode: 500, data: null }` fallback
  // only fires on promise REJECTION, but fetchTagsList swallows all errors and
  // returns `null` on failure — so tagsResponse became null and .statusCode threw
  // "Cannot read properties of null (reading 'statusCode')" on every backend hiccup.
  // const tagsResponse =
  //   results[1].status === "fulfilled"
  //     ? results[1].value
  //     : { statusCode: 500, data: null };
  //
  // const isTagResponseValid =
  //   tagsResponse.statusCode === 200 && tagsResponse.data !== undefined;
  //
  // const tagsList =
  //   isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse.data)
  //     ? tagsResponse.data
  //     : null;

  // NEW: null-guard the fulfilled value too (matches the pattern used in blog/[slug]/page.tsx)
  const tagsResponse =
    results[1].status === "fulfilled" ? results[1].value : null;
  const isTagResponseValid =
    tagsResponse &&
    tagsResponse.statusCode === 200 &&
    tagsResponse.data !== undefined;

  const tagsList =
    isTagResponseValid && isArrayValidAndNotEmpty(tagsResponse.data)
      ? tagsResponse.data
      : null;

  if (!article) notFound();

  // Author Module (2026-06-19): pull the authors envelope out of the
  // allSettled results, then apply the editorial gate ONCE here at the data
  // boundary so the UI card + JSON-LD both consume the same already-filtered
  // array (single source of truth — AuthorsSection never re-filters).
  // `null` (handler swallowed an error) and an empty post-filter array both
  // flow on as "render nothing": no card, no Person nodes, no shift.
  const authorsEnvelope =
    results[2].status === "fulfilled" ? results[2].value : null;
  const rawAuthors = (authorsEnvelope?.data as Author[] | undefined) ?? null;
  const authors: Author[] | null = rawAuthors?.filter(hasPublicProfile) ?? null;

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/news-and-articles/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "News and Articles", url: "news-and-articles" },
    { name: article.BreadCrumb || article.Title || slug, url: `${slug}` },
  ]);

  // Author Module (2026-06-19): standalone Person nodes for each FILTERED
  // author (guaranteed author_slug + linkedin_url). Each has a stable `@id`
  // of `<base>/author/<slug>#person`. Empty array when `authors` is null/empty
  // → spreads into @graph as a no-op and authorRefs falls back to Organization.
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));

  // jsonDateModified (2026-07-22): dedicated API field (camelCase, confirmed)
  // that drives the JSON-LD `dateModified` — and NOTHING else on the page. NOT
  // yet returned by prod (backend ships it later); when absent the schema omits
  // dateModified.
  const jsonDateModified = article.jsonDateModified || "";

  const newsArticleSchema = generateNewsArticleSchema({
    headline: article.MetaTitle || article.Title,
    description: article.MetaDescription || article.ShortDescription,
    url: pageUrl,
    image: article.BannerImage || article.CardImage || "",
    datePublished: article.PublishedDate || "",
    // OLD (bug — used the PUBLISH date as dateModified; preserved per repo rule):
    //   dateModified: article.PublishedDate || "",
    dateModified: jsonDateModified,
    // Real-author refs → NewsArticle.author becomes an array of Person @id
    // references; empty → generator keeps the prior Organization author.
    authorRefs,
  });

  return (
    <>
      {/* OLD (preserved per repo rule "never delete old code") — @graph before
          the Author Module: just breadcrumb + NewsArticle.
          <JsonLdHead data={{ "@context": "https://schema.org", "@graph": [breadcrumbSchema, newsArticleSchema] }} />
          Author Module: spread the Person nodes in so crawlers resolve the
          `@id` refs that newsArticleSchema.author points at. Empty
          `authorPersonSchemas` (no qualifying authors) → spread is a no-op and
          @graph reduces to the prior 2-element shape. */}
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbSchema, newsArticleSchema, ...authorPersonSchemas],
        }}
      />
      <NewsArticleDetailContainer {...article} tags={tagsList} authors={authors} />
      {/* {validTag && <NewsArticleHashTagContainer slug={slug} tag={validTag} />} */}
    </>
  );
};

export default NewsArticleDetail;
