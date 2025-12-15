"use client";
import React from "react";
import CommonFaq from "../../common/faqs/Index";
import { spendSteps } from "./SpendData";

interface Step {
  title: string;
  description?: string[];
}

const SpendFaq = () => {
  const steps: Step[] = spendSteps;

  return <CommonFaq steps={steps} />;
};

export default SpendFaq;
