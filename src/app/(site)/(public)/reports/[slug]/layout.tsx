import MCRReportsContainer from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
// New (v6) report-detail design, switched per report by resolveMcrDesign() (API `is_ui_b`, env fallback MCR_NEW_DESIGN_SLUGS, kill switch
// MCR_FORCE_LEGACY_DESIGN=1). Both designs share this layout's ISR, metadata and JSON-LD; the old container stays the default. 2026-12-17.
import Mcr6Container from "@/components/mcr6/Mcr6Container";
import Mcr6Shell from "@/components/mcr6/Mcr6Shell";
import { resolveMcrDesign } from "@/lib/mcr/resolveDesign";
import { fetchWhyStats } from "@/lib/common/whyStats";
import { fetchPostPricingDetails } from "@/lib/common/api";
// "Latest Developments" card (2026-06-01): SSR first-page (limit 4) fetch for
// the right-column news card on this MCR report page. owner_type="mrr-report",
// owner_id=ReportId. Returns the items array already gated to [] on
// error/non-200/no-data, so the card hides cleanly when the endpoint has
// nothing (or isn't live yet). See api.sever.ts.
import { fetchServerLatestNewsFirstPage } from "@/lib/price-trends/api.sever";
import {
  fetchMCRReportCommonDetails,
  // fetchMCRReportSummary,
  // fetchMCRReportTOC,
} from "@/lib/mcr/api";
// Author Module wiring (2026-04-25):
//   `fetchMCRReportAuthors` fetches the authors array for an MCR report.
//   Cached 1h via createCachedHandler — repeat visits are free.
//   Returns null on any failure path; the UI wrappers degrade silently.
//   `hasPublicProfile` — editorial gate set by user 2026-04-25: only
//   authors with BOTH author_slug AND linkedin_url are surfaced anywhere
//   in the UI. See predicate JSDoc in author/api.ts for the full rule.
import {
  fetchMCRReportAuthors,
  hasPublicProfile,
  type Author,
} from "@/lib/author/api";
import { UrlParams } from "@/types";
// pageNotFound (2026-07-29): shared noindex "Page Not Found" metadata object.
// Returned from generateMetadata's fail paths so a bogus /reports/<slug> emits
// a proper noindex title instead of falling through to the parent listing
// title ("Manufacturing Reports | …") — matches production-cost-report-store
// and resource-center, which already do this.
import { pageNotFound, pageTemporarilyUnavailable } from "@/utils/helpers";

// import { generatePageMetaData } from "@/utils/api.helpers";
import Image from "next/image";
import ScrollToTop from "@/components/ui/common/defaults/ScrollToTop";
import { notFound } from "next/navigation";
// Inline transient-failure fallback (2026-09-08): this route is ISR
// (revalidate + generateStaticParams => []), and a thrown error during a
// slug's first-ever on-demand generation does NOT reach error.tsx — Next
// falls back to its own generic unbranded 500 page instead (verified
// empirically: same throw pattern rendered the branded error.tsx fine on a
// non-ISR route, but raw-500'd here). So on a transient fetch failure we
// catch it here and return the fallback as normal page content.
// `unstable_noStore()` was tried first to keep this response out of the ISR
// cache, but calling it during an on-demand ISR generation pass throws its
// own hard, unhandled `DYNAMIC_SERVER_USAGE` error (that mechanism is for
// opting a normally-static render dynamic, not for a render that's already
// running as part of static generation) — verified empirically, worse
// outcome than what it was meant to fix. `revalidatePath(this route's path)`
// does not hit that conflict: it doesn't demand the CURRENT render go
// dynamic, it just marks the just-cached entry stale for the next request.
// Empirically verified end-to-end: fallback served + cached (as any
// successful generation would be) → next request still serves the stale
// fallback but triggers a background regen → the request after THAT gets
// fresh real content. So the worst-case staleness after the backend
// recovers is ~1 extra stale request, not the full 24h `revalidate` window.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import { seoImage, seoImageObj } from "@/utils/helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
// FAQPage JSON-LD (2026-06-01) — built from the same `report_faqs` array the
// visible <ProductFaqs/> accordion uses (see resource-center for the pattern).
import { generateFaqSchema } from "@/lib/seo-data/faqSchema";
import type { API_ProductFaqs } from "@/interfaces";
import { generateReportSchema } from "@/lib/seo-data/reportSchema";
import { generateProductSchema } from "@/lib/seo-data/productSchema";
// Author Module JSON-LD (2026-04-25):
//   `generateAuthorsPersonSchemas` → Person nodes for each filtered author,
//   spread into the @graph alongside breadcrumb/report/product schemas so
//   crawlers pick them up as standalone entities.
//   The Person nodes also expose stable `@id`s that the Report's `author`
//   field references, giving Google the article-author attribution it
//   needs for E-E-A-T rich-result eligibility.
import { generateAuthorsPersonSchemas } from "@/lib/seo-data/authorSchema";
// Rich CTA slotted into the banner's right column, beneath the book
// image (2026-05-27 — user request to add an in-banner CTA on the
// MCR + PCR-product RD pages). Visible on desktop only (mirrors the
// image's `hidden lg:flex`), so mobile banner height is unchanged.
// Factory icon picked because MCR detail = manufacturing-plant
// project report ("Explore Plant Setup Costs" reads as setup cost
// guidance for a physical plant).
import BannerCta from "@/components/ui/common/BannerCta";
import { Factory } from "lucide-react";
// Localized routes (2026-05-26): the report-details response now ships a
// `language_versions[]` array listing every language this report has been
// translated into. We fold it into Next.js's `alternates.languages` so the
// EN page advertises reciprocal hreflang links to its translations.
// Canonical for EN is left as-is (API returns the correct URL for EN).
import {
  asStaticWords,
  buildHreflangAlternates,
  type LanguageVersion,
} from "@/lib/mcr/lang";

// ISR (2026-06-22 — LCP roadmap, RD-detail batch). See the full rationale on
// /resource-center/[slug]/page.tsx. Short version: this route was rendering
// fully dynamically (no `generateStaticParams` + no `revalidate` → Next has no
// cached copy to serve, so every request re-renders), which made field TTFB the
// dominant share of the failing mobile LCP. NOTE the directive lives HERE on the
// LAYOUT, not page.tsx: the MCR page.tsx is a "use client" component (segment
// config is server-only and ignored there), and this server layout is what does
// the SSR detail fetch + renders the banner/H1 LCP element. `revalidate = 300`
// makes Next render each slug once, cache the output for 5 min, and serve hits
// from cache with near-zero TTFB. Matches the homepage (revalidate = 300).
// Reversible — delete this line to return to dynamic SSR.
// REVALIDATE BUMP 300s → 86400s / full day (2026-07-30). MCR is a
// needs-improvement CrUX cluster (mobile LCP ~2.8s) that is TTFB + render-
// blocking-CSS bound — exactly what cache warmth improves. A 5-min window left
// lower-traffic report slugs cold on many visits (full axios re-render ~1.5s
// TTFB), dragging the p75; a full-day window keeps them warm at the edge.
// Report content isn't time-sensitive; admin-save staleness is covered by the
// manual /admin/revalidate path bust until on-demand purge lands
// (project_rd_ondemand_revalidation_deferred). Reversible.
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
// fast — no enumerating every report) while flipping the segment into ISR mode:
// `dynamicParams` defaults to true, so the first hit for any slug renders
// on-demand AND caches for `revalidate` seconds. Confirmed locally: route flips
// to `● (SSG)` and serves `s-maxage=300` + `x-nextjs-cache: MISS→HIT`.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;

  const body = {
    url: slug,
  };
  // const response = await fetchPostServerPriceTrendsProductDetail(apiBody);
  let response;
  try {
    response = await fetchMCRReportCommonDetails(body);
  } catch {
    // Transient (5xx/network) fetch failure: fallback metadata, no
    // revalidatePath call needed here — the layout body below (same
    // generation pass) handles that.
    return pageTemporarilyUnavailable;
  }

  // Null-guard (2026-06-22). `fetchMCRReportCommonDetails` returns `null` on a
  // non-200 / network error — including the backend's HTTP 404
  // `{"statusCode":404,"message":"Report details not found!"}` for any unknown
  // report slug. Reading `response.data` on that null threw an UNCAUGHT
  // TypeError ("Cannot read properties of null (reading 'data')") inside
  // generateMetadata, surfacing as a hard 500 on every non-existent
  // /reports/<slug> (bots, typos, stale links). The layout BODY below already
  // fail-softs via `if (!response) notFound()`, but generateMetadata runs FIRST
  // and crashed before the body's guard could turn it into a 404. Returning
  // here yields empty metadata (no crash) and lets the body's notFound()
  // produce a clean 404. This is the ONLY RD detail route with the gap — the
  // others' fetchers return an object/guarded value (never raw null), so they
  // 200 on bad slugs rather than crash.
  // (2026-07-29) Return the shared noindex pageNotFound object instead of bare
  // `return;` so the 404-bound page gets a "Page Not Found" title rather than
  // the parent "Manufacturing Reports" listing title.
  if (!response) return pageNotFound;

  // const { price_trend_seo_data: seoData } = response.data;
  const seoData = response.data;

  if (!seoData) return pageNotFound;

  // Hreflang alternates from `language_versions[]` (2026-05-26). Empty/missing
  // → undefined → spread is a no-op → field omitted entirely (per "skip when
  // empty" decision — legacy EN-only reports stay alternates-free).
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const hreflangLanguages = buildHreflangAlternates(
    seoData.language_versions as LanguageVersion[] | undefined,
    baseUrl,
  );

  return {
    title: seoData.MetaTitle,
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
      // OLD (preserved per memory rule): alternates had only `canonical`.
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

export default async function MCRReportDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const body = {
    url: slug,
  };

  // -----------------------------------------------------------------------
  // Parallel fetch: commonDetails + authors. Both depend on `slug` only,
  // so there's no reason to await them serially. `Promise.all` is fine here
  // because:
  //   - commonDetails failure → `notFound()` below (page must die)
  //   - authors failure → handler returns null → wrappers render nothing
  //   - therefore an "all" rejection only happens if commonDetails throws,
  //     which we want to bubble (the report itself can't render).
  // CWV: this saves one network roundtrip on cold cache vs. sequential.
  // -----------------------------------------------------------------------
  // const response = await fetchMCRReportCommonDetails(body);  // old serial path, preserved per memory rule
  let response, authorsEnvelope;
  try {
    [response, authorsEnvelope] = await Promise.all([
      fetchMCRReportCommonDetails(body),
      fetchMCRReportAuthors(slug),
    ]);
  } catch {
    // Transient (5xx/network) fetch failure. See the import-site comment
    // above for why this is an inline render + revalidatePath rather than a
    // thrown error relying on error.tsx.
    try {
      revalidatePath(`/reports/${slug}`);
    } catch {
      // Best-effort: even if this fails, the fallback below still renders —
      // worst case the entry stays cached for the full revalidate window
      // instead of self-healing after ~1 extra request.
    }
    return <TransientErrorFallback />;
  }

  // const response = await fetchMCRReportSummary(body);
  // // if (response.statusCode !== 200) return ;
  if (!response) notFound();
  if (response.statusCode !== 200) notFound();
  const data = response.data;
  // Crash-hardening (2026-07-29): the envelope can be `{ statusCode: 200,
  // data: null }` (200 HTTP but empty inner payload) — the statusCode gate
  // above does NOT cover that, and the destructure below (`const { ReportId,
  // … } = data`) would throw "Cannot destructure property of null" → hard 500.
  // Both generateMetadata functions already guard this same value with
  // `if (!seoData) return;`; mirror it here so the empty-data case is a clean
  // 404 instead of a server crash.
  if (!data) notFound();

  // Narrow the authors envelope to a typed array. The handler guarantees
  // `data` is `Author[]` when statusCode === 200 + non-empty, otherwise
  // returns null entirely.
  // const authors = (authorsEnvelope?.data as Author[] | undefined) ?? null;  // pre-filter version (preserved per memory rule)

  // Editorial gate (user spec 2026-04-25): drop any author missing
  // `author_slug` OR `linkedin_url`. Filter applied ONCE here at the
  // data boundary so AuthorsSection + WrittenBySection both consume the
  // same already-filtered array — no duplicated filter logic in the
  // wrappers, and the count-based branching (1 vs 2+ authors) inside
  // each wrapper operates on the post-filter count by definition.
  // `null` (handler error) and an empty post-filter array both flow into
  // the wrappers as "render nothing" — banner and below-summary section
  // both vanish, no fallback UI, no shift.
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
    // similar_report: similarReports,
    BreadCrumb: breadCrumb,
    // KeyQuestion: reportSummaryfaqs,
    // TableData: reportSummarytableData,
    ClusterId: cId,
    // `report_faqs` on report/mrr/report-details — the MCR analog of
    // price-trend's `product_faqs`. Same CMS feature + (presumed) same
    // {id, faq_heading, faq_content} shape; currently empty for every
    // report (backend not yet populated). Threaded down so the shared
    // ProductFaqs accordion self-hides until it's filled, with no shell.
    report_faqs: reportFaqs,
  } = data;

  // Pricing + Latest-Developments first page, in parallel — both depend only
  // on post-summary data (cId / ReportId) and neither blocks the other. The
  // news fetch is fully fail-soft (resolves to [] on any error/non-200), so it
  // can never reject this Promise.all or break the page.
  const design = resolveMcrDesign(data, slug);
  const whyStats = design === "new" ? await fetchWhyStats() : undefined; // "Why Procurement Resource" counters (v6 only)
  const [pricingResponse, latestNews] = await Promise.all([
    fetchPostPricingDetails({
      price_type: "MRR",
      ClusterId: cId || "",
    }),
    // v6 design has no Latest Developments card -> skip the fetch for it (old design unchanged). OLD: fetchServerLatestNewsFirstPage("mrr-report", id, 4),
    design === "new" ? Promise.resolve([] as Awaited<ReturnType<typeof fetchServerLatestNewsFirstPage>>) : fetchServerLatestNewsFirstPage("mrr-report", id, 4),
  ]);
  const pricingData = Array.isArray(pricingResponse) ? pricingResponse : [];

  // const tocResponse = await fetchMCRReportTOC(body);

  const pageData = {
    id,
    reportName: breadCrumb || "",
    bannerData: {
      h1text: shortTtitle,
      // paraText: shortDescription,
      paraText: title,
      breadcrumbsList: [
        { name: "home", href: "/", isCurrent: false },
        { name: "Reports", href: "/reports", isCurrent: false },
        { name: breadCrumb, isCurrent: true },
      ],
      sectionClassName: "pr-gradient-1 text-white mb-0",
      containerClassName: ``,
      rowClassName: "flex flex-col md:flex-row",
      leftColClassName: "lg:w-2/3",
      rightColClassName: "hidden lg:flex lg:w-1/4",
      rightSection: (
        // 2026-05-27 — wrapped the book image in a flex-col so the new
        // BannerCta yellow pill can sit beneath it inside the right
        // column. Image dimensions LEFT UNTOUCHED (user feedback: image
        // size shouldn't change); the pill uses `w-full` so its width
        // matches the column (and therefore the image edges) — aligns
        // left/right edge-to-edge with the image above.
        // OLD (preserved per repo rule "never delete old code"):
        // <div className="min-w-[250px]">
        //   <Image
        //     src={"/mcr-book-image.webp"}
        //     alt="Production Cost Report"
        //     width={500}
        //     height={500}
        //     priority
        //   />
        // </div>
        <div className="min-w-[296px] flex flex-col gap-3">
          <Image
            src={"/mcr-book-image-v2.webp"} // Replace with your actual path
            alt="Production Cost Report"
            width={500}
            height={500}
            // `w-full h-auto` makes the image honor the wrapper's
            // width (`min-w-[250px]`) instead of its intrinsic 500×500
            // — so its left/right edges line up with the BannerCta
            // pill below (which is also `w-full` of the same wrapper).
            // Without this the image renders wider than the button
            // and the column reads visually misaligned (user feedback
            // 2026-05-27). Pattern lifted verbatim from the previously
            // commented-out className shown below.
            // OLD className (preserved per repo rule):
            // className="w-full xl:w-[85%] h-auto shadow-lg rounded-md"
            className="w-full h-auto"
            priority
          />
          {/* Request Sample CTA — same route the "Request Sample" tab
              in `tabsData` below uses (`/reports/${slug}/request-sample`),
              so clicking either path lands on the same `[tab]` child
              route. Label/icon picked for MCR (manufacturing plant
              project reports). */}
          <BannerCta
            href={`/reports/${slug}/request-sample`}
            label="Get a Free Plant Cost Sample"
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
    tabsData: [
      {
        index: 1,
        label: "Report Summary",
        href: `/reports/${slug}`,
        tab: "",
        isActive: true,
      },
      {
        index: 2,
        label: "Table of Contents",
        href: `/reports/${slug}/toc`,
        tab: "toc",
        isActive: true,
        // isActive: tocResponse.statusCode === 200,
      },
      {
        index: 3,
        label: "Pricing Details",
        href: `/reports/${slug}/pricing-details`,
        tab: "pricing-details",
        isActive: Array.isArray(pricingResponse),
      },
      {
        index: 4,
        label: "Request Sample",
        href: `/reports/${slug}/request-sample`,
        tab: "request-sample",
        isActive: true,
      },
    ],
    // similarReports,
    url,
    title,
    imageUrl,
    imageAltText,
    reportSummary: description,
    pricingData,
    // Author Module — surfaced to the client container via prop drilling.
    // `null` when handler swallowed an error or returned no authors;
    // both wrappers (AuthorsSection / WrittenBySection) handle null/empty
    // by rendering nothing, so consumers don't need defensive checks.
    authors,
    // MCR FAQ accordion data (see destructure note above). Default to []
    // at this boundary so the value is never undefined/null downstream;
    // the component still re-guards.
    reportFaqs: Array.isArray(reportFaqs) ? reportFaqs : [],
    // "Last Updated" banner line (user spec 2026-05-18). `ModifiedDate`
    // is already present on the report-details payload destructured into
    // `data` above — a pre-formatted human string (e.g. "December,
    // 2025"), so it's forwarded verbatim (no re-parsing). Falsy/missing
    // → "" so WrittenBySection drops the line entirely (no shell, no CLS).
    lastUpdated: data.ModifiedDate || "",
    // "Latest Developments" first-page items (SSR, limit 4). Threaded to the
    // client container, which hands it + ownerType="mrr-report" to the shared
    // card. Already []-gated → card self-hides on no-data/error.
    latestNews,
    // tocContent:
    //   tocResponse.statusCode === 200 ? tocResponse.data.TableOfContent : "",
    // reportSummaryfaqs,
    // reportSummarytableData,
  };

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";
  const pageUrl = `${baseUrl}/reports/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Reports", url: "reports" },
    { name: breadCrumb || slug, url: `${slug}` },
  ]);

  // Author Module JSON-LD (2026-04-25):
  //   Build standalone Person nodes for each FILTERED author (those that
  //   passed `hasPublicProfile` — guaranteed to have author_slug + linkedin_url).
  //   Each Person has a stable `@id` of `<base>/author/<slug>#person`.
  //   Empty array when `authors` is null/empty → safe to spread either way.
  const authorPersonSchemas = generateAuthorsPersonSchemas(authors, baseUrl);

  // Build the array of `@id` refs the Report schema's `author` field
  // points at. Google resolves these refs against the Person nodes also
  // sitting in the @graph below. When no authors → empty array →
  // generateReportSchema falls back to the Organization author.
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
    // Pass the Person `@id` refs so the Report's `author` field is an
    // array of references instead of the default Organization. Backwards
    // compatible: empty/missing → Organization fallback inside the generator.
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

  // FAQPage — same `report_faqs` data the visible <ProductFaqs/> renders; null
  // when the report has no FAQs, so it's spread into the @graph conditionally.
  const faqSchema = generateFaqSchema(
    reportFaqs as API_ProductFaqs[] | null | undefined
  );

  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          // OLD (preserved per memory rule): @graph without Person nodes.
          // "@graph": [breadcrumbSchema, reportSchema, productSchema],
          // Author Module: spread the Person nodes into the @graph so
          // crawlers can resolve the `@id` refs that reportSchema.author
          // points at. When `authorPersonSchemas` is empty (no qualifying
          // authors), the spread is a no-op and the @graph reduces to
          // the prior 3-element shape.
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
      {design === "new" ? (
        <Mcr6Shell>
          <Mcr6Container {...pageData} slug={slug} whyStats={whyStats} staticWords={asStaticWords((data as Record<string, unknown>).static_words)}>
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
