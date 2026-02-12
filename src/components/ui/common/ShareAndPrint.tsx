"use client";

import React from "react";
import Icon from "@/components/svgs";
import { handlePrint, handleShare } from "@/utils/helpers";

type Props = {
  className?: string;
  shareTitle?: string;
};

export default function SharePrintActions({ className = "" }: Props) {
  return (
    <>
      <button
        type="button"
        onClick={() => handleShare()}
        className={`flex items-center gap-1 pr-4 ${className}`}
      >
        <Icon name="share" />
        Share
      </button>

      <button
        type="button"
        onClick={handlePrint}
        className={`flex items-center gap-1 ${className}`}
      >
        <Icon name="print" />
        Print
      </button>
    </>
  );
}
