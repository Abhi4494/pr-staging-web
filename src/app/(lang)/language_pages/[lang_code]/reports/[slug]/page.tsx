// ============================================================================
// Localized MCR report-summary page (mirror of /reports/[slug]/page.tsx).
//
// Behavior diff vs. /reports/[slug]/page.tsx:
//   - reads `lang_code` from params in addition to `slug`
//   - normalizes lang_code → MCRLangCode and passes it through to
//     fetchMCRReportSummary so the API returns the localized summary HTML
//
// Static UI text on this page (skeleton labels, "No data found") is NOT yet
// switched to t() — that's Phase 3 (static-translation wiring), per user
// instruction 2026-05-26 ("forget about static-translation for now").
// ============================================================================
"use client";

import NoSearchResults from "@/components/ui/common/defaults/NoSearchResults";
import {
  HeadingSkeleton,
  ImageSkeleton,
  ParaSkeleton,
  SkeletonContainer,
  UlSkeleton,
} from "@/components/ui/common/loader/LoaderV8";
import { ReportDetails } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import { fetchMCRReportSummary } from "@/lib/mcr/api";
import { normalizeLangCode } from "@/lib/mcr/lang";
import React from "react";

function LocalizedMCRReportPage({
  params,
}: {
  params: Promise<{ lang_code: string; slug: string }>;
}) {
  const { lang_code, slug } = React.use(params);
  const context = React.useContext(ReportDetails);

  // Normalize the URL segment to the typed MCRLangCode. If a user lands here
  // with an unknown segment (only possible by hitting /language_pages
  // directly bypassing the rewrite), normalizeLangCode returns null and we skip the
  // API call entirely — `context?.reportSummary` stays null and the page
  // renders the NoSearchResults state. The layout already calls notFound()
  // in that situation, so this is purely defensive.
  const langCode = normalizeLangCode(lang_code);

  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const body = {
      url: slug,
    };
    async function loadReportSummary() {
      if(context?.reportSummary !== null) return;
      try {
        setLoading(true);
        context?.setSimilarReportsLoading?.(true);
        // OLD (EN): fetchMCRReportSummary(body)
        // Localized: pass langCode as the 3rd positional arg → api.ts merges
        // it into the body so the backend returns localized summary HTML.
        const response = await fetchMCRReportSummary(
          body,
          undefined,
          langCode ?? undefined,
        );
        if (response && response.statusCode === 200) {
          const { data } = response;
          context?.setReportSummary(data.Description);
          context?.setReportSummaryfaqs(data.KeyQuestion);
          context?.setReportSummarytableData(data.TableData);
          context?.setSimilarReports?.(data.similar_report);
        } else {
          throw new Error("No Data Found");
        }
      } catch (err) {
        context?.setReportSummary(null);
        console.log(err);
      } finally {
        setLoading(false);
        context?.setSimilarReportsLoading?.(false);
      }
    }

    loadReportSummary();
  }, []);

  return (
    <>
      <div className="mcr-report-summary">
        {!loading ? (
          context?.reportSummary ? (
            <div
            className="text-justify"
              dangerouslySetInnerHTML={{
                __html: context.reportSummary || "",
              }}
            ></div>
          ) : (
            <div className="flex justify-center py-6 bg-gray-3">
              <NoSearchResults placeholder="No Report Summary found for given criteria." />
            </div>
          )
        ) : (
          <>
            <SkeletonContainer paraClassName="flex flex-col" className="space-y-2" line={4}>
              <HeadingSkeleton />
              <ParaSkeleton line={4} />
              <ImageSkeleton />
              <ParaSkeleton line={4} />
              <UlSkeleton line={4} className="" />
              <ParaSkeleton line={4} />
            </SkeletonContainer>
          </>
        )}
      </div>
    </>
  );
}

export default LocalizedMCRReportPage;
