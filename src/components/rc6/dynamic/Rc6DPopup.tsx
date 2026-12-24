"use client";

/**
 * Lead popup of the dynamic v6 page = the SAME popup the live RD page uses (PopupModalV2 -> PopupFormV2): its form, captcha, dial-code picker,
 * thank-you view and "use your business email" step (emailupdate) — nothing is re-implemented here. (2026-11-25, user decision: reuse the old
 * popup + its design.) This file only (a) listens for every `[data-open-popup]` click on the page and (b) builds the popup config for it.
 *
 * The NAME OF THE BUTTON that was clicked is the popup's sub-heading AND the `query_from_type` / Freshworks `cf_query_type` value, e.g. a
 * "Request Latest Prices" button sends query_from_type = "Request Latest Prices" (config.queryType overrides the derived value — PopupFormV2
 * feeds both the hidden input and the API body from it). Button name = `data-btn`, else its visible text with whitespace collapsed and a
 * trailing arrow (→ › » >) dropped.
 *
 * Heading: `data-popup-title` when the button sets one (e.g. "<Product> Price Drivers"), else "<Product> Price Trends" (name + suffix, like
 * PriceCarousel). Endpoint `requestpt` + `ProductId`, resourceCategory "Price Trend Product" — same contract as the live price-trend popup.
 *
 * Old design-skinned popup (FormProviderV2 + own thank-you/email step) was deleted 2026-11-25; recoverable from git history (Rc6DPopupFormStack.tsx).
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import PopupModalV2 from "@/components/ui/common/popups/v2/PopupModalV2";
import { downloadFreeSampleConfig } from "@/components/ui/common/popups/v2/configs";

type Opened = { title: string; custom: boolean; sub: string; queryType: string; productId?: string };

/** Name of the clicked button: data-btn, else visible text (whitespace collapsed, trailing arrow dropped). */
const btnName = (el: HTMLElement) =>
  (el.dataset.btn || el.textContent || "").replace(/\s+/g, " ").replace(/\s*[→›»>]+\s*$/, "").trim();

export default function Rc6DPopup({ productId, productName, secureNote, sendText }: { productId: number; productName: string; secureNote?: string; sendText?: string }) {
  const [opened, setOpened] = useState<Opened | null>(null);
  const close = useCallback(() => setOpened(null), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-open-popup]");
      if (!t) return;
      e.preventDefault();
      const customTitle = t.dataset.popupTitle || "";
      // data-popup-name / data-popup-product-id: a card for ANOTHER product (Related Commodities) — heading "<Name> Price Trends" + that product's id
      const otherName = t.dataset.popupName || "";
      const title = customTitle || otherName || productName;
      const btn = btnName(t);
      const sub = btn && btn !== title ? btn : t.dataset.popupSub || "Download Free Sample";
      setOpened({ title, custom: !!customTitle, sub, queryType: btn || sub, productId: t.dataset.popupProductId || undefined });
    };
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if ((e.key === "Enter" || e.key === " ") && el?.matches?.('[data-open-popup][role="button"],g[data-open-popup]')) {
        e.preventDefault();
        el.click();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [productName]);

  const config = useMemo(() => {
    const o = opened;
    // custom heading -> whole title, no suffix; default -> "<Product>" + "Price Trends"
    const base = downloadFreeSampleConfig(o?.title ?? productName, o?.custom ? "" : "Price Trends");
    return { ...base, subtitle: o?.sub ?? base.subtitle, queryType: o?.queryType ?? base.queryType, formId: "rc6-price-trend-popup-form", ...(secureNote ? { secureNote } : {}), ...(sendText ? { submitText: sendText } : {}) };
    // 2026-12-24: popup bottom trust line from static_words `your_data_is_secure_and_never_sold_or` (MCR/PCR key name; the RC API does not send it yet -> English fallback, set in Rc6DPage).
  }, [opened, productName, secureNote, sendText]);

  return (
    <PopupModalV2
      isOpen={!!opened}
      onClose={close}
      config={config}
      apiEndPoint="requestpt"
      ProductId={opened?.productId ?? String(productId ?? "")}
      resourceName={opened?.title ?? productName}
      resourceCategory="Price Trend Product"
    />
  );
}
