"use client";
/**
 * Lead popups of the PCR v6 product page — the site's EXISTING popups, nothing re-implemented. Listens for every `[data-open-popup]` click
 * inside the page and opens, by `data-popup-kind`:
 *   "sample" (default)        -> PopupModalV2 + requestSampleConfigV2: same Freshworks identity as the PCR-product banner popup / request-sample page
 *                                (formId pcr-product-request-sample-form, queryType "Request Sample - Product", endpoint pcrproduct, ProductId)
 *   "report-sample"           -> same popup for ONE process-wise report (button carries data-report-id / data-report-name): endpoint pcrreport,
 *                                ReportId, formId pcr-report-request-sample-form, queryType "Request Sample - Production Cost Report", category "PCR Report"
 *                                — identical to the cost-analysis banner popup.
 *   "request-customisation" | "ask-an-analyst" | "inquiry-before-buying" -> RenderPopUp (the three legacy popups, exactly as PCRPageContainer opens
 *                                them: endpoint pcrproduct, productId, resourceCategory "Product").
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import PopupModalV2 from "@/components/ui/common/popups/v2/PopupModalV2";
import { requestSampleConfigV2 } from "@/components/ui/common/popups/v2/configs";
import RenderPopUp from "@/components/ui/common/popups";
import { PCR6_HERO_FORM_ID, PCR6_HERO_QUERY_TYPE, PCR6_RESOURCE_CATEGORY } from "@/components/pcr6/Pcr6Forms";

const LEGACY = ["request-customisation", "ask-an-analyst", "inquiry-before-buying"];
const REPORT_FORM_ID = "pcr-report-request-sample-form";
const REPORT_QUERY_TYPE = "Request Sample - Production Cost Report";

export default function Pcr6Popup({ productId, productName, titleSuffix }: { productId: string; productName: string; titleSuffix?: string }) {
  const [kind, setKind] = useState<string | null>(null);
  const [report, setReport] = useState<{ id: string; name: string } | null>(null);
  const [legacyOpen, setLegacyOpen] = useState(false);
  // "Explore Other Production Cost Reports" buttons carry data-product-id/-name: the sample popup is then for THAT product (2026-12-22).
  const [other, setOther] = useState<{ id: string; name: string } | null>(null);
  const closeSample = useCallback(() => setKind(null), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-open-popup]");
      if (!t) return;
      e.preventDefault();
      const k = t.dataset.popupKind || "sample";
      setOther(k === "sample" && t.dataset.productId ? { id: t.dataset.productId, name: t.dataset.productName || "" } : null);
      if (k === "report-sample") setReport({ id: t.dataset.reportId || "", name: t.dataset.reportName || "" });
      setKind(k);
      if (LEGACY.includes(k)) setLegacyOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const productConfig = useMemo(() => requestSampleConfigV2(other?.name || productName, other ? undefined : titleSuffix, { formId: PCR6_HERO_FORM_ID, queryType: PCR6_HERO_QUERY_TYPE }), [productName, titleSuffix, other]);
  const reportConfig = useMemo(() => requestSampleConfigV2(report?.name || productName, undefined, { formId: REPORT_FORM_ID, queryType: REPORT_QUERY_TYPE }), [report, productName]);

  return (
    <>
      <PopupModalV2
        isOpen={kind === "sample"}
        onClose={closeSample}
        config={productConfig}
        apiEndPoint="pcrproduct"
        ProductId={String(other?.id || productId || "")}
        resourceName={other?.name || productName}
        resourceCategory={PCR6_RESOURCE_CATEGORY}
      />
      <PopupModalV2
        isOpen={kind === "report-sample" && !!report}
        onClose={closeSample}
        config={reportConfig}
        apiEndPoint="pcrreport"
        ReportId={report?.id || ""}
        resourceName={report?.name || ""}
        resourceCategory="PCR Report"
      />
      {kind && LEGACY.includes(kind) && (
        <RenderPopUp
          popUpName={kind}
          isOpen={legacyOpen}
          setIsOpen={(v) => { setLegacyOpen(!!(typeof v === "function" ? (v as (p: boolean) => boolean)(legacyOpen) : v)); if (!v) setKind(null); }}
          apiEndPoint="pcrproduct"
          productId={productId}
          resourceName={productName}
          resourceCategory={PCR6_RESOURCE_CATEGORY}
          titleSuffix={titleSuffix || ""}
        />
      )}
    </>
  );
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * Event delegation instead of per-button handlers: ONE `click` listener on `document` looks for the nearest ancestor with
 * `[data-open-popup]`. That is why the server-rendered sections (hero, pricing, FAQ…) can open popups without being client components.
 * `e.preventDefault()` stops the "#get-report" anchor jump. `data-popup-kind` picks the popup (default "sample").
 *
 * Two popup systems coexist on purpose:
 *   - "sample"  -> PopupModalV2 (new popup stack), config from requestSampleConfigV2 with the SAME formId/queryType as the hero form,
 *                  so Freshworks sees an identical lead no matter which button was clicked.
 *   - the other three -> RenderPopUp (legacy popups, exactly like the old container). `legacyOpen` is separate state because RenderPopUp
 *     wants a setIsOpen that may receive a boolean OR an updater function; the inline setIsOpen normalises both and clears `kind` on close.
 * All four post to endpoint `requestmrr` with the report id, so every lead lands in the same place.
 */

/*
 * NOTE 1 (2026-12-22, PCR v6): the notes above describe the MCR original (endpoint requestmrr / ReportId). PCR differences: "sample" ->
 * endpoint pcrproduct + ProductId, "report-sample" (process-wise report rows; button carries data-report-id / data-report-name) -> endpoint
 * pcrreport + ReportId with the cost-analysis banner's formId/queryType, the three legacy popups -> pcrproduct + productId + category "Product"
 * (as PCRPageContainer opens them). resourceName is the PRODUCT name (old behaviour), the popup heading is "<name> <titleSuffix>".
 */
