"use client";
/**
 * The two inline lead forms of the MCR v6 page, on the site's own form stack (FormProviderV2 + FormV2 + FieldInputV2: validation, country /
 * dial code, captcha, hidden Freshworks inputs, `query_from_type`) — nothing is re-implemented.
 *
 *  Mcr6HeroForm  — hero "Access Your Free … Sample". Contract IDENTICAL to the live MCR request-sample page / banner popup
 *                  (mcr-reports-detail/RequestSample.tsx): endpoint `requestmrr`, body `ReportId`, formId `mcr-report-request-sample-form`,
 *                  queryType "Request Sample - Manufacturing Report", resourceCategory "Manufacturing Report". `query_from_type` is injected
 *                  by FormProviderV2 from `additionalData.queryType`. The /thank-you redirect is held back (redirectTo={null}); the post-submit
 *                  popup (business email if personal + Any Additional Requirements) runs first, then sends the user to /thank-you.
 *  Mcr6FinalForm — final-CTA "Request a Callback": same fields minus company/designation, same endpoint/ids, queryType "Request Callback"
 *                  (the button's name, same rule RC v6 uses). Success = thank-you popup with the same business-email step as PopupFormV2.
 */
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Mcr6PostSubmitPopup, {
  parseSubmitInfo,
  type SubmitInfo,
} from "@/components/mcr6/Mcr6PostSubmitPopup";
import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
import type { Field } from "@/components/ui/common/forms/type";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  EMAIL_PATTERN,
  NAME_MAX_LENGTH,
  sanitizeEmailCharacters,
} from "@/utils/helpers";
import type { OBJECT } from "@/types";
import { tr as trApi, type McrWords } from "@/lib/mcr/tr";
// User spec 2026-12-23: form fields / form copy stay ENGLISH on every language. Local stand-in for tr(): always the English text (see note at bottom).
const tr = (_w: McrWords, _key: string, fallback: string): string => fallback;

export const MCR6_HERO_FORM_ID = "mcr-report-request-sample-form";
export const MCR6_HERO_QUERY_TYPE = "Request Sample - Manufacturing Report";
export const MCR6_FINAL_QUERY_TYPE = "Request Callback";
const RESOURCE_CATEGORY = "Manufacturing Report";
const MCR_TYPE_ID = "1";

const splitFullName = (full: string) => {
  const parts = (full || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  return { first: parts.slice(0, -1).join(" "), last: parts[parts.length - 1] };
};

const half = {
  containerClass: "field col-span-1 min-w-0",
  inputClass: "w-full",
  errorClass: "f-err",
  showClearButton: false,
};
const wide = {
  containerClass: "field col-span-full min-w-0",
  inputClass: "w-full",
  errorClass: "f-err",
  showClearButton: false,
};

function buildFields(layout: "hero" | "final", w: McrWords): Field[] {
  const cell = layout === "hero" ? half : wide;
  const fields: Field[] = [
    {
      name: "full_name",
      label: tr(w, "full_name", "Full name"),
      apiField: "Name",
      type: "name",
      placeholder: tr(w, "your_name", "Your name"),
      maxLength: NAME_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (v) =>
        v.trim() === "" ? "Full name is required" : null,
      style: cell,
    },
    {
      name: "first_name",
      label: "First Name",
      type: "text",
      value: "",
      showField: false,
      derive: (d) => splitFullName(d["full_name"] || "").first,
    },
    {
      name: "last_name",
      label: "Last Name",
      type: "text",
      value: "",
      showField: false,
      derive: (d) => splitFullName(d["full_name"] || "").last,
    },
    {
      name: "country",
      label: "Country",
      apiField: "Country",
      type: "country",
      value: "",
      showField: false,
    },
    {
      name: "business_email",
      label: tr(w, "business_email", "Business email"),
      apiField: "Email",
      type: "email",
      placeholder: "you@company.com",
      maxLength: EMAIL_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (v) =>
        !/\S+@\S+\.\S+/.test(v) ? "Enter a valid email address" : null,
      style: cell,
    },
    {
      name: "phone_number",
      label: tr(w, "phone_whatsapp", "Phone / WhatsApp"),
      apiField: "MobileNumber",
      type: "phone",
      placeholder: "98765 43210",
      value: "",
      required: true,
      countryCodeRequired: true,
      customValidator: (v) =>
        v.trim() === "" ? "Phone number is required" : null,
      style: { ...cell, inputClass: "ph-box" },
    },
  ];
  if (layout === "hero") {
    fields.push(
      {
        name: "company_name",
        label: tr(w, "company", "Company"),
        apiField: "CompanyName",
        type: "text",
        placeholder: tr(w, "company_name", "Company name"),
        maxLength: COMPANY_NAME_MAX_LENGTH,
        value: "",
        style: half,
      },
      {
        name: "JobTitle",
        label: tr(w, "designation", "Designation"),
        apiField: "JobTitle",
        type: "text",
        placeholder: tr(w, "your_designation", "Your designation"),
        value: "",
        style: half,
      },
    );
  }
  fields.push({
    name: "captchaInput",
    label: tr(w, "captcha", "Captcha"),
    apiField: "CaptchaInput",
    type: "captchaV2",
    placeholder: tr(w, "enter_the_code", "Enter the code"),
    captcha: "",
    value: "",
    required: true,
    customValidator: (v) => (v.trim() === "" ? "Captcha is required" : null),
    parentClass: "cap-v2",
    style: { ...wide, containerClass: "field cap-field col-span-full min-w-0" },
  });
  return fields;
}

export function Mcr6HeroForm({
  reportId,
  reportName,
  w,
}: {
  reportId: string;
  reportName: string;
  w?: McrWords;
}) {
  const router = useRouter();
  const [post, setPost] = useState<{ info: SubmitInfo; email: string } | null>(
    null,
  );
  const goThankYou = () => router.push("/thank-you");
  const fields = React.useMemo(() => buildFields("hero", w), [w]);

  const onSubmit = async (body: OBJECT) => {
    body["ReportId"] = String(reportId ?? 0);
    const response = await fetchQuickFormAPI("requestmrr", body);
    const info = parseSubmitInfo(response);
    if (!info.requestSampleId) {
      goThankYou();
      return;
    }
    setPost({ info, email: String(body["Email"] ?? "") });
  };

  return (
    <>
      <FormProviderV2
        fields={fields}
        additionalData={{
          formId: MCR6_HERO_FORM_ID,
          fw: true,
          queryType: MCR6_HERO_QUERY_TYPE,
          hiddenField: true,
          resourceName: reportName,
          resourceCategory: RESOURCE_CATEGORY,
        }}
        buttonText={trApi(w, "send_request", "Send Request") + " →"}
        apiEndpoint="/api/submit"
        onSubmit={onSubmit}
        redirectTo={null}
        isCountryDataNeeded={true}
        style={{
          defaultGridClass: "grid grid-cols-1 min-[480px]:grid-cols-2 gap-x-3",
          SubmitbuttonClass: "btn btn-primary btn-block",
        }}
      >
        <FormV2 />
        <p className="consent">
          <svg className="ic" aria-hidden="true">
            <use href="#i-lock" />
          </svg>
          {trApi(
            w,
            "secure_reply_within_a_few_minutes_no_spam",
            "Secure · Reply within a few minutes · No spam. By submitting you agree to be contacted.",
          )}
        </p>
      </FormProviderV2>
      {post && (
        <Mcr6PostSubmitPopup
          info={post.info}
          emailOnRecord={post.email}
          onDone={goThankYou}
          w={w}
        />
      )}
    </>
  );
}

type Done = {
  corporateStep: boolean;
  requestSampleId: string;
  typeId: string | null;
};

export function Mcr6FinalForm({
  reportId,
  reportName,
  w,
}: {
  reportId: string;
  reportName: string;
  w?: McrWords;
}) {
  const [done, setDone] = useState<Done | null>(null);
  const [nonce, setNonce] = useState(0);
  const [stepOpen, setStepOpen] = useState(false);
  const [updEmail, setUpdEmail] = useState("");
  const [emailOnRecord, setEmailOnRecord] = useState("");
  const [updAlert, setUpdAlert] = useState("");
  const [updOk, setUpdOk] = useState("");
  const [updating, setUpdating] = useState(false);
  const fields = React.useMemo(() => buildFields("final", w), [w]);

  const onSubmit = async (body: OBJECT) => {
    body["ReportId"] = String(reportId ?? 0);
    const response = await fetchQuickFormAPI("requestmrr", body);
    const info = parseSubmitInfo(response);
    const email = String(body["Email"] ?? "");
    setEmailOnRecord(email);
    setUpdEmail(email);
    setUpdAlert("");
    setUpdOk("");
    setStepOpen(info.corporateStep && !!info.requestSampleId);
    setDone(info);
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
    if (!next) {
      setUpdOk("");
      setUpdAlert("Email is required.");
      return;
    }
    if (!EMAIL_PATTERN.test(next)) {
      setUpdOk("");
      setUpdAlert("Please enter a valid email address.");
      return;
    }
    if (next.toLowerCase() === emailOnRecord.trim().toLowerCase()) {
      setUpdOk("");
      setUpdAlert(
        "This is the same email address you already provided. Please enter your corporate email address.",
      );
      return;
    }
    setUpdAlert("");
    setUpdating(true);
    try {
      const response = await fetchQuickFormAPI("emailupdate", {
        ReportId: done.requestSampleId,
        company_email: next,
        TypeId: done.typeId ?? MCR_TYPE_ID,
      });
      const raw = (response || {}) as {
        isPersonalEmail?: boolean | string;
        data?: { isPersonalEmail?: boolean | string } | null;
      };
      const flag = raw.isPersonalEmail ?? raw.data?.isPersonalEmail;
      setEmailOnRecord(next);
      if (flag === true || flag === "true") {
        setUpdOk("We have received your request successfully.");
        setUpdAlert(
          "Generic email addresses are not accepted. Please enter your corporate email address.",
        );
      } else {
        setUpdOk("");
        setUpdAlert("");
        setStepOpen(false);
      }
    } catch (err) {
      setUpdOk("");
      setUpdAlert(
        err instanceof Error && err.message
          ? err.message
          : "Could not update the email. Please try again.",
      );
    } finally {
      setUpdating(false);
    }
  };

  return (
    <>
      <FormProviderV2
        key={nonce}
        fields={fields}
        additionalData={{
          formId: "mcr6-callback-form", idPrefix: "final-",
          fw: true,
          queryType: MCR6_FINAL_QUERY_TYPE,
          hiddenField: true,
          resourceName: reportName,
          resourceCategory: RESOURCE_CATEGORY,
        }}
        buttonText={trApi(w, "request_callback", "Request Callback") + " →"}
        apiEndpoint="/api/submit"
        onSubmit={onSubmit}
        redirectTo={null}
        isCountryDataNeeded={true}
        style={{
          defaultGridClass: "grid grid-cols-1 gap-x-3",
          SubmitbuttonClass: "btn btn-primary btn-block",
        }}
      >
        <FormV2 />
        <p className="consent">
          {trApi(
            w,
            "your_details_are_used_only_to_respond_to",
            "Your details are used only to respond to this request.",
          )}
        </p>
      </FormProviderV2>
      {done && (
        <div
          className="modal open"
          role="dialog"
          aria-modal="true"
          aria-label="Request received"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="form-card modal-box">
            <div className="form-wrap">
              <div className="modal-body">
                <div className="pop-thanks">
                  <div className="tick">✓</div>
                  {stepOpen ? (
                    <>
                      <h3>
                        {tr(
                          w,
                          "use_business_email_faster",
                          "For a faster response, kindly use your business email.",
                        )}
                      </h3>
                      {updOk && (
                        <p className="cs-ok">
                          <b>Success!</b> {updOk}
                        </p>
                      )}
                      <form
                        onSubmit={handleUpdateEmail}
                        noValidate
                        className="cs-form"
                      >
                        <label htmlFor="mcr6-final-update-email">
                          {tr(w, "business_email", "Business email")} <em>*</em>
                        </label>
                        <div className="cs-row">
                          <input
                            type="email"
                            id="mcr6-final-update-email"
                            name="UpdateEmail"
                            placeholder="Business email"
                            value={updEmail}
                            maxLength={EMAIL_MAX_LENGTH}
                            onChange={(e) => {
                              setUpdEmail(
                                sanitizeEmailCharacters(e.target.value),
                              );
                              if (updAlert) setUpdAlert("");
                            }}
                          />
                          <button
                            type="submit"
                            className="btn btn-send"
                            disabled={updating}
                          >
                            {updating ? "Updating..." : "Update Email"}
                          </button>
                        </div>
                        {updAlert && (
                          <p className="cs-alert">
                            <b>Alert!</b> {updAlert}
                          </p>
                        )}
                      </form>
                    </>
                  ) : (
                    <>
                      <h3>{tr(w, "thank_you", "Thank you!")}</h3>
                      <p>
                        {tr(
                          w,
                          "request_submitted_successfully",
                          "Your request has been submitted successfully. Our team will get back to you shortly.",
                        )}
                      </p>
                    </>
                  )}
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ marginTop: "16px" }}
                    onClick={close}
                  >
                    {tr(w, "close", "Close")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * Both forms are DATA, not markup: buildFields() returns a Field[] config and the shared FormProviderV2/FormV2 render, validate and submit.
 *
 * buildFields(layout, w):
 *   - `half` cells (col-span-1) sit two-per-row, `wide` cells span the full row. "hero" uses half for most fields and adds Company +
 *     Designation; "final" is one field per row and drops those two.
 *   - first_name / last_name / country are `showField: false` — invisible but part of the payload. `derive` computes first/last from
 *     the single "Full name" input via splitFullName() (last word = last name, everything before = first name).
 *   - The captcha field has class `cap-field`: CSS targets it to put captcha + Send button on one row (see the end of mcr6.css).
 *   - Wrapped in React.useMemo([w]) so the config object is stable; a new array every render would reset the form state.
 *
 * Mcr6HeroForm.onSubmit: adds ReportId, posts to `requestmrr`, then parseSubmitInfo(). No requestSampleId -> go straight to /thank-you,
 * otherwise show Mcr6PostSubmitPopup. `redirectTo={null}` stops FormProviderV2 from redirecting by itself (the popup must run first).
 * `additionalData` (formId/queryType/resourceName/…) feeds the hidden Freshworks inputs AND `query_from_type` in the API body.
 * `defaultGridClass` = 1 column below 480px, 2 columns above — that is what makes the half-width fields.
 *
 * Mcr6FinalForm: same pipeline, but success opens an inline modal instead of redirecting. Its state machine:
 *   done (response) -> stepOpen (personal email => show "use business email" step) -> handleUpdateEmail (validates, rejects the same
 *   address again, calls `emailupdate`, and if the backend says the new address is STILL personal keeps the step open with a message).
 *   close() bumps `nonce`, used as the FormProviderV2 `key`, which remounts the form and so clears it for the next lead.
 */

/* NOTE (2026-12-23): forms stay English by user spec. Old code: import { tr, type McrWords } from "@/lib/mcr/tr"; — i.e. labels/placeholders/buttons/messages read API static_words. To translate again, restore that import and delete the local tr(). */

/* NOTE (2026-12-24): user asked to translate ONLY the bottom consent line + the Send Request / Request Callback buttons (trApi = real static_words lookup). Labels, placeholders and messages stay English via the local tr() above. */
