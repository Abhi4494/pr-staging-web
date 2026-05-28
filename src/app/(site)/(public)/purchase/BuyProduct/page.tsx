import PCRProductCheckoutForm from "@/components/ui/sections/purchase/pcr/PCRProductCheckoutForm";
import {
  BuyPcrProduct,
  CommonPricingPlan,
  PageProps,
  UserLicenseData,
} from "@/interfaces";
import { fetchPostPricingDetailsV2 } from "@/lib/common/api";
import { fetchBuyPcrReport } from "@/lib/purchase/api";
import { getRootUrl } from "@/utils/api.helpers.server";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React, { cache } from "react";

const getCachedBuyPcrProduct = cache(
  async (body: { ReportId: string; ProductId: string }) => {
    return await fetchBuyPcrReport(body);
  },
);

export async function generateMetadata(props: PageProps) {
  const { ProductId: productid, licenseid: lId } = await props.searchParams;

  const rootUrl = await getRootUrl();

  const body = {
    ReportId: "",
    ProductId: productid as string,
  };

  // Use cached version
  const reportresponse = await getCachedBuyPcrProduct(body);

  if (reportresponse === null) return;
  if (reportresponse.statusCode !== 200) return;

  const seoData = reportresponse.data;

  if (seoData === undefined) return;
  if (!seoData) return;

  return {
    title: "Buy Report | Procurement Resource",
    description: "Buy Now",
    alternates: {
      canonical: `${rootUrl}/purchase/BuyProduct?ProductId=${productid}&LicenseId=${lId}`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

async function PaymentPage(props: PageProps) {
  const { ProductId: productid, LicenseId: lId } = await props.searchParams;

  const body = {
    ProductId: productid as string,
    ReportId: "",
  };

  const reportresponse = await getCachedBuyPcrProduct(body);

  if (!reportresponse) {
    notFound();
  }

  const data: BuyPcrProduct = reportresponse.data;

  const priceBody = {
    price_type: "PCR",
  };
  const pricingResponse = await fetchPostPricingDetailsV2(priceBody);
  // OLD (crashed in prod 2026-05-28, digest 2878552697):
  // fetchPostPricingDetailsV2 returns `null` on any backend failure
  // (5xx, timeout, network) — so accessing .statusCode unguarded threw
  // "Cannot read properties of null (reading 'statusCode')".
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
      <PCRProductCheckoutForm
        {...data}
        lId={lId as string}
        priceData={pricingData}
        userLicenseData={userLicenseData}
      />
    </>
  );
}

export default PaymentPage;
