import PCRProductCheckoutForm from "@/components/ui/sections/purchase/pcr/PCRProductCheckoutForm";
import {
  BuyPcrProduct,
  CommonPricingPlan,
  PageProps,
  UserLicenseData,
} from "@/interfaces";
import {
  fetchPostPricingDetailsV2,
} from "@/lib/common/api";
import { fetchBuyPcrReport } from "@/lib/purchase/api";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React from "react";

async function PaymentPage(props: PageProps) {
  const { ProductId: productid, LicenseId: lId } = await props.searchParams;

  const body = {
    ProductId: productid as string,
  };

  const reportresponse = await fetchBuyPcrReport(body);

  if (!reportresponse) {
    notFound();
  }

  const data: BuyPcrProduct = reportresponse.data;

  const priceBody = {
    price_type: "PCR",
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
