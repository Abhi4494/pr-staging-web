import CheckoutForm from "@/components/ui/sections/purchase/CheckoutForm";
import { BuyMrrReport, PageProps } from "@/interfaces";
import { fetchBuyMrrReport } from "@/lib/purchase/api";
import { cnotout } from "@/utils/helpers";
import { notFound } from "next/navigation";
import React from "react";

async function PaymentPage(props: PageProps) {
  const { reportid: reportId, licenseid: lId } = await props.searchParams;

  cnotout(lId);

  const body = {
    ReportId: reportId as string,
  };

  const response = await fetchBuyMrrReport(body);
  if (!response) {
    notFound();
  }

  const data :BuyMrrReport =  response.data;

  return (
    <>
      <CheckoutForm {...data} />
    </>
  );
}

export default PaymentPage;
