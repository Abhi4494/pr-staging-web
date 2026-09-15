"use client";
// ============================================================================
// PtEnquireTrigger — 2026-09-15
// ----------------------------------------------------------------------------
// Turns the Enquire CTA button into a "Download Free Sample" popup instead of
// a navigation to /pricerequest, matching what production's PriceCarousel CTA
// has done since 2026-08-25 (commit 320560f8 → 094e7124 → 7ff31495) — same
// config (`downloadFreeSampleConfig`), same endpoint ("requestpt"), same
// Freshworks field contract. This route had no local client boundary for that
// state before (EnquireCard is a plain server function), so this is a small,
// self-contained client island — same pattern PriceCarousel uses locally
// (useState + PopupModalV2), not the Context-based BannerSamplePopupProvider
// (that one exists for CTAs built inside a SEPARATE server component, which
// isn't the case here — EnquireCard is composed in the same file as its
// caller).
// ============================================================================
import React, { useState } from "react";
import PopupModalV2 from "@/components/ui/common/popups/v2/PopupModalV2";
import { downloadFreeSampleConfig } from "@/components/ui/common/popups/v2/configs";

type Props = {
  productName: string;
  productId?: string | number;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
};

export default function PtEnquireTrigger({
  productName,
  productId,
  style,
  className,
  children,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} style={style} className={className}>
        {children}
      </button>
      <PopupModalV2
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        config={downloadFreeSampleConfig(productName ?? "", "Price Trends")}
        apiEndPoint="requestpt"
        ProductId={String(productId ?? "")}
        resourceName={productName ?? ""}
        resourceCategory="Price Trend Product"
      />
    </>
  );
}
