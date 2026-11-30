"use client";

import React from "react";
import Icon from "@/components/svgs";
import { handlePrint, handleShare } from "@/utils/helpers";
import Btn from "./Btn";

type Props = {
  className?: string;
  shareTitle?: string;
};

export default function SharePrintActions({ className = "" }: Props) {
  return (
    <>
      <Btn
        type="button"
        onClick={() => handleShare()}
        pressScale={0.97}
        className={`flex items-center gap-1 pr-4 ${className}`}
      >
        <Icon name="share" />
        Share
      </Btn>

      <Btn
        type="button"
        onClick={handlePrint}
        pressScale={0.97}
        className={`flex items-center gap-1 ${className}`}
      >
        <Icon name="print" />
        Print
      </Btn>
    </>
  );
}
