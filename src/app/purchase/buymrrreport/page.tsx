import { PageProps } from "@/interfaces";
import { notFound } from "next/navigation";
import React from "react";

async function PaymentPage(props: PageProps) {
  const { reportid: reportId, licenseid: lId } = await props.searchParams;

  if(true){
    notFound();
  }

  return (
    <>
      <div>
        <div>
          <div>{reportId}</div>
          <div>{lId}</div>
        </div>
      </div>
    </>
  );
}

export default PaymentPage;
