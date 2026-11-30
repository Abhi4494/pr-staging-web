// import ReportSample from "@/components/ui/sections/report-sample/ReportSample";
import RequestSample from "@/components/ui/sections/report-sample/RequestSample";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import React from "react";
import { normalizeLangCode, pathForCostAnalysis } from "@/lib/pcr/lang";

// SEO (2026-06-02 — SEO team priority request):
//   The "Request Sample" tab (e.g. /cost-analysis/<slug>/requestsample) is a
//   thin, duplicate-of-the-report page that must NOT be indexed. The parent
//   layout's generateMetadata sets robots from the backend seoData
//   (index/follow), which would otherwise let this tab be indexed/followed.
//
//   Next.js App Router merges metadata per-field from the nearest segment, so
//   defining `robots` here at the page (tab) level OVERRIDES only the parent
//   layout's robots for this route — the main report page keeps its CMS-driven
//   index/follow untouched. This route only ever serves tab === "requestsample"
//   (anything else falls through to notFound() below), so this safely covers
//   EVERY report's Request Sample tab, not just one slug.
//
// SEO (2026-09-29 — SEO team follow-up): canonical was ALSO missing an
// override, so it inherited seoData.CanonicalUrl from the parent [slug]
// layout — the base (localized) report page's URL, not this tab's own URL.
// Mirrors the EN cost-analysis/[slug]/[tab]/page.tsx fix. `pathForCostAnalysis`
// (same helper the parent layout uses for the nav tab href / hreflang) builds
// the correct `/{lang}/cost-analysis/{slug}/requestsample` path, defaulting
// to EN (no lang prefix) if `lang_code` doesn't resolve.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang_code: string; slug: string; tab: string }>;
}): Promise<Metadata> {
  const { lang_code, slug } = await params;
  const langCode = normalizeLangCode(lang_code) || "EN";
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";

  return {
    alternates: {
      canonical: `${baseUrl}${pathForCostAnalysis(slug, langCode, "requestsample")}`,
    },
    robots: { index: false, follow: false },
  };
}

// ISR (2026-07-10 — Phase 4 localized-twin batch). Mirrors the EN
// cost-analysis/[slug]/[tab]/page.tsx ISR config. The `[tab]` segment adds a new
// dynamic param the parent [slug] layout's gSP doesn't cover, so this route
// rendered fully DYNAMICALLY. `revalidate = 300` caches each rendered tab 5 min.
// CRASH-PREFLIGHT: this page does ZERO server fetch — it only reads `tab` and
// renders <RequestSample/> (tab === "requestsample") or notFound(); no headers()/
// cookies()/getRootUrl() anywhere, and the parent layout owns the (ISR-safe)
// data fetch. Reversible — delete the two exports.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT on a dynamic `[tab]` segment
// without generateStaticParams. Returning `[]` prerenders ZERO (lang, slug, tab)
// combos at build while flipping the segment into ISR mode: `dynamicParams`
// defaults to true, so the first hit renders on-demand AND caches for
// `revalidate` seconds. Mirrors the EN route's `() => []`.
export async function generateStaticParams() {
  return [];
}

function PCRTabSection({ params }: { params: Promise<{ tab: string }> }) {
  const { tab } = React.use(params);

  if (tab === "requestsample") {
    return (
      <>
        <RequestSample className="bg-white px-4 py-4 rounded-b-xl rounded-tr-xl border border-gray-4" />
    </>
    );
  } else {
    return notFound();
  }
}

export default PCRTabSection;

// <>
// <ReportSample
//   className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
// />
// </>