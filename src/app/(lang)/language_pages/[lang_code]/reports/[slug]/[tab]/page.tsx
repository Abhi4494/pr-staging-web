// ============================================================================
// Localized MCR tab route (mirror of /reports/[slug]/[tab]/page.tsx).
//
// Behavior diff vs. /reports/[slug]/[tab]/page.tsx:
//   - reads `lang_code` from params in addition to `tab`
//   - normalizes lang_code → MCRLangCode and passes it to fetchMCRReportTOC
//     so the TOC HTML comes back in the requested language
//
// Pre-existing routing quirks intentionally preserved here (mirroring EN):
//   - only "toc" and "request-sample" branches; "pricing-details" content
//     lives in MCRReportsContainerPage itself, not this file
//   - the final `if (["toc","request-sample"].includes(tab))` returning an
//     ErrorPage is a known inverted condition in the EN tree — not fixing it
//     here per user instruction "don't touch anything reports/[slug] or
//     reports/[slug]/[tab]" (2026-05-26)
//
// Static UI text ("No Data Found", placeholder) deferred to Phase 3.
// ============================================================================
"use client";
import ErrorPage from "@/components/ui/sections/error-404/ErrorPage";
import NoSearchResults from "@/components/ui/common/defaults/NoSearchResults";
import {
  SkeletonContainer,
  UlSkeleton,
} from "@/components/ui/common/loader/LoaderV8";
import { ReportDetails } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import RequestSample from "@/components/ui/sections/mcr-reports-detail/RequestSample";
import { fetchMCRReportTOC } from "@/lib/mcr/api";
import { normalizeLangCode } from "@/lib/mcr/lang";

import React from "react";

function LocalizedReportTab({
  params,
}: {
  params: Promise<{ lang_code: string; slug: string; tab: string }>;
}) {
  const { lang_code, tab } = React.use(params);
  const context = React.useContext(ReportDetails);

  // Normalize lang segment → MCRLangCode for the API call. Null defaults to
  // EN behavior (no lang_code in body) — only reachable on a direct
  // /language_pages hit; rewrite-served traffic always carries a valid segment.
  const langCode = normalizeLangCode(lang_code);

  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!context) return;

    const body = {
      // context.slug is hydrated by MCRReportsContainerPage from the layout
      // prop — works identically for both EN and localized trees because the
      // layout passes the bare report slug (no lang prefix) into the
      // container.
      url: context.slug,
    };
    async function loadReportSummary() {
      if (context?.reportToc !== null) return;
      try {
        setLoading(true);
        // OLD (EN): fetchMCRReportTOC(body)
        // Localized: pass langCode → backend returns localized TOC HTML.
        const response = await fetchMCRReportTOC(
          body,
          undefined,
          langCode ?? undefined,
        );
        if (response && response.statusCode === 200) {
          const { data } = response;
          context?.setReportToc(data.TableOfContent);
        } else {
          throw new Error("No Data Found");
        }
      } catch (err) {
        context?.setReportToc(null);
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    loadReportSummary();
  }, []);

  if (tab === "toc")
    return (
      <>
        <div className="mcr-report-toc rounded-xl border border-gray-4 bg-white p-6">
          {!loading ? (
            context?.reportToc ? (
              <div
                dangerouslySetInnerHTML={{
                  __html: context?.reportToc || "",
                }}
              ></div>
            ) : (
              <div className="flex justify-center py-6 bg-gray-3">
                <NoSearchResults placeholder="No Report table of content found for given criteria." />
              </div>
            )
          ) : (
            <>
              <SkeletonContainer className="flex flex-col gap-2 space-y-4">
                <UlSkeleton line={4} className="" ulHeading={true}>
                  <UlSkeleton line={4}></UlSkeleton>
                </UlSkeleton>
                <UlSkeleton line={4} ulHeading={true}></UlSkeleton>
                <UlSkeleton line={4} ulHeading={true}>
                  <UlSkeleton line={4}></UlSkeleton>
                </UlSkeleton>
                <UlSkeleton line={4} ulHeading={true}></UlSkeleton>
                <UlSkeleton line={4} ulHeading={true}></UlSkeleton>
              </SkeletonContainer>
            </>
          )}
        </div>
      </>
    );

  if (tab === "request-sample") {
    return (
      <>
        <RequestSample className="rounded-xl border border-gray-4 bg-white p-6" />
      </>
    );
  }

  // Mirrors EN bug (inverted condition) — intentionally preserved.
  if(["toc", "request-sample"].includes(tab)) {
    return (
      <ErrorPage />
    );
  }
}

export default LocalizedReportTab;
