"use client";
/**
 * Post-submit popup for the MCR hero form (copy of Rc6DPostSubmitPopup — same flow, MCR defaults):
 *   a) business-email field ONLY when the submit response said showCorporateStep (personal address) -> `emailupdate`
 *      (body key `ReportId` carries the RequestSampleId; TypeId comes from the response — MCR = 1, used as fallback);
 *   b) "Any Additional Requirements" textarea, always shown -> `messageupdate`.
 * One "Submit" sends whichever are filled (email first), then `onDone` (redirect to /thank-you). Skip / backdrop = `onDone` straight away.
 */
import React, { useState } from "react";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { EMAIL_MAX_LENGTH, EMAIL_PATTERN, sanitizeEmailCharacters } from "@/utils/helpers";
import { type PcrWords } from "@/lib/pcr/tr";
// User spec 2026-12-23: form fields / form copy stay ENGLISH on every language. Local stand-in for tr(): always the English text (see note at bottom).
const tr = (_w: PcrWords, _key: string, fallback: string): string => fallback;

const PCR_TYPE_ID = "5"; // PCR product (ids 2026-12-22: 1 = MCR, 3 = PCR report, 5 = PCR product; was "3" = report, wrong)

export type SubmitInfo = { corporateStep: boolean; requestSampleId: string; typeId: string | null };

export function parseSubmitInfo(response: unknown): SubmitInfo {
  const res = (response || {}) as { showCorporateStep?: boolean | string; RequestSampleId?: string | number; TypeId?: string | number | null; data?: { showCorporateStep?: boolean | string; RequestSampleId?: string | number; TypeId?: string | number | null } | null };
  const nested = res.data || {};
  const step = res.showCorporateStep ?? nested.showCorporateStep;
  const id = nested.RequestSampleId ?? res.RequestSampleId;
  const typeId = nested.TypeId ?? res.TypeId;
  return {
    corporateStep: step === true || step === "true",
    requestSampleId: id === undefined || id === null ? "" : String(id),
    typeId: typeId === undefined || typeId === null ? null : String(typeId),
  };
}

export default function Pcr6PostSubmitPopup({ info, emailOnRecord, onDone, w }: { info: SubmitInfo; emailOnRecord: string; onDone: () => void; w?: PcrWords }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const nextEmail = info.corporateStep ? email.trim() : "";
    const nextMessage = message.trim();
    if (nextEmail && !EMAIL_PATTERN.test(nextEmail)) { setAlert("Please enter a valid email address."); return; }
    setAlert("");
    setBusy(true);
    try {
      if (nextEmail && nextEmail.toLowerCase() !== emailOnRecord.trim().toLowerCase()) {
        await fetchQuickFormAPI("emailupdate", { ReportId: info.requestSampleId, company_email: nextEmail, TypeId: info.typeId ?? PCR_TYPE_ID });
      }
      if (nextMessage) await fetchQuickFormAPI("messageupdate", { ReportId: info.requestSampleId, Message: nextMessage, TypeId: info.typeId ?? PCR_TYPE_ID });
      onDone();
    } catch (err) {
      setAlert(err instanceof Error && err.message ? err.message : "Could not save. Please try again or skip.");
      setBusy(false);
    }
  };

  return (
    <div className="modal open" role="dialog" aria-modal="true" aria-label={tr(w, "request_received_2", "Request received")} onClick={(e) => { if (e.target === e.currentTarget) onDone(); }}>
      <div className="form-card modal-box">
        <div className="form-wrap">
          <div className="modal-body">
            <div className="pop-thanks">
              <div className="tick">✓</div>
              <h3>{tr(w, "request_received_2", "We have received your request.")}</h3>
              <p>{tr(w, "tell_us_what_you_need_optional", "Anything else you would like us to know?")}</p>
              <form onSubmit={handleSubmit} noValidate className="cs-form">
                {info.corporateStep && (
                  <div style={{ marginBottom: "12px" }}>
                    <label htmlFor="pcr6-post-email">{tr(w, "use_business_email", "For a faster response, kindly use your business email")}</label>
                    <input type="email" id="pcr6-post-email" name="UpdateEmail" placeholder={tr(w, "business_email", "Business email")} value={email} maxLength={EMAIL_MAX_LENGTH}
                      onChange={(e) => { setEmail(sanitizeEmailCharacters(e.target.value)); if (alert) setAlert(""); }} />
                  </div>
                )}
                <label htmlFor="pcr6-post-message">{tr(w, "any_additional_requirements", "Any Additional Requirements")}</label>
                <textarea id="pcr6-post-message" name="Message" rows={3} placeholder={tr(w, "tell_us_what_you_d_like_to_know", "Tell us anything extra you need")} value={message} maxLength={1000}
                  style={{ height: "auto", minHeight: "84px" }}
                  onChange={(e) => { setMessage(e.target.value); if (alert) setAlert(""); }} />
                {alert && <p className="cs-alert"><b>Alert!</b> {alert}</p>}
                <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: "14px" }} disabled={busy}>{busy ? "Submitting..." : tr(w, "submit", "Submit")}</button>
              </form>
              <button type="button" className="btn btn-outline" style={{ marginTop: "10px" }} onClick={onDone}>{tr(w, "skip", "Skip")}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * Shown AFTER the hero form succeeded. The first API call only creates the lead; this popup amends it.
 *
 * parseSubmitInfo(): the backend returns the same facts either at the top level or inside `data` depending on the endpoint, and booleans
 * sometimes arrive as the string "true". It reads both places and normalises to { corporateStep, requestSampleId, typeId }.
 *   - corporateStep = the user typed a personal address (gmail…) -> show the "use your business email" field.
 *   - requestSampleId = id of the lead just created; typeId = which table (MCR = 1, used as fallback).
 *
 * handleSubmit order: validate email format -> `emailupdate` (ONLY if a new, different address was typed; the body key `ReportId`
 * carries the RequestSampleId) -> `messageupdate` (only if the textarea has text) -> onDone() which redirects to /thank-you.
 * `busy` blocks double submits; on error the popup stays open with the message so the user can retry or press Skip.
 * Skip / clicking the backdrop calls onDone straight away — the lead already exists, this step is optional.
 *
 * CSS gotcha: this popup is rendered INSIDE the hero form card, so the hero grid rules would also match its <form class="cs-form">.
 * pcr6.css resets `.hero .form-card .pop-thanks form.cs-form` back to a plain block — keep that reset below the grid rules.
 */
// NOTE (2026-12-22): popup strings read the backend static_words keys: request_received_2 (aria-label + heading, = the sample popup's "Request received" title; `request_received` "Request received!" is the callback-form success title),
// tell_us_what_you_need_optional (sub-line), business_email (placeholder), tell_us_what_you_d_like_to_know (textarea placeholder),
// any_additional_requirements, skip. Old keys (we_have_received_your_request, anything_else_to_know) were never sent by the API. No API key yet for the
// "use your business email" label, "Submit"/"Submitting..." and "Alert!" -> English fallbacks. `thank_you_noted` / `thank_you_request_received` are sent but unused here.

/* NOTE (2026-12-23): forms stay English by user spec. Old code: import { tr, type PcrWords } from "@/lib/pcr/tr"; — i.e. labels/placeholders/buttons/messages read API static_words. To translate again, restore that import and delete the local tr(). */
