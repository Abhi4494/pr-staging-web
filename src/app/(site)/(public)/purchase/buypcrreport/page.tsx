import PCRReportCheckoutForm from "@/components/ui/sections/purchase/pcr/PCRReportCheckoutForm";
import {
  BuyPcrReport,
  CommonPricingPlan,
  PageProps,
  UserLicenseData,
} from "@/interfaces";
import { fetchPostPricingDetailsV2 } from "@/lib/common/api";
import { fetchBuyPcrReport } from "@/lib/purchase/api";
import { getRootUrl } from "@/utils/api.helpers.server";
import { cnotout, isArrayValidAndNotEmpty } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React, { cache } from "react";

const getCachedBuyPcrReport = cache(
  async (body: { ReportId: string; ProductId: string }) => {
    return await fetchBuyPcrReport(body);
  },
);

export async function generateMetadata(props: PageProps) {
  const { reportid: reportId, licenseid: lId } = await props.searchParams;

  const rootUrl = await getRootUrl();

  const body = {
    ReportId: reportId as string,
    ProductId: "",
  };

  // Use cached version
  const reportresponse = await getCachedBuyPcrReport(body);

  if (reportresponse === null) return;
  if (reportresponse.statusCode !== 200) return;

  const seoData = reportresponse.data;

  if (seoData === undefined) return;
  if (!seoData) return;

  return {
    title: "Buy Report | Procurement Resource",
    description: "Buy Now",
    alternates: {
      canonical: `${rootUrl}/purchase/buypcrreport?reportid=${reportId}&LicenseId=${lId}`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

async function PaymentPage(props: PageProps) {
  const { reportid: reportId, LicenseId: lId } = await props.searchParams;

  cnotout(lId);

  const body = {
    ReportId: reportId as string,
    ProductId: "",
  };

  const reportresponse = await getCachedBuyPcrReport(body);

  if (!reportresponse) {
    notFound();
  }

  const data: BuyPcrReport = reportresponse.data;

  const priceBody = {
    price_type: "PCR",
    ClusterId: data.ClusterId,
  };
  const pricingResponse = await fetchPostPricingDetailsV2(priceBody);
  if (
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
      <PCRReportCheckoutForm
        {...data}
        lId={lId as string}
        priceData={pricingData}
        userLicenseData={userLicenseData}
      />
    </>
  );
}

export default PaymentPage;
