import PCRProductRequestSample from "@/components/ui/sections/preseability-report/request-sample/RequestSample";
// 2026-06-22 — getRootUrl import retired here (still used by the /purchase/*
// pages which are dynamic, so the helper stays). Reason: getRootUrl() reads
// headers(), a per-request dynamic API. After the parent [slug]/layout.tsx was
// flipped to ISR (revalidate=300 + generateStaticParams=()=>[], commit
// d775229), this nested route inherited that config and Next started rendering
// it as ● (SSG/ISR). headers() inside a cacheable render is illegal →
// DYNAMIC_SERVER_USAGE → hard 500 on /…/request-sample in production. We now
// build the canonical from the env base URL instead (mirrors the parent
// layout's own canonical builder), so the route is legitimately static/ISR.
// import { getRootUrl } from "@/utils/api.helpers.server";
import React from "react";

// request-sample/page.tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // 2026-06-22 — env base URL instead of getRootUrl()/headers() (see import
  // note above). Same fallback the parent [slug]/layout.tsx uses for canonical.
  // OLD (preserved per never-delete-old-code rule):
  //   const rootUrl = await getRootUrl();
  const rootUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";

  return {
    title: `Request Sample - ${slug} | Procurement Resource`,
    description: `Request a sample for ${slug} production cost report`,
    robots: {
      index: false, // Don't index form pages
      follow: false, // Don't follow links on form pages
    },
    alternates: {
      canonical: `${rootUrl}/production-cost-report-store/${slug}/request-sample`,
    },
  };
}

function PCRProductRequestSamplePage() {
  return (
    <>
      <PCRProductRequestSample className="stn-pad-x pt-6" />
    </>
  );
}

export default PCRProductRequestSamplePage;
