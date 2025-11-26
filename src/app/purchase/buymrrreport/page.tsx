import { PageProps } from "@/interfaces";
import React from "react";

async function PaymentPage(props: PageProps) {
  const { searchParams } = await props.searchParams;

  console.log(searchParams, "vcsearch");

  return (
    <>
      <div>
        <div>{searchParams}</div>
      </div>
    </>
  );
}

export default PaymentPage;
