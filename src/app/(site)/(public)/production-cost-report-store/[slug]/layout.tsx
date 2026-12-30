import PCRPageContainer from "@/components/ui/sections/preseability-report/PCRPageContainer";
// New (v6) product-detail design, switched per product by resolvePcrDesign() (API `is_ui_b`, env fallback PCR_NEW_DESIGN_SLUGS, kill switch
// PCR_FORCE_LEGACY_DESIGN=1). Both designs share this layout's ISR, metadata and JSON-LD; the old container stays the default. 2026-12-22.
import Pcr6Container from "@/components/pcr6/Pcr6Container";
import Pcr6Shell from "@/components/pcr6/Pcr6Shell";
import { resolvePcrDesign } from "@/lib/pcr/resolveDesign";
import { fetchWhyStats } from "@/lib/common/whyStats";
import { fetchPcrRelated } from "@/lib/pcr/related";
import { asStaticWords } from "@/lib/pcr/lang";
import { fetchPostProductsDetail } from "@/lib/pcr/api";
// Lang-conversion (2026-06-11): the EN route emits hreflang alternates too, so
// that once the backend publishes a translation the English page advertises its
// localized siblings (es/.../x-default) — mirroring the EN cost-analysis layout.
// `fetchPostProductsDetail` defends `language_versions` → `languageVersions`
// (null when absent), so on an untranslated product this resolves to undefined
// and NO `languages` block is emitted (EN metadata stays byte-identical).
import { buildProductHreflangAlternates } from "@/lib/pcr/lang";
import type { LanguageVersion } from "@/lib/localization/types";
// "Latest Developments" card (2026-06-01): SSR first-page (limit 4) fetch for
// the right-column news card on this PCR product page. owner_type="pcr-product",
// owner_id=product id. Returns the items array already gated to [] on
// error/non-200/no-data, threaded to the client tree via LayoutPropsProvider
// → read by page.tsx → passed to ProductOverview. See api.sever.ts.
import { fetchServerLatestNewsFirstPage } from "@/lib/price-trends/api.sever";
import { LayoutPropsProvider } from "@/providers/LayoutPropsProvider";
import { SeoMetaDeta, UrlParams } from "@/types";
import { pageNotFound, pageTemporarilyUnavailable, seoImage, seoImageObj } from "@/utils/helpers";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import { notFound } from "next/navigation";
// import Head from "next/head";
import React, { cache } from "react";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
// FAQPage JSON-LD (2026-06-01) — built from the same `product_faqs` array the
// visible <ProductFaqs/> accordion uses (see resource-center for the pattern).
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import type { API_ProductFaqs } from "@/interfaces";
import { generatePCRReportSchema } from "@/lib/seo-data/pcrReportSchema";
import { generatePCRProductSchema } from "@/lib/seo-data/pcrProductSchema";
// Author Module wiring (2026-06-04 — PCR PRODUCT pass):
//   `fetchPCRProductAuthors` → POST product/production-cost-report/authors.
//     Cached 5 min via createCachedHandler; returns null on ANY failure
//     (missing slug / 404 / 502 / network / parse) so the page can't crash
//     on a bad authors response.
//   `hasPublicProfile` → editorial gate (2026-04-25): only authors with BOTH
//     author_slug AND linkedin_url are surfaced anywhere on the page.
//   `Author` → shared SUMMARY shape consumed by AuthorsSection /
//     WrittenBySection (single source of truth).
import {
  fetchPCRProductAuthors,
  hasPublicProfile,
  type Author,
} from "@/lib/author/api";
// Author Module JSON-LD (2026-06-04 — PCR PRODUCT pass):
//   Build standalone Person nodes for each FILTERED author and spread them
//   into the @graph; their stable `@id`s are referenced from the Report
//   schema's `author` field via `authorRefs` for E-E-A-T attribution.
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";

// 2026-12-22 (PCR v6): optional "Explore Other Production Cost Reports" list. The API has no such field yet (the sample shows one), so this
// only maps a `relatedProducts` array of {name|Name, url|Url} if the backend ever adds it; anything else -> [] and the section hides.
function relatedFrom(raw: unknown): { name: string; url: string }[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((r) => {
      const o = (r ?? {}) as Record<string, unknown>;
      return { name: String(o.name ?? o.Name ?? ""), url: String(o.url ?? o.Url ?? "") };
    })
    .filter((r) => r.name && r.url);
}

// export const dynamic = "force-dynamic";
// export const revalidate = 0;

// ISR (2026-06-22 — LCP roadmap, RD-detail batch). See the full rationale on
// /resource-center/[slug]/page.tsx. Short version: this route was rendering
// fully dynamically (no `generateStaticParams` + no `revalidate` → Next has no
// cached copy to serve, so every request re-renders), which made field TTFB the
// dominant share of the failing mobile LCP. NOTE the directive lives HERE on the
// LAYOUT, not page.tsx: the PCR-product page.tsx is a "use client" component
// (segment config is server-only and ignored there), and this server layout is
// what does the SSR product-detail fetch + renders the banner/H1 LCP element.
// `revalidate = 300` makes Next render each slug once, cache the output for
// 5 min, and serve hits from cache with near-zero TTFB. Matches the homepage
// (revalidate = 300). Reversible — delete this line to return to dynamic SSR.
// REVALIDATE BUMP 300s → 86400s / full day (2026-07-30). PCR-product is a
// needs-improvement CrUX cluster (mobile LCP ~3.2s) whose field LCP is
// dominated by TTFB + render-blocking CSS (memory: no LCP win from the
// server/client split — it's infra/CSS-bound). TTFB is precisely what cache
// warmth moves: a 5-min window left these lower-traffic slugs cold on many
// visits (full axios re-render ~1.5s TTFB), dragging the p75. A full-day window
// keeps them warm at the edge. Report content isn't time-sensitive; admin-save
// staleness is covered by the manual /admin/revalidate path bust until
// on-demand purge lands (project_rd_ondemand_revalidation_deferred). Reversible.
// OLD (preserved per repo rule "never delete old code"):
//   export const revalidate = 300;
export const revalidate = 86400;

// ISR ELIGIBILITY (2026-06-22 — the half of the fix the first pass missed).
// `revalidate` ALONE is inert on a dynamic `[slug]` segment: verified on a clean
// local prod build + `next start` that this route still served
// `Cache-Control: private, no-cache, no-store` (no `x-nextjs-cache`) with the
// build table marking it `ƒ (Dynamic)` + a BLANK Revalidate column. In Next 15 a
// parametric route only becomes ISR-eligible when it ALSO exports
// `generateStaticParams`; without it there is no static-generation pass for the
// cache to attach to. Returning `[]` prerenders ZERO slugs at build (build stays
// fast — no enumerating every product) while flipping the segment into ISR mode:
// `dynamicParams` defaults to true, so the first hit for any slug renders
// on-demand AND caches for `revalidate` seconds. Confirmed locally: route flips
// to `● (SSG)` and serves `s-maxage=300` + `x-nextjs-cache: MISS→HIT`.
export async function generateStaticParams() {
  return [];
}

const getPostProductsDetailCached = cache(async (bodyData: { url: string }) => {
  try {
    const resp = await fetchPostProductsDetail(bodyData);

    // If API returns null/undefined or malformed, normalize it
    if (!resp || typeof resp !== "object") return null;

    return resp;
  } catch (err) {
    // log server-side (optional)
    console.error("fetchPostProductsDetail failed:", err);
    // OLD (preserved per memory rule): return null;
    // fetchPostProductsDetail now throws (rather than returning null) when
    // the failure is transient (no response / 5xx), so the caller can fall
    // through to error.tsx instead of a hard notFound(). Re-throwing here
    // preserves that signal instead of re-collapsing it to null a second
    // time at this cache() wrapper layer.
    throw err;
  }
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  // Fetch SEO data server-side
  const bodyData = { url: slug };
  // const resp = (await fetchPostProductsDetail(bodyData)) as {
  //   seoData: SeoMetaDeta;
  // };
  let resp;
  try {
    resp = (await getPostProductsDetailCached(bodyData)) as {
      seoData: SeoMetaDeta;
      languageVersions?: LanguageVersion[] | null;
    };
  } catch {
    // Transient failure: fallback metadata. The layout body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  if (!resp) return pageNotFound;

  const { seoData } = resp;

  if (!seoData)
    return {
      title: "Procurement Resource",
      description: "Procurement Resource",
    };

  // hreflang alternates — only when the API returned `language_versions`
  // (defended to `languageVersions` by fetchPostProductsDetail). undefined on an
  // untranslated product → the `languages` block is omitted (EN unchanged).
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const hreflangLanguages = buildProductHreflangAlternates(
    resp.languageVersions as LanguageVersion[] | undefined,
    baseUrl,
  );

  return {
    title: seoData.MetaTitle || "Procurement Resource",
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
      ...(hreflangLanguages ? { languages: hreflangLanguages } : {}),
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
      type: "website",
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

// Layout component that will fetch SEO data server-side
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const bodyData = { url: slug };

  // ----------------------------------------------------------------------
  // Parallel fetch: product detail + authors. Both depend on `slug` only, so
  // there's no reason to await them serially (mirrors the cost-analysis PCR
  // report layout).
  //   - product-detail failure → notFound() below (page must die)
  //   - authors failure → handler returns null → wrappers render nothing
  //     (no byline pill, no card, no Person JSON-LD)
  // The authors fetch is fully fail-soft (createCachedHandler swallows every
  // error to null), so it can never reject this Promise.all or break the page.
  // OLD (preserved per repo rule "never delete old code"):
  //   const resp = await getPostProductsDetailCached(bodyData);
  let resp, authorsEnvelope;
  try {
    [resp, authorsEnvelope] = await Promise.all([
      getPostProductsDetailCached(bodyData),
      fetchPCRProductAuthors(slug),
    ]);
  } catch {
    // Transient (5xx/network) fetch failure. See reports/[slug]/layout.tsx
    // for the full rationale on inline-render + revalidatePath vs. throwing.
    try {
      revalidatePath(`/production-cost-report-store/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (!resp) notFound();

  // Editorial gate (2026-04-25): drop any author missing author_slug OR
  // linkedin_url. Applied ONCE here at the data boundary so the banner byline
  // (WrittenBySection) and the below-content card (AuthorsSection) both consume
  // the SAME already-filtered array. `null` (handler swallowed an error) and an
  // empty post-filter array both flow downstream as "render nothing".
  const rawAuthors = (authorsEnvelope?.data as Author[] | undefined) ?? null;
  const authors: Author[] | null = rawAuthors?.filter(hasPublicProfile) ?? null;

  const typedResp = resp as Record<string, unknown>;
  const seoData = typedResp.seoData as SeoMetaDeta | undefined;
  const productName = (typedResp.name as string) || slug;

  // SSR "Latest Developments" first page (owner_type="pcr-product"). Fail-soft
  // to [] (the helper guards a missing/blank owner_id and any error). Threaded
  // into LayoutPropsProvider below so the client page can hand it to the card.
  // 2026-12-22: which design renders (see resolvePcrDesign). The v6 design has no Latest Developments card -> skip that fetch for it.
  const design = resolvePcrDesign(resp, slug);
  const whyStats = design === "new" ? await fetchWhyStats() : undefined; // "Why Procurement Resource" counters (v6 only)
  // OLD (preserved per repo rule "never delete old code"):
  //   const latestNews = await fetchServerLatestNewsFirstPage("pcr-product", typedResp.id as string, 4);
  const latestNews =
    design === "new"
      ? ([] as Awaited<ReturnType<typeof fetchServerLatestNewsFirstPage>>)
      : await fetchServerLatestNewsFirstPage("pcr-product", typedResp.id as string, 4);

  // 2026-12-22: "Explore Other Production Cost Reports" = 4 random other PCR products (v6 only). OLD: related={relatedFrom(typedResp.relatedProducts)} (API list that never shipped; kept as the fallback).
  const related = design === "new" ? await fetchPcrRelated(String(typedResp.id ?? ""), typedResp.categoryId) : [];

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/production-cost-report-store/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    {
      name: "Production Cost Report Store",
      url: "production-cost-report-store",
    },
    { name: seoData?.BreadCrumb || productName, url: `${slug}` },
  ]);

  const pricingDetails = typedResp.pricingDetails as
    | Record<string, unknown>[]
    | undefined;
  // Crash-hardening (2026-07-29): gate on `pricingDetails[0]?.ClusterPrice`
  // rather than `.length > 0`. `price_section` is forwarded verbatim by
  // fetchPostProductsDetail with no per-element defense, so a payload like
  // `price_section: [null]` passes the length check and `pricingDetails[0]
  // .ClusterPrice` threw a 500. The optional-chained gate proves the element is
  // a non-null object before the value read (matches the cost-analysis pattern).
  const firstPrice =
    Array.isArray(pricingDetails) && pricingDetails[0]?.ClusterPrice
      ? String(pricingDetails[0].ClusterPrice)
      : undefined;

  // Author Module JSON-LD: standalone Person nodes for each FILTERED author
  // (those that passed `hasPublicProfile` → author_slug + linkedin_url
  // guaranteed). Each has a stable `@id` of `<base>/author/<slug>#person`.
  // Empty array when `authors` is null/empty → safe to spread either way.
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);
  // `@id` refs the Report schema's `author` field points at. Empty array →
  // generatePCRReportSchema falls back to its prior Organization author.
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));

  // jsonDateModified (2026-07-22): dedicated API field (camelCase, confirmed)
  // that drives the JSON-LD `dateModified` — and NOTHING else on the page. NOT
  // yet returned by prod (backend ships it later); when absent the schema omits
  // dateModified.
  const jsonDateModified = (typedResp.jsonDateModified as string) || "";

  const reportSchema = generatePCRReportSchema({
    name:
      seoData?.MetaTitle || `${productName} Production Cost Analysis Report`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    productName,
    image: `${baseUrl}/banner-right-img-v2.webp`,
    datePublished: (typedResp.CreatedDate as string) || "",
    // OLD (bug — used the CREATE date as dateModified; preserved per repo rule):
    //   dateModified: (typedResp.CreatedDate as string) || "",
    dateModified: jsonDateModified,
    // Real-author refs; falls back to Organization author when empty.
    authorRefs,
  });

  const productSchema = generatePCRProductSchema({
    name:
      seoData?.MetaTitle || `${productName} Production Cost Analysis Report`,
    description: seoData?.MetaDescription || "",
    url: pageUrl,
    image: `${baseUrl}/banner-right-img-v2.webp`,
    slug,
    category: (typedResp.category as Record<string, string>)?.CategoryName as
      | string
      | string[]
      | undefined,
    ...(firstPrice && firstPrice !== "Infinity" ? { price: firstPrice } : {}),
  });

  // FAQPage — same `product_faqs` data the visible <ProductFaqs/> renders; null
  // when the product has no FAQs, so it's spread into the @graph conditionally.
  const faqSchema = generateFaqSchema(
    typedResp.productFaqs as API_ProductFaqs[] | null | undefined
  );

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema,
            reportSchema,
            productSchema,
            // Author Module: Person nodes resolve the `@id` refs that
            // reportSchema.author points at. Empty (no qualifying authors) →
            // the spread is a no-op and @graph reduces to its prior shape.
            ...authorPersonSchemas,
            // FAQPage — omitted entirely when the product has no FAQs.
            ...(faqSchema ? [faqSchema] : []),
          ],
        }}
      />
      <LayoutPropsProvider
        value={{
          productDetails: resp as Record<string, unknown>,
          latestNews,
          // Author Module: filtered authors threaded to the client tree so
          // PCRPageContainer can hand them to the banner byline
          // (WrittenBySection) and the below-content AuthorsSection card.
          // null/empty → both wrappers render nothing.
          authors,
        }}
      >
        {design === "new" ? (
          <Pcr6Shell>
            <Pcr6Container
              id={String(typedResp.id ?? "")}
              slug={slug}
              productName={productName}
              titleSuffix={(typedResp.titleSuffix as string) || ""}
              breadcrumb={seoData?.BreadCrumb || productName}
              overviewHtml={(typedResp.productOverview as string) || null}
              tableHtml={(typedResp.reportDetails as string) || null}
              keyQuestionHtml={(typedResp.keyQuestions as string) || null}
              reportList={typedResp.reportList as Record<string, unknown>[] | undefined}
              pricingData={typedResp.pricingDetails as never}
              authors={authors}
              faqs={typedResp.productFaqs as API_ProductFaqs[] | undefined}
              lastUpdated={(typedResp.lastUpdated as string) || null}
              staticWords={asStaticWords(typedResp.staticWords)}
              whyStats={whyStats}
              related={related.length ? related : relatedFrom(typedResp.relatedProducts)}
            >
              {children}
            </Pcr6Container>
          </Pcr6Shell>
        ) : (
          <PCRPageContainer slug={slug}>{children}</PCRPageContainer>
        )}
        {/* OLD (kept): <PCRPageContainer slug={slug}>{children}</PCRPageContainer> — now the "legacy" branch above */}
      </LayoutPropsProvider>
      {/* {children} */}
    </>
  );
}

// Check if meta data is available
// const { slug } = await params;

// // Fetch SEO data server-side
// const bodyData = { url: slug };
// const resp = (await fetchPostProductsDetail(bodyData)) as {
//   seoData: SeoMetaDeta;
// };
// const { seoData } = resp;
// const isMetaDataAvailable = seoData && Object.values(seoData).length > 0;
/* {isMetaDataAvailable && (
  <Head>
    {seoData.MetaTitle && <title>{seoData.MetaTitle}</title>}
    {seoData.MetaKeywords && (
      <meta name="keywords" content={seoData.MetaKeywords} />
    )}
    {seoData.MetaDescription && (
      <meta name="description" content={seoData.MetaDescription} />
    )}
    {seoData.MetaTags && <meta name="tags" content={seoData.MetaTags} />}
    {seoData.CanonicalUrl && (
      <link rel="canonical" href={seoData.CanonicalUrl} />
    )}
    {(seoData.IsFollow != undefined || seoData.IsIndex != undefined) && (
      <meta
        name="robots"
        content={`${seoData.IsIndex ? "index" : "noindex"} ${
          seoData.IsFollow ? "follow" : "nofollow"
        }`}
      />
    )}
    {seoData.BreadCrumb && (
      <script type="application/ld+json">
        {`{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "${seoData.BreadCrumb}",
              "item": "${seoData.CanonicalUrl}"
            }
          ]
        }`}
      </script>
    )}
  </Head>
)} */
