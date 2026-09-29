// import ReportSample from "@/components/ui/sections/report-sample/ReportSample";
import RequestSample from "@/components/ui/sections/report-sample/RequestSample";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import React from "react";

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
// layout — the base report page's URL, not this tab's own URL. Example
// flagged by the SEO team: /cost-analysis/ammonium-oxide-production-via-oxidation/requestsample
// was canonicalizing to /cost-analysis/ammonium-oxide-production-via-oxidation.
// Fixed to self-reference by switching to generateMetadata (same per-field
// override mechanism as robots above) and building the tab's own URL from
// `slug`.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; tab: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";

  return {
    alternates: {
      canonical: `${baseUrl}/cost-analysis/${slug}/requestsample`,
    },
    robots: { index: false, follow: false },
  };
}

// ISR (2026-07-10 — Phase 2 request-sample batch). The cost-analysis request
// sample tab (/cost-analysis/<slug>/requestsample) was rendering fully
// DYNAMICALLY. The parent /cost-analysis/[slug]/layout.tsx is already ISR
// (revalidate = 300 + generateStaticParams = () => []), but that config does
// NOT reach this segment: `[tab]` introduces a SECOND dynamic param, and
// generateStaticParams does not cascade — each dynamic segment level needs its
// own to be static-generable. So without the two exports below this `[tab]`
// route stayed `ƒ (Dynamic)` and re-rendered on every hit. `revalidate = 300`
// caches each rendered tab for 5 min (matches the parent + homepage).
// CRASH-PREFLIGHT: this page does ZERO server data fetch — it only reads the
// `tab` param and renders <RequestSample/> (tab === "requestsample") or
// notFound(). No headers()/cookies()/getRootUrl() anywhere, so the render is
// legally cacheable (no DYNAMIC_SERVER_USAGE risk); the parent layout owns the
// SSR fetch and is already ISR-safe. Reversible — delete the two exports to
// return to dynamic SSR.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is inert on a dynamic `[tab]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO tab combinations at
// build (build stays fast) while flipping the segment into ISR mode —
// `dynamicParams` defaults to true, so the first hit for any slug/tab renders
// on-demand AND caches for `revalidate` seconds. Mirrors the parent layout's
// own `() => []`.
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