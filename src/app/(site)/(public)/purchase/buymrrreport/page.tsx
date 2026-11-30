import CheckoutForm from "@/components/ui/sections/purchase/CheckoutForm";
import {
  BuyMrrReport,
  CommonPricingPlan,
  PageProps,
  UserLicenseData,
} from "@/interfaces";
import { fetchPostPricingDetailsV2 } from "@/lib/common/api";
import { fetchBuyMrrReport } from "@/lib/purchase/api";
import { getRootUrl } from "@/utils/api.helpers.server";
import { cnotout, isArrayValidAndNotEmpty } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React, { cache } from "react";

// Create a cached version of the fetch function
const getCachedBuyMrrReport = cache(async (body: { ReportId: string }) => {
  return await fetchBuyMrrReport(body);
});

export async function generateMetadata(props: PageProps) {
  const { reportid: reportId, licenseid: lId } = await props.searchParams;

  const rootUrl = await getRootUrl();

  const body = {
    ReportId: reportId as string,
  };

  // Use cached version
  const reportresponse = await getCachedBuyMrrReport(body);

  if (reportresponse === null) return;
  if (reportresponse.statusCode !== 200) return;

  const seoData = reportresponse.data;

  if (seoData === undefined) return;
  if (!seoData) return;

  return {
    title: "Buy Report | Procurement Resource",
    description: "Buy Now",
    alternates: {
      canonical: `${rootUrl}/purchase/buymrrreport?reportid=${reportId}&licenseid=${lId}`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

async function PaymentPage(props: PageProps) {
  const { reportid: reportId, licenseid: lId } = await props.searchParams;

  cnotout(lId);

  const body = {
    ReportId: reportId as string,
  };

  // Use the same cached version - won't make a second API call!
  const reportresponse = await getCachedBuyMrrReport(body);

  if (!reportresponse) {
    notFound();
  }

  const data: BuyMrrReport = reportresponse.data;

  const priceBody = {
    price_type: "MRR",
    ClusterId: data.ClusterId,
  };
  const pricingResponse = await fetchPostPricingDetailsV2(priceBody);
  // OLD (latent crash, same shape as BuyProduct/page.tsx fix 2026-05-28):
  // fetchPostPricingDetailsV2 returns `null` on any backend failure (5xx,
  // timeout, network) — so accessing .statusCode unguarded would throw
  // "Cannot read properties of null (reading 'statusCode')" in prod.
  // if (
  //   pricingResponse.statusCode !== 200 ||
  //   pricingResponse.data === undefined
  // ) {
  //   notFound();
  // }

  // NEW: treat null/non-200 as a 404 (same end behavior, no crash)
  if (
    !pricingResponse ||
    pricingResponse.statusCode !== 200 ||
    pricingResponse.data === undefined
  ) {
    notFound();
  }
  const pricingData: CommonPricingPlan[] = isArrayValidAndNotEmpty(
    pricingResponse.data,
  )
    ? pricingResponse.data
    : [];
  const userLicenseData: UserLicenseData[] = isArrayValidAndNotEmpty(
    pricingResponse.user_license_data,
  )
    ? pricingResponse.user_license_data
    : [];

  return (
    <>
      <CheckoutForm
        {...data}
        lId={lId as string}
        priceData={pricingData}
        userLicenseData={userLicenseData}
      />
    </>
  );
}

export default PaymentPage;
