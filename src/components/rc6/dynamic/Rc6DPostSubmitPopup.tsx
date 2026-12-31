"use client";

/**
 * Post-submit popup for the v6 hero form (2026-12-11, requested by Ritesh). The form's own redirect to /thank-you is held back
 * (`redirectTo={null}`) and this popup runs first:
 *   a) "Business email" field — ONLY when the submit response said showCorporateStep (personal address). Own endpoint: `emailupdate`.
 *   b) "Any Additional Requirements" textarea — ALWAYS shown. Own endpoint: `messageupdate` (body { ReportId: RequestSampleId, Message }).
 * Everything here is optional (2026-12-16: the popup no longer says so in its text; old lines: "Both fields below are optional." -> "This step is optional."). ONE "Submit" sends whichever are filled, email FIRST then message, then redirects to /thank-you. Skip / backdrop click /
 * Close redirect straight away (the lead is already saved; the thank-you page is where conversion tracking lives). A failed call shows an
 * alert and keeps the popup open so the user can retry or skip. A generic email left in place is NOT blocking (only a corporate one is asked for).
 * Self-contained so a future form can reuse the same flow: pass the parsed submit response + a `onDone` that does the redirect.
 */
import React, { useState } from "react";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { EMAIL_MAX_LENGTH, EMAIL_PATTERN, sanitizeEmailCharacters } from "@/utils/helpers";

const PRICE_TREND_TYPE_ID = "4";

export type SubmitInfo = { corporateStep: boolean; requestSampleId: string; typeId: string | null };

/** Reads showCorporateStep / RequestSampleId / TypeId from a request-sample submit response (top-level or under `data`). */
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

export default function Rc6DPostSubmitPopup({ info, emailOnRecord, onDone }: { info: SubmitInfo; emailOnRecord: string; onDone: () => void }) {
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
      // email first (only if filled and actually different from the one on record), then the message, then leave
      if (nextEmail && nextEmail.toLowerCase() !== emailOnRecord.trim().toLowerCase()) {
        await fetchQuickFormAPI("emailupdate", { ReportId: info.requestSampleId, company_email: nextEmail, TypeId: info.typeId ?? PRICE_TREND_TYPE_ID });
      }
      if (nextMessage) {
        await fetchQuickFormAPI("messageupdate", { ReportId: info.requestSampleId, Message: nextMessage });
      }
      onDone();
    } catch (err) {
      setAlert(err instanceof Error && err.message ? err.message : "Could not save. Please try again or skip.");
      setBusy(false);
    }
  };

  return (
    <div className="modal open" role="dialog" aria-modal="true" aria-label="Request received" onClick={(e) => { if (e.target === e.currentTarget) onDone(); }}>
      <div className="form-card modal-box">
        <div className="form-wrap">
          <div className="modal-body">
            <div className="pop-thanks">
              <div className="tick">✓</div>
              <h3>We have received your request.</h3>
              <p>Anything else you would like us to know?</p>
              <form onSubmit={handleSubmit} noValidate className="cs-form">
                {info.corporateStep && (
                  <div style={{ marginBottom: "12px" }}>
                    <label htmlFor="rc6d-post-email">For a faster response, kindly use your business email</label>
                    <input
                      type="email" id="rc6d-post-email" name="UpdateEmail" placeholder="Business email" value={email} maxLength={EMAIL_MAX_LENGTH}
                      onChange={(e) => { setEmail(sanitizeEmailCharacters(e.target.value)); if (alert) setAlert(""); }}
                    />
                  </div>
                )}
                <label htmlFor="rc6d-post-message">Any Additional Requirements</label>
                <textarea
                  id="rc6d-post-message" name="Message" rows={3} placeholder="Tell us anything extra you need" value={message} maxLength={1000}
                  style={{ height: "auto", minHeight: "84px" }}
                  onChange={(e) => { setMessage(e.target.value); if (alert) setAlert(""); }}
                />
                {alert && <p className="cs-alert"><b>Alert!</b> {alert}</p>}
                <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: "14px" }} disabled={busy}>{busy ? "Submitting..." : "Submit"}</button>
              </form>
              <button type="button" className="btn btn-outline" style={{ marginTop: "10px" }} onClick={onDone}>Skip</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
