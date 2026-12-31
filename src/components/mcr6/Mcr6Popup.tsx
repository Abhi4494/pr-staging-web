"use client";
/**
 * Lead popups of the MCR v6 page — the site's EXISTING popups, nothing re-implemented. Listens for every `[data-open-popup]` click inside
 * the page and opens, by `data-popup-kind`:
 *   "sample" (default)        -> PopupModalV2 + requestSampleConfigV2: same Freshworks identity as the MCR banner popup / request-sample page
 *                                (formId mcr-report-request-sample-form, queryType "Request Sample - Manufacturing Report")
 *   "request-customisation" | "ask-an-analyst" | "inquiry-before-buying" -> RenderPopUp (the three legacy popups, exactly as the old
 *                                container opens them: endpoint requestmrr, ReportId, resourceCategory "Manufacturing Report").
 * Endpoint `requestmrr` / `ReportId` for all four, so every lead lands where it did before.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import PopupModalV2 from "@/components/ui/common/popups/v2/PopupModalV2";
import { requestSampleConfigV2, requestCustomisationConfigV2, askOurAnalystConfigV2, inquiryBeforeBuyingConfigV2 } from "@/components/ui/common/popups/v2/configs";
import { tr, type McrWords } from "@/lib/mcr/tr";
// 2026-12-22 OLD (see note at bottom of file): import RenderPopUp from "@/components/ui/common/popups";
import { MCR6_HERO_FORM_ID, MCR6_HERO_QUERY_TYPE } from "@/components/mcr6/Mcr6Forms";


export default function Mcr6Popup({ reportId, reportName, w }: { reportId: string; reportName: string; w?: McrWords }) {
  const [kind, setKind] = useState<string | null>(null);
  const closeSample = useCallback(() => setKind(null), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-open-popup]");
      if (!t) return;
      e.preventDefault();
      const k = t.dataset.popupKind || "sample";
      setKind(k);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // 2026-12-22 (same approach as Rc6DPopup): ONE PopupModalV2 for all four kinds; the preset's English subline is overridden with the API
  // static word (blank/missing key -> the preset's own English). Presets keep their own formId/queryType, so the Freshworks payload is unchanged.
  const config = useMemo(() => {
    const sample = requestSampleConfigV2(reportName, undefined, { formId: MCR6_HERO_FORM_ID, queryType: MCR6_HERO_QUERY_TYPE });
    switch (kind) {
      case "request-customisation": { const c = requestCustomisationConfigV2(reportName); return { ...c, submitText: tr(w, "send_request", c.submitText || "Send Request"), secureNote: tr(w, "your_data_is_secure_and_never_sold_or", c.secureNote || "Your data is secure and never sold or shared."), subtitle: tr(w, "customization_request", c.subtitle) }; }
      case "ask-an-analyst": { const c = askOurAnalystConfigV2(reportName); return { ...c, submitText: tr(w, "send_request", c.submitText || "Send Request"), secureNote: tr(w, "your_data_is_secure_and_never_sold_or", c.secureNote || "Your data is secure and never sold or shared."), subtitle: tr(w, "ask_an_analyst", c.subtitle) }; }
      case "inquiry-before-buying": { const c = inquiryBeforeBuyingConfigV2(reportName); return { ...c, submitText: tr(w, "send_request", c.submitText || "Send Request"), secureNote: tr(w, "your_data_is_secure_and_never_sold_or", c.secureNote || "Your data is secure and never sold or shared."), subtitle: tr(w, "inquiry_before_buying_2", c.subtitle) }; }
      default: return { ...sample, submitText: tr(w, "send_request", sample.submitText || "Send Request"), secureNote: tr(w, "your_data_is_secure_and_never_sold_or", sample.secureNote || "Your data is secure and never sold or shared."), subtitle: tr(w, "download_free_sample_2", sample.subtitle) };
    }
  }, [reportName, kind, w]);

  return (
    <PopupModalV2
      isOpen={!!kind}
      onClose={closeSample}
      config={config}
      apiEndPoint="requestmrr"
      ReportId={String(reportId ?? "")}
      resourceName={reportName}
      resourceCategory="Manufacturing Report"
    />
  );
}

/* 2026-12-22 OLD (kept per repo rule) — the three legacy kinds opened through RenderPopUp:
 *   {kind && LEGACY.includes(kind) && (
 *     <RenderPopUp popUpName={kind} isOpen={legacyOpen}
 *       setIsOpen={(v) => { setLegacyOpen(!!(typeof v === "function" ? (v as (p: boolean) => boolean)(legacyOpen) : v)); if (!v) setKind(null); }}
 *       apiEndPoint="requestmrr" reportId={reportId} resourceName={reportName} resourceCategory="Manufacturing Report" />
 *   )}
 * RenderPopUp only added a portal shell + "discard unsaved input?" confirm on close around the same preset; its wrappers just passed
 * requestCustomisationConfigV2 / askOurAnalystConfigV2 / inquiryBeforeBuyingConfigV2(reportName) to PopupFormV2, which is what PopupModalV2 renders now.
 * The single <PopupModalV2> above replaced the separate "sample" modal + RenderPopUp so the sublines can be localized without touching shared popup files.
 */


