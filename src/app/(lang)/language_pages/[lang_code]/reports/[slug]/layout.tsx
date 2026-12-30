// ============================================================================
// Localized MCR detail layout (mirror of /reports/[slug]/layout.tsx).
//
// This tree handles `/{lang}/reports/{slug}` URLs (restructure 2026-05-29 —
// lang code at ROOT, literal `reports` after). Public-facing URLs hit
// `/{lang}/reports/{slug}` and Next.js (via the rewrite in next.config.ts)
// internally serves them out of `/language_pages/{lang}/reports/{slug}`. The
// internal folder mirrors the public path (literal `reports` kept) so the
// rewrite is a near 1:1 segment map; the regex on `:lang` keeps EN and any
// arbitrary `/{seg}/reports/{slug}` from matching. This tree owns the
// lang-aware behavior.
//
// Behavior diff vs. /reports/[slug]/layout.tsx:
//   - reads `lang_code` from params and normalizes it via `normalizeLangCode`
//   - threads the normalized `MCRLangCode` into the three MCR API calls
//     (`fetchMCRReportCommonDetails`, summary, TOC) — see api.ts for the
//     "omit on EN" merge logic
//   - tab hrefs include the lowercase lang prefix so the NavLinks component
//     resolves clicks back to the correct localized URL
//   - authors API + pricing API are NOT lang-prefixed (author names are
//     language-independent; pricing is a separate lang-agnostic endpoint)
//
// Defer to Phase 3 (per user message 2026-05-26 — "forget about sitemap,
// static-translation for now"):
//   - localized canonical / hreflang / RTL / Schema.org `inLanguage`
//   - swapping API-driven strings for `t()` static translations
//   - localized listing page at /reports/[lang_code]
// ============================================================================
import MCRReportsContainer from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
// New (v6) design on the localized tree too (2026-12-22): same switch as the EN layout (resolveMcrDesign: API `is_ui_b`, env fallback, kill switch).
import Mcr6Container from "@/components/mcr6/Mcr6Container";
import Mcr6Shell from "@/components/mcr6/Mcr6Shell";
import { resolveMcrDesign } from "@/lib/mcr/resolveDesign";
import { fetchWhyStats } from "@/lib/common/whyStats";
import { fetchPostPricingDetails } from "@/lib/common/api";
// "Latest Developments" card is EN-ONLY (2026-07-24) — removed from every
// localized RD page so the news endpoint is never called on /{lang}/ routes.
// OLD (preserved per repo rule "never delete old code"):
//   // "Latest Developments" card (ported from /reports/[slug] 2026-06-01): SSR
//   // first-page (limit 4) news for the right-column card. owner_type="mrr-report",
//   // owner_id=ReportId. Returns a []-gated array so the card self-hides on
//   // error/non-200/no-data (or when the endpoint isn't live yet).
//   import { fetchServerLatestNewsFirstPage } from "@/lib/price-trends/api.sever";
import {
  fetchMCRReportCommonDetails,
  // fetchMCRReportSummary,
  // fetchMCRReportTOC,
} from "@/lib/mcr/api";
import {
  fetchMCRReportAuthors,
  hasPublicProfile,
  type Author,
} from "@/lib/author/api";
import {
  normalizeLangCode,
  pathForReport,
  buildHreflangAlternates,
  asStaticWords,
  type LanguageVersion,
} from "@/lib/mcr/lang";

import Image from "next/image";
import ScrollToTop from "@/components/ui/common/defaults/ScrollToTop";
import { notFound } from "next/navigation";
import { seoImage, seoImageObj, pageTemporarilyUnavailable } from "@/utils/helpers";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx (EN) for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateReportSchema } from "@/lib/seo-data/reportSchema";
import { generateProductSchema } from "@/lib/seo-data/productSchema";
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";
// FAQPage JSON-LD (ported from /reports/[slug] 2026-06-01) — built from the
// same `report_faqs` array the visible <ProductFaqs/> accordion uses.
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import type { API_ProductFaqs } from "@/interfaces";
// In-banner Request-Sample CTA (ported from /reports/[slug] 2026-05-27). The
// desktop instance lives in bannerData.rightSection (hidden lg:flex with the
// book image); the mobile twin lives in MCRReportsContainerPage. Factory icon
// reads as a manufacturing-plant project report.
import BannerCta from "@/components/ui/common/BannerCta";
import { Factory } from "lucide-react";
// Debug-only inspector for server-fetched API payloads (2026-05-26 wiring).
// The <DebugProps/> component was never mounted here (the import stayed
// commented to avoid a no-unused-vars build fail) and was REMOVED 2026-07-07
// along with the rest of the in-repo admin tooling (now in the standalone
// project-admin app). Recover it from that app or from git history / the
// dummy/old-code/2026-07-07-admin-tooling-removal backup if ever needed.
// import DebugProps from "@/components/admin/DebugProps";

// Params shape for the localized tree — `lang_code` is the raw URL segment
// (always lowercase per convention), `slug` is the report URL slug.
type LocalizedParams = Promise<{ lang_code: string; slug: string }>;

// ISR (2026-07-10 — Phase 4 localized-twin batch). Mirrors the EN
// reports/[slug]/layout.tsx ISR config. This localized route rendered fully
// DYNAMICALLY (no revalidate + no generateStaticParams → no cached copy, every
// request re-renders). `revalidate = 300` renders each (lang, slug) once, caches
// 5 min, serves from cache with near-zero TTFB (matches EN + homepage).
// CRASH-PREFLIGHT: data via axios (fetchMCRReportCommonDetails / fetchMCRReportAuthors
// / fetchPostPricingDetails / fetchServerLatestNewsFirstPage, langCode arg) behind
// normalizeLangCode + notFound() guards; no headers()/cookies()/getRootUrl() in
// any render path — so the cacheable render carries no DYNAMIC_SERVER_USAGE risk.
// Reversible — delete the two exports.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT without generateStaticParams.
// Returning `[]` prerenders ZERO (lang, slug) combos at build (nothing to
// enumerate — these twins currently 404 pending backend translations) while
// flipping the segment into ISR mode: `dynamicParams` defaults to true, so the
// first hit for any lang/slug renders on-demand AND caches for `revalidate`
// seconds. The empty tuple covers the [lang_code] param above too. Mirrors the
// EN route's `() => []`.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: LocalizedParams }) {
  const { lang_code, slug } = await params;

  // Defense-in-depth: rewrites already enforce the regex, so a bogus
  // `lang_code` *shouldn't* reach here — but if someone hits
  // /language_pages/... directly, normalize returns null and we 404. Cheaper
  // than calling APIs with garbage data.
  const langCode = normalizeLangCode(lang_code);
  if (!langCode) return;

  const body = {
    url: slug,
  };
  // Pass langCode as the 3rd arg → api.ts merges it into the body as
  // `lang_code` (omitted for EN, but EN doesn't route here anyway).
  let response;
  try {
    response = await fetchMCRReportCommonDetails(body, undefined, langCode);
  } catch {
    // Transient failure: fallback metadata. The layout body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  const seoData = response?.data;

  if (!seoData) return;

  // ---- Localized canonical + hreflang alternates (2026-05-26) -------------
  // We OVERRIDE seoData.CanonicalUrl because the backend currently emits a
  // legacy URL scheme for localized variants (e.g. `/es/report/<slug>` with
  // singular "report"). Our actual routes serve `/{lang}/reports/{slug}`
  // (plural "reports") — pathForReport() is the single source of truth for the
  // correct shape, so canonical + alternates stay in sync with the URL the
  // user is actually on.
  //
  // language_versions[] is the API-supplied list of every translated variant;
  // buildHreflangAlternates folds it into Next.js's alternates.languages
  // map (uses each entry's `hreflang` field verbatim — "x-default" / "es" /
  // "fr" / ...). Returns undefined when empty → spread is a no-op.
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const localizedCanonical = `${baseUrl}${pathForReport(slug, langCode)}`;
  const hreflangLanguages = buildHreflangAlternates(
    seoData.language_versions as LanguageVersion[] | undefined,
    baseUrl,
  );

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      // OLD (preserved per memory rule): trusted the API canonical verbatim
      // canonical: seoData.CanonicalUrl,
      canonical: localizedCanonical,
      // Conditional spread → omit `languages` entirely when the API returned
      // no translations (per "skip when empty" decision 2026-05-26).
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
      // OLD (preserved per memory rule): trusted the API canonical verbatim,
      // which leaks the legacy /es/report/ scheme to social-share crawlers.
      // url: seoData.CanonicalUrl,
      url: localizedCanonical,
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

export default async function LocalizedMCRReportDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocalizedParams;
}) {
  const { lang_code, slug } = await params;

  // Normalize once at the boundary; everything downstream uses the typed
  // `MCRLangCode`. notFound() if the segment isn't a known lang — this is
  // the trap door for direct hits on /language_pages without going through
  // the rewrite (where the regex would already have filtered).
  const langCode = normalizeLangCode(lang_code);
  if (!langCode) notFound();

  // Lowercase lang prefix used in every URL the layout generates. Cached
  // once so we don't re-call toLowerCase() in every href.
  const langLower = lang_code.toLowerCase();

  const body = {
    url: slug,
  };

  // Parallel fetch: same shape as the EN layout, but commonDetails carries
  // `lang_code` → backend returns localized strings. Authors API is NOT
  // lang-prefixed (author names are language-independent).
  // OLD (preserved per memory rule):
  // const [response, authorsEnvelope] = await Promise.all([
  //   fetchMCRReportCommonDetails(body),
  //   fetchMCRReportAuthors(slug),
  // ]);
  let response, authorsEnvelope;
  try {
    [response, authorsEnvelope] = await Promise.all([
      fetchMCRReportCommonDetails(body, undefined, langCode),
      fetchMCRReportAuthors(slug),
    ]);
  } catch {
    // Transient (5xx/network) fetch failure. See reports/[slug]/layout.tsx
    // (EN) for the full rationale on inline-render + revalidatePath vs.
    // throwing.
    try {
      revalidatePath(pathForReport(slug, langCode));
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx (EN) for the rationale.
    }
    return <TransientErrorFallback />;
  }

  if (!response) notFound();
  if (response.statusCode !== 200) notFound();
  const data = response.data;
  // Crash-hardening (2026-07-29): guard the 200-envelope-with-null-inner-data
  // case before the `const { ReportId, … } = data` destructure below, which
  // would otherwise throw a 500. Mirrors the EN [slug]/layout twin.
  if (!data) notFound();



  // Editorial gate — same `hasPublicProfile` filter as the EN tree.
  const rawAuthors =
    (authorsEnvelope?.data as Author[] | undefined) ?? null;
  const authors = rawAuthors?.filter(hasPublicProfile) ?? null;

  const {
    ReportId: id,
    Title: title,
    ShortTitle: shortTtitle,
    Url: url,
    ShortDescription: shortDescription,
    Image: imageUrl,
    ImageAltTag: imageAltText,
    Description: description,
    BreadCrumb: breadCrumb,
    ClusterId: cId,
    report_faqs: reportFaqs,
  } = data;

  // "Latest Developments" is EN-ONLY (2026-07-24). The localized RD pages no
  // longer fetch the news endpoint — `latestNews` is a static [] so the shared
  // container's `latestNews.length > 0` gate renders nothing (card gone).
  // Pricing (lang-agnostic currency/tier matrix → no lang_code) keeps its own
  // await now that the parallel news fetch is removed.
  // OLD (preserved per repo rule):
  //   // Pricing (lang-agnostic currency/tier matrix → no lang_code) + Latest-
  //   // Developments first page, fetched in parallel — neither blocks the other.
  //   // The news fetch is fully fail-soft (resolves to [] on any error/non-200) so
  //   // it can never reject this Promise.all or break the page. Mirrors the EN
  //   // /reports/[slug] layout. News is keyed by ReportId (lang-agnostic) → same
  //   // items as EN until/unless the backend ships localized news.
  //   const [pricingResponse, latestNews] = await Promise.all([
  //     fetchPostPricingDetails({
  //       price_type: "MRR",
  //       ClusterId: cId || "",
  //     }),
  //     fetchServerLatestNewsFirstPage("mrr-report", id, 4),
  //   ]);
  const pricingResponse = await fetchPostPricingDetails({
    price_type: "MRR",
    ClusterId: cId || "",
  });
  const latestNews: never[] = [];
  const pricingData = Array.isArray(pricingResponse) ? pricingResponse : [];

  // Static-words narrowing (2026-05-26): API ships `static_words` as part of
  // the report-details payload for localized requests. `asStaticWords` is a
  // pure type-narrower (no merge, no value imports) so this layer pulls
  // ~0 KB of additional code. English fallback is supplied INLINE at each
  // call site via `staticWords?.key || "English"` — see tab-label use
  // below for the canonical pattern. `||` (not `??`) so an empty-string
  // API value also falls back to the EN literal: empty translation =
  // missing translation, not "render blank." Centralized EN table
  // intentionally avoided to keep the heavy static-translations.ts module
  // unloaded (~200 KB saved per server cold-start).
  const staticWords = asStaticWords(data.static_words);
  const whyStats = resolveMcrDesign(data, slug) === "new" ? await fetchWhyStats() : undefined; // "Why Procurement Resource" counters (v6 only)

  const pageData = {
    id,
    reportName: breadCrumb || "",
    bannerData: {
      h1text: shortTtitle,
      // OLD (parked): paraText: shortDescription
      // Ported from EN /reports/[slug]: banner subtitle shows the full title
      // rather than the short description.
      paraText: title,
      // Breadcrumb URLs: for now the "Reports" crumb still points at the
      // un-prefixed `/reports` listing — Phase 3 will introduce a localized
      // listing at `/reports/[lang_code]` and update this link.
      breadcrumbsList: [
        { name: "home", href: "/", isCurrent: false },
        { name: "Reports", href: "/reports", isCurrent: false },
        { name: breadCrumb, isCurrent: true },
      ],
      sectionClassName: "pr-gradient-1 text-white mb-0",
      containerClassName: ``,
      rowClassName: "flex flex-col md:flex-row",
      leftColClassName: "lg:w-2/3 my-auto",
      rightColClassName: "hidden lg:flex lg:w-1/4",
      // OLD (parked — plain book image, no CTA, preserved per memory rule):
      //   rightSection: (
      //     <div className="min-w-[250px]">
      //       <Image src={"/mcr-book-image.webp"} alt="Production Cost Report"
      //         width={500} height={500} priority />
      //     </div>
      //   ),
      // Ported from EN /reports/[slug] (2026-05-27): wrap the book image in a
      // flex-col so the in-banner BannerCta pill sits beneath it. Image is now
      // `w-full h-auto` so its edges line up with the `w-full` pill. Desktop
      // only (parent rightColClassName is `hidden lg:flex`); the mobile twin
      // lives in MCRReportsContainerPage. CTA href is lang-prefixed so it stays
      // inside the localized tree.
      rightSection: (
        <div className="min-w-[296px] flex flex-col gap-3">
          <Image
            src={"/mcr-book-image-v2.webp"}
            alt="Production Cost Report"
            width={500}
            height={500}
            className="w-full h-auto"
            priority
          />
          <BannerCta
            href={`/${langLower}/reports/${slug}/request-sample`}
            // Localized (2026-06-02): backend now ships these — label +
            // trust caption from static_words, English `||` fallback otherwise.
            // OLD: label="Explore Plant Setup Costs" (no key existed at the time)
            label={
              staticWords?.explore_plant_setup_costs ||
              "Get a Free Plant Cost Sample"
            }
            caption={
              staticWords?.trusted_by_clients || "Trusted by 200+ Clients"
            }
            icon={<Factory size={18} strokeWidth={2.25} />}
            className="w-11/12 self-end"
            // 2026-09-03 — team request: drop the pulsing amber glow on
            // the MCR banner CTA (matches the PCR-product banner, which
            // already opts out — see BannerCta.tsx `pulse` prop).
            pulse={false}
            // 2026-09-08 — team request: keep the label on one line, matching
            // the PCR-product banner CTA (preseability-report/Banner.tsx),
            // which already opts into `dense` — see BannerCta.tsx `dense` prop.
            dense
            // 2026-09-08 — MCR team request: bump the dense label to 14px
            // (PCR-product keeps the smaller 12px default) — see
            // BannerCta.tsx `denseLabelSizeClass`.
            denseLabelSizeClass="text-sm"
          />
        </div>
      ),
      hasRight: true,
    },
    // Tab hrefs MUST include the lang prefix so that NavLinks' <Link> clicks
    // route to the correct localized URL (otherwise clicking "TOC" would
    // jump back to the EN tree).
    //
    // Tab LABELS (2026-05-26): use the API-shipped translation when present,
    // falling back to the hardcoded English string inline at each call site.
    // No centralized EN table — the `||` literal is the fallback (also keeps
    // the original English visible to code reviewers right at the site).
    tabsData: [
      {
        index: 1,
        // OLD (hardcoded EN): label: "Report Summary",
        // OLD (?? fallback): label: staticWords?.report_summary ?? "Report Summary",
        label: staticWords?.report_summary || "Report Summary",
        // OLD (EN): `/reports/${slug}`
        // OLD (parked, lang-after-reports): `/reports/${langLower}/${slug}`
        href: `/${langLower}/reports/${slug}`,
        tab: "",
        isActive: true,
      },
      {
        index: 2,
        // OLD (hardcoded EN): label: "Table of Contents",
        // OLD (?? fallback): label: staticWords?.table_of_contents ?? "Table of Contents",
        label: staticWords?.table_of_contents || "Table of Contents",
        // OLD (EN): `/reports/${slug}/toc`
        // OLD (parked): `/reports/${langLower}/${slug}/toc`
        href: `/${langLower}/reports/${slug}/toc`,
        tab: "toc",
        isActive: true,
      },
      {
        index: 3,
        // OLD (hardcoded EN): label: "Pricing Details",
        // OLD (?? fallback): label: staticWords?.pricing_details ?? "Pricing Details",
        label: staticWords?.pricing_details || "Pricing Details",
        // OLD (EN): `/reports/${slug}/pricing-details`
        // OLD (parked): `/reports/${langLower}/${slug}/pricing-details`
        href: `/${langLower}/reports/${slug}/pricing-details`,
        tab: "pricing-details",
        isActive: Array.isArray(pricingResponse),
      },
      {
        index: 4,
        // OLD (hardcoded EN): label: "Request Sample",
        // OLD (?? fallback): label: staticWords?.request_sample ?? "Request Sample",
        label: staticWords?.request_sample || "Request Sample",
        // OLD (EN): `/reports/${slug}/request-sample`
        // OLD (parked): `/reports/${langLower}/${slug}/request-sample`
        href: `/${langLower}/reports/${slug}/request-sample`,
        tab: "request-sample",
        isActive: true,
      },
    ],
    url,
    title,
    imageUrl,
    imageAltText,
    reportSummary: description,
    pricingData,
    authors,
    reportFaqs: Array.isArray(reportFaqs) ? reportFaqs : [],
    lastUpdated: data.ModifiedDate || "",
    // "Latest Developments" first-page items (SSR, limit 4), ported from EN.
    // The shared container gates its sidebar card on this prop, so without it
    // the card stays hidden. []-gated upstream → card self-hides on no-data.
    latestNews,
    // Lang-aware href for the container's MOBILE Request-Sample CTA. The
    // container falls back to the EN `/reports/${slug}/request-sample` when
    // this is absent (EN behavior unchanged), so the localized tree passes the
    // lang-prefixed URL to keep the mobile CTA inside the localized tree.
    requestSampleHref: `/${langLower}/reports/${slug}/request-sample`,
    // Static-words map forwarded to MCRReportsContainerPage → exposed via
    // the ReportDetails context so any descendant client component can read
    // `staticWords?.<key> || "English"` without prop-drilling. EN tree
    // passes nothing → undefined in context → descendants stay in English.
    staticWords,
    // Tree discriminator (2026-06-02): this IS the localized tree, so flag it
    // explicitly. The shared container forwards it onto the ReportDetails
    // context, giving every descendant a single `isEN === false` signal to
    // branch on (instead of re-inferring locale from staticWords/pathname). The
    // EN layout omits this entirely → container defaults isEN=true → EN
    // descendants see isEN=true. NOT a forked component tree (would double
    // maintenance) — one boolean both trees share.
    isEN: false,
  };

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  // pageUrl reflects the public-facing localized URL (matches the user's
  // address bar). Used for Report/Product schema.url + Person @id linkage.
  // OLD (EN): const pageUrl = `${baseUrl}/reports/${slug}`;
  // OLD (parked): const pageUrl = `${baseUrl}/reports/${langLower}/${slug}`;
  const pageUrl = `${baseUrl}/${langLower}/reports/${slug}`;

  // Breadcrumb schema URLs use the same un-prefixed slugs as EN for now —
  // schema generator prefixes baseUrl + path. Phase 3 will revisit.
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Reports", url: "reports" },
    { name: breadCrumb || slug, url: `${slug}` },
  ]);

  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);
  const authorRefs = authorPersonSchemas.map((p) => ({ id: p["@id"] }));

  // jsonDateModified (2026-07-22): dedicated API field (camelCase, confirmed)
  // that drives the JSON-LD `dateModified` — and NOTHING else on the page. NOT
  // yet returned by prod (backend ships it later); when absent the schema omits
  // dateModified.
  const jsonDateModified =
    ((data as Record<string, unknown>).jsonDateModified as string) || "";

  const reportSchema = generateReportSchema({
    name: data.MetaTitle || title,
    description: data.MetaDescription || shortDescription,
    url: pageUrl,
    image: `${baseUrl}/banner-right-img-v2.webp`,
    datePublished: data.CreatedDate || "",
    // OLD (bug — used the CREATE date as dateModified; preserved per repo rule):
    //   dateModified: data.CreatedDate || "",
    dateModified: jsonDateModified,
    authorRefs,
  });

  const firstPrice = pricingData.length > 0
    ? String(pricingData[0].ClusterPrice)
    : undefined;

  const productSchema = generateProductSchema({
    name: title,
    description: data.MetaDescription || shortDescription,
    url: pageUrl,
    image: `${baseUrl}/banner-right-img-v2.webp`,
    category: Array.isArray(data.categories)
      ? data.categories.map((c: { CategoryName: string }) => c.CategoryName).filter(Boolean)
      : undefined,
    ...(firstPrice && firstPrice !== "Infinity" ? { price: firstPrice } : {}),
  });

  // FAQPage JSON-LD (ported from EN) — same `report_faqs` data the visible
  // <ProductFaqs/> renders; null when the report has no FAQs, so it's spread
  // into the @graph conditionally.
  const faqSchema = generateFaqSchema(
    reportFaqs as API_ProductFaqs[] | null | undefined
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
            ...authorPersonSchemas,
            // FAQPage — omitted entirely when the report has no FAQs.
            ...(faqSchema ? [faqSchema] : []),
          ],
        }}
      />
      <ScrollToTop slug={slug} />
      {resolveMcrDesign(data, slug) === "new" ? (
        <Mcr6Shell>
          <Mcr6Container {...pageData} slug={slug} whyStats={whyStats} langCode={langCode ?? undefined}>
            {children}
          </Mcr6Container>
        </Mcr6Shell>
      ) : (
        <MCRReportsContainer {...pageData} slug={slug}>
          {children}
        </MCRReportsContainer>
      )}
    </>
  );
}
