// import PaymentFailed from '@/components/ui/sections/success/PaymentFailed';
import PaymentSuccess from "@/components/ui/sections/success/PaymentSuccess";
import { notFound } from "next/navigation";
import React from "react";

const SuccessPage = () => {
  if (true) {
    notFound();
  }

  return (
    <div>
      <PaymentSuccess />
      {/* <PaymentFailed/> */}
    </div>
  );
};

export default SuccessPage;
