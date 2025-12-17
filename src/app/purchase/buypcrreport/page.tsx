import PCRReportCheckoutForm from "@/components/ui/sections/purchase/pcr/PCRReportCheckoutForm";
import {
  BuyPcrReport,
  CommonPricingPlan,
  PageProps,
  UserLicenseData,
} from "@/interfaces";
import {
  fetchPostPricingDetailsV2,
} from "@/lib/common/api";
import { fetchBuyPcrReport } from "@/lib/purchase/api";
import { cnotout, isArrayValidAndNotEmpty } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React from "react";

async function PaymentPage(props: PageProps) {
  const { reportid: reportId, LicenseId: lId } = await props.searchParams;

  cnotout(lId);

  const body = {
    ReportId: reportId as string,
    ProductId:""
  };

  const reportresponse = await fetchBuyPcrReport(body);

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
    pricingResponse.data
  )
    ? pricingResponse.data
    : [];
  const userLicenseData: UserLicenseData[] = isArrayValidAndNotEmpty(
    pricingResponse.user_license_data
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
