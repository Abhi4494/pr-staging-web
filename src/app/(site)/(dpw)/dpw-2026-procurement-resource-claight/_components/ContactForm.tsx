/**
 * Contact form card for the DPW landing page.
 *
 * Page-local FORK of @/components/ui/sections/get-in-touch/ContactForm.tsx
 * (2026-08-19). Layout, copy and styling are unchanged from the napes
 * original; TWO things were rewired napes → dpw:
 *
 *   1. LEAD ENDPOINT. The napes form posts to the QR-scan endpoint
 *      (store-contact-qr-scan via src/lib/get-in-touch/api.ts). This one
 *      posts to the DEDICATED DPW endpoint (store-contact-dpw via
 *      src/lib/dpw/api.ts), so submissions from this campaign land in the
 *      same bucket as the /dpw page's two forms — the server stamps
 *      inquiryType:"dpw" on them. Without this the DPW campaign's leads
 *      would be indistinguishable from napes' in the admin panel.
 *      OLD: import { submitQRContactForm } from "@/lib/get-in-touch/api";
 *
 *   2. apiField NAMES. Bumped to the capitalised keys the shared
 *      mapDpwFormBody() expects (Name / Email / PhoneNumber / CompanyName /
 *      Designation / Message) so this form can reuse that mapper VERBATIM
 *      instead of hand-rolling a third copy of the payload mapping. Reusing
 *      it also inherits its phone normalisation, which is stricter than the
 *      napes original's plain space-strip: it reduces anything the visitor
 *      types — "+1 (905) 886-1391", "905.886.1391" — down to "+<digits>",
 *      which is the only shape the API accepts (it 400s on punctuation).
 *      Each field's `name` is untouched (lowercase) because it drives the
 *      DOM ids, the validation-error keys and the `field.name === "phone"`
 *      branch in the renderer below.
 *      OLD apiFields: name / phone / email / company / designation / message
 *
 * Uses FormProviderV2 for state management and country-code data.
 * Renders a CUSTOM form layout (not FormV2) to match the HTML design exactly.
 */
"use client";

import React, { useState, useCallback } from "react";
import {
  FormProviderV2,
  useFormContextV2,
} from "@/components/ui/common/forms/v2/FormProviderv2";
import type { Field } from "@/components/ui/common/forms/type";
import type { OBJECT } from "@/types";
import PhoneInput from "./PhoneInput";
// DPW lead endpoint + the shared FormProviderV2-body → payload mapper.
// OLD (napes): import { submitQRContactForm } from "@/lib/get-in-touch/api";
import { mapDpwFormBody, submitDpwContactForm } from "@/lib/dpw/api";

/* Field definitions */
const FIELDS: Field[] = [
  {
    name: "name",
    label: "Full Name",
    // OLD (napes): apiField: "name"
    apiField: "Name",
    type: "text",
    value: "",
    placeholder: "John Smith",
    required: true,
  },
  {
    name: "phone",
    label: "Phone Number",
    // OLD (napes): apiField: "phone"
    apiField: "PhoneNumber",
    type: "phone",
    value: "",
    placeholder: "555 000 0000",
    required: true,
    countryCodeRequired: true,
  },
  {
    name: "email",
    label: "Email Address",
    // OLD (napes): apiField: "email"
    apiField: "Email",
    type: "email",
    value: "",
    placeholder: "john@company.com",
    required: true,
  },
  {
    name: "company",
    label: "Company Name",
    // OLD (napes): apiField: "company"
    apiField: "CompanyName",
    type: "text",
    value: "",
    placeholder: "Acme Corporation",
    required: true,
  },
  {
    name: "designation",
    label: "Designation",
    // OLD (napes): apiField: "designation"
    apiField: "Designation",
    type: "text",
    value: "",
    placeholder: "e.g. Procurement Manager, VP Supply Chain",
    required: true,
    style: { containerClass: "col-span-full" },
  },
  {
    name: "message",
    label: "Message",
    // OLD (napes): apiField: "message"
    apiField: "Message",
    type: "textarea",
    value: "",
    placeholder:
      "Tell us about your procurement needs or the markets you’re interested in…",
    required: false,
    row: 5,
    style: { containerClass: "col-span-full" },
  },
  /**
   * Dummy captcha field — prevents FormProviderV2 from auto-injecting its
   * default captchaV2 field (which would fail validation since we don't
   * render a captcha input). By including this with required:false and
   * no customValidator, validation passes. The field is skipped in rendering.
   */
  {
    name: "captchaInput",
    label: "",
    apiField: "CaptchaInput",
    type: "captchaV2",
    value: "bypass",
    placeholder: "",
    required: false,
  },
];

/**
 * Submit handler — maps the FormProviderV2 body to the DPW payload and posts
 * it. FormProviderV2 compiles the body keyed by each field's `apiField`, and
 * for the phone field (countryCodeRequired:true) it emits "<dial> <number>";
 * mapDpwFormBody handles both that and any punctuation the visitor typed.
 *
 * Throws on failure so FormProviderV2 knows the submission failed and shows
 * its error state. submitDpwContactForm itself never throws — it resolves to
 * { success:false, message } for every failure path (validation, 429 rate
 * limit, 5xx, network drop, timeout), so `result.message` is always a
 * user-presentable string.
 *
 * OLD (napes) — hand-rolled mapping against the lowercase apiFields, posting
 * to the QR-scan endpoint:
 *   const rawPhone = ((body.phone as string) || "").replace(/\s+/g, "");
 *   const result = await submitQRContactForm({
 *     name: (body.name as string) || "",
 *     email: (body.email as string) || "",
 *     mobile: rawPhone,
 *     company_name: (body.company as string) || "",
 *     designation: (body.designation as string) || "",
 *     message: (body.message as string) || "",
 *   });
 */
const submitContactForm = async (body: OBJECT): Promise<unknown> => {
  const result = await submitDpwContactForm(mapDpwFormBody(body));

  if (!result.success) {
    throw new Error(result.message);
  }

  return result.data;
};

/* Input style matching HTML exactly */
const INPUT_CLASS =
  "w-full bg-[#f9f9f9] border-[1.5px] border-[#e5e5e5] rounded-[9px] py-[11px] px-[13px] text-[14px] text-black placeholder:text-[#9a9a9a] outline-none transition-all duration-200 focus:border-[#7847DC] focus:bg-white focus:shadow-[0_0_0_3px_rgba(120,71,220,0.1)]";

/* Inner form renderer */
function ContactFormInner({ onSuccess }: { onSuccess: () => void }) {
  const {
    fields,
    formData,
    handleChange,
    handleSubmit,
    validationErrors,
    loading,
  } = useFormContextV2();

  const onFormSubmit = async (e: React.FormEvent) => {
    await handleSubmit(e);
    // OLD (napes): console.log("Form submitted successfully with data:", formData);
    // Dropped in this copy — it printed the visitor's name/email/phone into
    // the browser console on every submit.
    setTimeout(() => onSuccess(), 100);
  };

  return (
    <div
      className="bg-white border border-[#e5e5e5] rounded-[18px] p-[38px_36px] tab-sm:p-[26px_20px]"
      style={{
        boxShadow: "0 2px 16px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      {/* Card header — matches HTML fc-head */}
      <div className="mb-[26px]">
        <h3
          className="text-[19px] font-bold text-black mb-[5px]"
          style={{ fontFamily: "var(--font-lora), serif" }}
        >
          Send Us a Message
        </h3>
        <p className="text-[13px] text-[#555]">
          All fields are required. We respond within 24 hours.
        </p>
      </div>

      <form onSubmit={onFormSubmit}>
        <div className="grid grid-cols-2 tab-sm:grid-cols-1 gap-x-[18px] gap-y-[16px]">
          {fields?.map((field) => {
            if (field.type === "captcha" || field.type === "captchaV2")
              return null;

            const isFullWidth =
              field.style?.containerClass?.includes("col-span-full");
            const isPhone = field.name === "phone";
            const isTextarea = field.type === "textarea";
            const hasError = !!validationErrors[field.name];

            return (
              <div
                key={field.name}
                className={`flex flex-col gap-[6px] ${isFullWidth ? "col-span-full" : ""}`}
              >
                {/* Label — matches HTML: 12px, font-600, black */}
                <label
                  htmlFor={field.name}
                  className="text-[12px] font-semibold text-black"
                >
                  {field.label}{" "}
                  {field.required && <span className="text-red-500">*</span>}
                </label>

                {/* Phone field uses custom PhoneInput matching HTML design */}
                {isPhone ? (
                  <PhoneInput
                    name={field.name}
                    value={formData[field.name] ?? ""}
                    placeholder={field.placeholder || ""}
                    required={field.required}
                    error={hasError ? validationErrors[field.name] : undefined}
                    onChange={handleChange}
                  />
                ) : isTextarea ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    value={formData[field.name] ?? ""}
                    placeholder={field.placeholder || ""}
                    required={field.required}
                    rows={field.row || 5}
                    onChange={handleChange}
                    className={`${INPUT_CLASS} resize-y min-h-[106px] ${hasError ? "!border-red-500" : ""}`}
                  />
                ) : (
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={formData[field.name] ?? ""}
                    placeholder={field.placeholder || ""}
                    required={field.required}
                    onChange={handleChange}
                    className={`${INPUT_CLASS} ${hasError ? "!border-red-500" : ""}`}
                  />
                )}

                {hasError && (
                  <p className="text-[12px] text-red-500">
                    {validationErrors[field.name]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Submit button — matches HTML exactly */}
        <button
          type="submit"
          disabled={loading}
          className="mt-[22px] w-full py-[13px] px-[28px] bg-[#7847DC] hover:bg-[#6535c8] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_rgba(120,71,220,0.32)] active:translate-y-0 text-white text-[14.5px] font-semibold rounded-[9px] flex items-center justify-center gap-[8px] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? "Sending…" : "Send Message"}
          {!loading && (
            <svg
              className="transition-transform duration-200 group-hover:translate-x-[3px]"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          )}
        </button>
      </form>
    </div>
  );
}

/* Outer wrapper */
export default function ContactForm() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSuccess = useCallback(() => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 7000);
  }, []);

  return (
    <div className="flex flex-col gap-[14px]">
      {/* Success bar — matches HTML exactly.
          NOTE: carried over from the napes original as-is, including the
          `&& false` that keeps it permanently hidden (FormProviderV2 shows
          its own thank-you state). Left alone deliberately so this copy
          behaves identically to the page it was cloned from. */}
      {showSuccess && false && (
        <div
          className="flex items-center gap-[10px] rounded-[9px] px-[15px] py-[12px] text-[13.5px] a1"
          style={{
            background: "#f0faf5",
            border: "1.5px solid #b3e6c8",
            color: "#187a3e",
          }}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#187a3e"
            strokeWidth="2.5"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Thank you! We&apos;ve received your message and will be in touch soon.
        </div>
      )}

      <FormProviderV2
        fields={FIELDS}
        buttonText="Send Message"
        apiEndpoint=""
        isCountryDataNeeded={true}
        onSubmit={submitContactForm}
        clearAfterSubmit={true}
        testing={
          true
        } /* Skip captcha validation — this form has no captcha field */
      >
        <ContactFormInner onSuccess={handleSuccess} />
      </FormProviderV2>
    </div>
  );
}
