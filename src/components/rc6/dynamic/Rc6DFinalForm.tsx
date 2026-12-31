"use client";

/**
 * Final-CTA "Request a Callback" form on the site's own form stack (FormProviderV2 + FormV2): same fields / apiFields / Freshworks contract /
 * `requestpt` endpoint as the hero form (Rc6DHeroForm), minus company / designation / "I need". Success = a thank-you POPUP (no /thank-you
 * redirect, user spec 2026-11-25) that carries the same "use your business email" step as the live popups: the submit response's
 * showCorporateStep (+ data.RequestSampleId / data.TypeId) decides; a personal address is amended through the `emailupdate` alias
 * (body key `ReportId` = RequestSampleId; TypeId null -> "4" = price trend). Same copy / rules as PopupFormV2.
 * `query_from_type` / `cf_query_type` = "Request Callback" (the button's name, same rule as the popups).
 */
import React, { useState } from "react";
import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
import type { Field } from "@/components/ui/common/forms/type";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { EMAIL_MAX_LENGTH, EMAIL_PATTERN, NAME_MAX_LENGTH, sanitizeEmailCharacters } from "@/utils/helpers";
import type { OBJECT } from "@/types";

export const RC6_FINAL_QUERY_TYPE = "Request Callback";

const CORPORATE_STEP_HEADING = "For a faster response, kindly use your business email.";
const CORPORATE_STEP_SUCCESS = "We have received your request successfully.";
const CORPORATE_STEP_GENERIC_ALERT = "Generic email addresses are not accepted. Please enter your corporate email address.";
const CORPORATE_STEP_SAME_EMAIL_ALERT = "This is the same email address you already provided. Please enter your corporate email address.";
const PRICE_TREND_TYPE_ID = "4";

type Done = { corporateStep: boolean; requestSampleId: string; typeId: string | null };

function parseSubmitResponse(response: unknown): Done {
  const res = (response || {}) as { showCorporateStep?: boolean | string; RequestSampleId?: string | number; TypeId?: string | number | null; data?: { showCorporateStep?: boolean | string; RequestSampleId?: string | number; TypeId?: string | number | null } | null };
  const nested = res.data || {};
  const step = res.showCorporateStep ?? nested.showCorporateStep;
  const id = nested.RequestSampleId ?? res.RequestSampleId;
  const typeId = nested.TypeId ?? res.TypeId;
  const requestSampleId = id === undefined || id === null ? "" : String(id);
  return {
    corporateStep: (step === true || step === "true") && !!requestSampleId, // no id -> nothing to amend -> plain thank-you
    requestSampleId,
    typeId: typeId === undefined || typeId === null ? null : String(typeId),
  };
}

const splitFullName = (full: string) => {
  const parts = (full || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  return { first: parts.slice(0, -1).join(" "), last: parts[parts.length - 1] };
};

const wide = { containerClass: "field col-span-full min-w-0", inputClass: "w-full", errorClass: "f-err", showClearButton: false };

const FIELDS: Field[] = [
  { name: "full_name", label: "Full name", apiField: "Name", type: "name", placeholder: "Your name", maxLength: NAME_MAX_LENGTH, value: "", required: true, customValidator: (v) => (v.trim() === "" ? "Full name is required" : null), style: wide },
  { name: "first_name", label: "First Name", type: "text", value: "", showField: false, derive: (d) => splitFullName(d["full_name"] || "").first },
  { name: "last_name", label: "Last Name", type: "text", value: "", showField: false, derive: (d) => splitFullName(d["full_name"] || "").last },
  { name: "country", label: "Country", apiField: "Country", type: "country", value: "", showField: false },
  { name: "business_email", label: "Business email", apiField: "Email", type: "email", placeholder: "you@company.com", maxLength: EMAIL_MAX_LENGTH, value: "", required: true, customValidator: (v) => (!/\S+@\S+\.\S+/.test(v) ? "Enter a valid email address" : null), style: wide },
  { name: "phone_number", label: "Phone / WhatsApp", apiField: "MobileNumber", type: "phone", placeholder: "98765 43210", value: "", required: true, countryCodeRequired: true, customValidator: (v) => (v.trim() === "" ? "Phone number is required" : null), style: { ...wide, inputClass: "ph-box" } },
  { name: "captchaInput", label: "Captcha", apiField: "CaptchaInput", type: "captchaV2", placeholder: "Enter the code", captcha: "", value: "", required: true, customValidator: (v) => (v.trim() === "" ? "Captcha is required" : null), parentClass: "cap-v2", style: wide },
];

export default function Rc6DFinalForm({ productId, productName, consent, sendText }: { productId: number; productName: string; consent?: string; sendText?: string }) {
  const [done, setDone] = useState<Done | null>(null); // set after a successful submit -> thank-you popup
  const [nonce, setNonce] = useState(0); // remount the form (fresh state + new captcha) after the popup closes
  const [stepOpen, setStepOpen] = useState(false);
  const [updEmail, setUpdEmail] = useState("");
  const [emailOnRecord, setEmailOnRecord] = useState("");
  const [updAlert, setUpdAlert] = useState("");
  const [updOk, setUpdOk] = useState("");
  const [updating, setUpdating] = useState(false);

  const onSubmit = async (body: OBJECT) => {
    body["ProductId"] = String(productId ?? 0);
    const response = await fetchQuickFormAPI("requestpt", body);
    const email = String(body["Email"] ?? "");
    const parsed = parseSubmitResponse(response);
    setEmailOnRecord(email);
    setUpdEmail(email);
    setUpdAlert("");
    setUpdOk("");
    setStepOpen(parsed.corporateStep);
    setDone(parsed);
  };

  const close = () => {
    setDone(null);
    setStepOpen(false);
    setNonce((n) => n + 1);
  };

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!done) return;
    const next = updEmail.trim();
    if (!next) { setUpdOk(""); setUpdAlert("Email is required."); return; }
    if (!EMAIL_PATTERN.test(next)) { setUpdOk(""); setUpdAlert("Please enter a valid email address."); return; }
    if (next.toLowerCase() === emailOnRecord.trim().toLowerCase()) { setUpdOk(""); setUpdAlert(CORPORATE_STEP_SAME_EMAIL_ALERT); return; }
    setUpdAlert("");
    setUpdating(true);
    try {
      const response = await fetchQuickFormAPI("emailupdate", { ReportId: done.requestSampleId, company_email: next, TypeId: done.typeId ?? PRICE_TREND_TYPE_ID });
      const raw = (response || {}) as { isPersonalEmail?: boolean | string; data?: { isPersonalEmail?: boolean | string } | null };
      const flag = raw.isPersonalEmail ?? raw.data?.isPersonalEmail;
      setEmailOnRecord(next);
      if (flag === true || flag === "true") {
        setUpdOk(CORPORATE_STEP_SUCCESS); // saved, but still a generic address: step stays open
        setUpdAlert(CORPORATE_STEP_GENERIC_ALERT);
      } else {
        setUpdOk("");
        setUpdAlert("");
        setStepOpen(false); // corporate address accepted -> plain thank-you
      }
    } catch (err) {
      setUpdOk("");
      setUpdAlert(err instanceof Error && err.message ? err.message : "Could not update the email. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <>
      <FormProviderV2
        key={nonce}
        fields={FIELDS}
        additionalData={{ formId: "rc6-price-trend-final-form", idPrefix: "final-", fw: true, queryType: RC6_FINAL_QUERY_TYPE, hiddenField: true, resourceName: productName, resourceCategory: "Price Trend Product" }}
        buttonText={`${sendText || "Request Callback"} →`}
        apiEndpoint="/api/submit"
        onSubmit={onSubmit}
        redirectTo={null /* thank-you popup instead of the /thank-you redirect. Old: default redirect */}
        isCountryDataNeeded={true}
        style={{ defaultGridClass: "grid grid-cols-1 gap-x-3", SubmitbuttonClass: "btn btn-primary btn-block" }}
      >
        <FormV2 />
        <p className="consent">{consent || "Your details are used only to respond to this request."}</p>
      </FormProviderV2>

      {done && (
        <div className="modal open" role="dialog" aria-modal="true" aria-label="Request received" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="form-card modal-box">
            <div className="form-wrap">
              <div className="modal-body">
                <div className="pop-thanks">
                  <div className="tick">✓</div>
                  {stepOpen ? (
                    <>
                      <h3>{CORPORATE_STEP_HEADING}</h3>
                      {updOk && <p className="cs-ok"><b>Success!</b> {updOk}</p>}
                      <form onSubmit={handleUpdateEmail} noValidate className="cs-form">
                        <label htmlFor="rc6d-final-update-email">Business Email <em>*</em></label>
                        <div className="cs-row">
                          <input
                            type="email" id="rc6d-final-update-email" name="UpdateEmail" placeholder="Business email" value={updEmail} maxLength={EMAIL_MAX_LENGTH}
                            onChange={(e) => { setUpdEmail(sanitizeEmailCharacters(e.target.value)); if (updAlert) setUpdAlert(""); }}
                          />
                          <button type="submit" className="btn btn-send" disabled={updating}>{updating ? "Updating..." : "Update Email"}</button>
                        </div>
                        {updAlert && <p className="cs-alert"><b>Alert!</b> {updAlert}</p>}
                      </form>
                    </>
                  ) : (
                    <>
                      <h3>Thank you!</h3>
                      <p>Your request has been submitted successfully. Our team will get back to you shortly.</p>
                    </>
                  )}
                  <button type="button" className="btn btn-outline" style={{ marginTop: "16px" }} onClick={close}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
