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
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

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