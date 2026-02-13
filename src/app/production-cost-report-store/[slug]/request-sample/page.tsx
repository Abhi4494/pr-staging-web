import PCRProductRequestSample from "@/components/ui/sections/preseability-report/request-sample/RequestSample";
import { getRootUrl } from "@/utils/api.helpers.server";
import React from "react";

// request-sample/page.tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rootUrl = await getRootUrl();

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
