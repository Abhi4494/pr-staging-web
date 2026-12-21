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
import { requestSampleConfigV2 } from "@/components/ui/common/popups/v2/configs";
import RenderPopUp from "@/components/ui/common/popups";
import { MCR6_HERO_FORM_ID, MCR6_HERO_QUERY_TYPE } from "@/components/mcr6/Mcr6Forms";

const LEGACY = ["request-customisation", "ask-an-analyst", "inquiry-before-buying"];

export default function Mcr6Popup({ reportId, reportName }: { reportId: string; reportName: string }) {
  const [kind, setKind] = useState<string | null>(null);
  const [legacyOpen, setLegacyOpen] = useState(false);
  const closeSample = useCallback(() => setKind(null), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-open-popup]");
      if (!t) return;
      e.preventDefault();
      const k = t.dataset.popupKind || "sample";
      setKind(k);
      if (LEGACY.includes(k)) setLegacyOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const config = useMemo(() => requestSampleConfigV2(reportName, undefined, { formId: MCR6_HERO_FORM_ID, queryType: MCR6_HERO_QUERY_TYPE }), [reportName]);

  return (
    <>
      <PopupModalV2
        isOpen={kind === "sample"}
        onClose={closeSample}
        config={config}
        apiEndPoint="requestmrr"
        ReportId={String(reportId ?? "")}
        resourceName={reportName}
        resourceCategory="Manufacturing Report"
      />
      {kind && LEGACY.includes(kind) && (
        <RenderPopUp
          popUpName={kind}
          isOpen={legacyOpen}
          setIsOpen={(v) => { setLegacyOpen(!!(typeof v === "function" ? (v as (p: boolean) => boolean)(legacyOpen) : v)); if (!v) setKind(null); }}
          apiEndPoint="requestmrr"
          reportId={reportId}
          resourceName={reportName}
          resourceCategory="Manufacturing Report"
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
