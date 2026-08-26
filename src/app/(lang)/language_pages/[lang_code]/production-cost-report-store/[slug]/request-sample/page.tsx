// Localized PCR-PRODUCT request-sample page.
// Internal: language_pages/[lang_code]/production-cost-report-store/[slug]/request-sample
// Public URL: /{lang}/production-cost-report-store/{slug}/request-sample
//
// Mirrors the EN request-sample page but builds a lang-prefixed canonical. Form
// pages are noindex/nofollow (same as EN), so no hreflang is emitted here.
import PCRProductRequestSample from "@/components/ui/sections/preseability-report/request-sample/RequestSample";
import { normalizeLangCode, pathForProductionCostReport } from "@/lib/pcr/lang";
import { notFound } from "next/navigation";
import React from "react";

type LocalizedParams = Promise<{ lang_code: string; slug: string }>;

export async function generateMetadata({ params }: { params: LocalizedParams }) {
  const { lang_code, slug } = await params;
  const langCode = normalizeLangCode(lang_code);
  if (!langCode) return;

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://www.procurementresource.com";

  return {
    title: `Request Sample - ${slug} | Procurement Resource`,
    description: `Request a sample for ${slug} production cost report`,
    robots: {
      index: false, // Don't index form pages
      follow: false, // Don't follow links on form pages
    },
    alternates: {
      canonical: `${baseUrl}${pathForProductionCostReport(slug, langCode, "request-sample")}`,
    },
  };
}

async function LocalizedPCRProductRequestSamplePage({
  params,
}: {
  params: LocalizedParams;
}) {
  const { lang_code } = await params;
  if (!normalizeLangCode(lang_code)) notFound();

  return (
    <>
      <PCRProductRequestSample className="stn-pad-x pt-6" />
    </>
  );
}

export default LocalizedPCRProductRequestSamplePage;
