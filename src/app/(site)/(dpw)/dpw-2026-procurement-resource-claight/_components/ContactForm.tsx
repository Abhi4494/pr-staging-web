/**
 * Contact form card for the DPW landing page.
 *
 * Page-local FORK of @/components/ui/sections/get-in-touch/ContactForm.tsx
 * (2026-08-19). Layout, copy and styling are unchanged from the napes
 * original.
 *
 * ── LEAD ENDPOINT: back on the NAPES endpoint (2026-08-19, user brief:
 *    "for the dpw-2026 form the api end point will be the same as the napes
 *    one not the one in we are using in /dpw folder").
 *
 *    So this form posts to the QR-scan endpoint — POST
 *    /admin/auth/store-contact-qr-scan via submitQRContactForm in
 *    src/lib/get-in-touch/api.ts — exactly like the page it was cloned from.
 *
 *    SUPERSEDED (the first cut of this file, 2026-08-19 earlier): it briefly
 *    pointed at the DEDICATED DPW endpoint (store-contact-dpw via
 *    src/lib/dpw/api.ts) so this campaign's leads would land in the same
 *    bucket as the /dpw page's two forms. That was reversed by the brief
 *    above — leads from THIS page now land in the qr-scan bucket alongside
 *    napes', NOT with /dpw's. The two DPW surfaces therefore write to two
 *    different tables by design; that is the requested behaviour, so don't
 *    "fix" it back.
 *      OLD: import { mapDpwFormBody, submitDpwContactForm } from "@/lib/dpw/api";
 *
 *    apiField names went back to the napes lowercase set with the endpoint
 *    (name / phone / email / company / designation / message) — they had only
 *    been capitalised (Name / PhoneNumber / …) to feed mapDpwFormBody, and
 *    with that mapper gone the capitals had no consumer. Each field's `name`
 *    was never touched: it drives the DOM ids, the validation-error keys and
 *    the `field.name === "phone"` branch in the renderer below.
 *
 * ── SUCCESS UX: on-page popup, no redirect (2026-08-19, same brief:
 *    "instead of redirecting show the popup just like we are doing in the
 *    /dpw route"). See redirectTo={null} + <ThankYouPopup/> at the bottom of
 *    this file and the note in ThankYouPopup.tsx.
 *
 * Uses FormProviderV2 for state management and country-code data.
 * Renders a CUSTOM form layout (not FormV2) to match the HTML design exactly.
 */
"use client";

import React, { useState, useCallback, useRef } from "react";
import {
  FormProviderV2,
  useFormContextV2,
} from "@/components/ui/common/forms/v2/FormProviderv2";
import type { Field } from "@/components/ui/common/forms/type";
import type { OBJECT } from "@/types";
import PhoneInput from "./PhoneInput";
import ThankYouPopup from "./ThankYouPopup";
import Btn from "@/components/ui/common/Btn";
// NAPES (QR-scan) lead endpoint — see the header note. Restored 2026-08-19.
import { submitQRContactForm } from "@/lib/get-in-touch/api";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "@/utils/helpers";

/* Field definitions */
const FIELDS: Field[] = [
  {
    name: "name",
    label: "Full Name",
    // Back to the napes key with the napes endpoint (was: "Name").
    apiField: "name",
    type: "name",
    maxLength: NAME_MAX_LENGTH,
    value: "",
    placeholder: "John Smith",
    required: true,
  },
  {
    name: "phone",
    label: "Phone Number",
    // Back to the napes key with the napes endpoint (was: "PhoneNumber").
    apiField: "phone",
    type: "phone",
    value: "",
    placeholder: "555 000 0000",
    required: true,
    countryCodeRequired: true,
  },
  {
    name: "email",
    label: "Email Address",
    // Back to the napes key with the napes endpoint (was: "Email").
    apiField: "email",
    type: "email",
    maxLength: EMAIL_MAX_LENGTH,
    value: "",
    placeholder: "john@company.com",
    required: true,
  },
  {
    name: "company",
    label: "Company Name",
    // Back to the napes key with the napes endpoint (was: "CompanyName").
    apiField: "company",
    type: "text",
    maxLength: COMPANY_NAME_MAX_LENGTH,
    value: "",
    placeholder: "Acme Corporation",
    required: true,
  },
  {
    name: "designation",
    label: "Designation",
    // Back to the napes key with the napes endpoint (was: "Designation" —
    // same word, but lowercase is what the hand-rolled mapping now reads).
    apiField: "designation",
    type: "text",
    value: "",
    placeholder: "e.g. Procurement Manager, VP Supply Chain",
    // REQUIRED — as in the napes original. Briefly flipped to `false` on
    // 2026-08-19 ("make the designation optional not required") and reverted
    // the same day at the user's request, before shipping. So the label keeps
    // its red asterisk (the renderer keys it off field.required) and
    // FormProviderV2.validate keeps blocking on "Designation is required".
    // Note the API itself treats this field as optional — an empty string
    // persists as NULL — so making it optional again is a one-word change
    // here with no backend involvement.
    required: true,
    style: { containerClass: "col-span-full" },
  },
  {
    name: "message",
    label: "Message",
    // Back to the napes key with the napes endpoint (was: "Message").
    apiField: "message",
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
 * Submit handler — posts to the NAPES (QR-scan) endpoint, mapping the
 * FormProviderV2 body by hand exactly like the napes original does.
 *
 * FormProviderV2 compiles the body keyed by each field's `apiField`, and for
 * the phone field (countryCodeRequired:true) it emits "<dial> <number>" —
 * e.g. "+91 9058861391". The API wants "+919058861391", hence the strip.
 *
 * The strip is a full non-digit strip rather than the napes original's
 * `.replace(/\s+/g, "")` whitespace-only version. Cheap insurance: the API
 * 400s on ANY punctuation ("Please provide a valid mobile number in
 * international format"), and while FormProviderV2's handleChange already
 * filters typed input down to digits, a pasted or browser-autofilled
 * "+1 (905) 886-1391" is the kind of thing that quietly loses a lead. Same
 * normalisation the /dpw mapper does.
 *   OLD (napes original): const rawPhone = ((body.phone as string) || "").replace(/\s+/g, "");
 *
 * Throws on failure so FormProviderV2 catches it, shows the error toast, and
 * — critically — leaves okRef false so the thank-you popup does NOT open on a
 * failed lead. submitQRContactForm itself never throws: it resolves to
 * { success:false, message } for every failure path (validation, 429 rate
 * limit, 5xx, network drop, timeout), so `result.message` is always a
 * user-presentable string.
 *
 * SUPERSEDED (first cut of this file, 2026-08-19) — posted to the dedicated
 * /dpw endpoint via the shared mapper, against the capitalised apiFields:
 *   const result = await submitDpwContactForm(mapDpwFormBody(body));
 *   if (!result.success) throw new Error(result.message);
 *   return result.data;
 *
 * @param okRef - set true ONLY on a confirmed 200; read by the wrapper below
 *   to decide whether to open the thank-you popup.
 */
const makeSubmitContactForm =
  (okRef: React.RefObject<boolean>) =>
  async (body: OBJECT): Promise<unknown> => {
    okRef.current = false;

    const phone = ((body.phone as string) || "").trim();
    // "+91 9058861391" → "+919058861391"; "+1 (905) 886-1391" → "+19058861391"
    const rawPhone = phone
      ? (phone.startsWith("+") ? "+" : "") + phone.replace(/\D/g, "")
      : "";

    const result = await submitQRContactForm({
      name: (body.name as string) || "",
      email: (body.email as string) || "",
      mobile: rawPhone,
      company_name: (body.company as string) || "",
      designation: (body.designation as string) || "",
      message: (body.message as string) || "",
    });

    if (!result.success) {
      throw new Error(result.message);
    }

    okRef.current = true;
    return result.data;
  };

/* Input style matching HTML exactly */
const INPUT_CLASS =
  "w-full bg-[#f9f9f9] border-[1.5px] border-[#e5e5e5] rounded-[9px] py-[11px] px-[13px] text-[14px] text-black placeholder:text-[#9a9a9a] outline-none transition-all duration-200 focus:border-[#7847DC] focus:bg-white focus:shadow-[0_0_0_3px_rgba(120,71,220,0.1)]";

/* Inner form renderer */
function ContactFormInner({ onDone }: { onDone: () => void }) {
  const {
    fields,
    formData,
    handleChange,
    handleSubmit,
    validationErrors,
    loading,
  } = useFormContextV2();

  const onFormSubmit = async (e: React.FormEvent) => {
    // handleSubmit swallows API errors (it catches and toasts them), so it
    // resolves either way — the parent reads okRef to tell success from
    // failure before deciding to open the thank-you popup. Awaiting is what
    // guarantees okRef is already settled by the time onDone() runs.
    await handleSubmit(e);
    // OLD (napes): console.log("Form submitted successfully with data:", formData);
    // Dropped in this copy — it printed the visitor's name/email/phone into
    // the browser console on every submit.
    // OLD (first cut): setTimeout(() => onSuccess(), 100);
    // The 100ms defer is gone with the redirect: onSubmit is awaited inside
    // handleSubmit, so okRef is set before the await above returns and there
    // is nothing left to wait for.
    onDone();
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
                    // `type: "name"` isn't a real HTML input type — it's a
                    // marker so FormProviderV2's handleChange filters
                    // digits/symbols out of it without also filtering
                    // Company Name/Message. Render it as plain text.
                    type={field.type === "name" ? "text" : field.type}
                    value={formData[field.name] ?? ""}
                    placeholder={field.placeholder || ""}
                    required={field.required}
                    onChange={handleChange}
                    maxLength={field.maxLength}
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
        <Btn
          type="submit"
          disabled={loading}
          pressScale={0.97}
          className="mt-[22px] w-full py-[13px] px-[28px] bg-[#7847DC] hover:bg-[#6535c8] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_rgba(120,71,220,0.32)] text-white text-[14.5px] font-semibold rounded-[9px] flex items-center justify-center gap-[8px] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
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
        </Btn>
      </form>
    </div>
  );
}

/* Outer wrapper */
export default function ContactForm() {
  // Thank-you popup visibility. Was `showSuccess` (which only ever fed the
  // permanently-hidden inline bar below); now it also — and mainly — drives
  // <ThankYouPopup/>, this page's replacement for the /thank-you redirect.
  const [showSuccess, setShowSuccess] = useState(false);

  /**
   * Success flag. Needed because FormProviderV2.handleSubmit catches API
   * failures internally (turning them into an error toast) and resolves
   * normally either way — so "the submit finished" is NOT "the lead landed".
   * makeSubmitContactForm sets this true only on a confirmed 200, which is
   * what stops the thank-you popup opening on a failed submit. A ref, not
   * state, because it must be readable synchronously right after the await
   * without waiting for a re-render.
   */
  const okRef = useRef(false);

  // Bind the ref into the submit fn. Not memoised on purpose: FormProviderV2
  // only ever *calls* onSubmit inside handleSubmit — it never compares its
  // identity or puts it in a dependency array — so a fresh closure per render
  // costs nothing and avoids a useCallback with an un-analysable callee.
  const submitContactForm = makeSubmitContactForm(okRef);

  const handleDone = useCallback(() => {
    // Failed submit → FormProviderV2 already showed an error toast; the
    // visitor stays on the (still-filled) form. Nothing more to do here.
    if (!okRef.current) return;
    setShowSuccess(true);
    // NOTE: no auto-dismiss timer. The napes original hid the inline bar
    // after 7s; a modal that vanishes on its own would be worse than one the
    // visitor closes, so the popup now stays until dismissed (× / Close /
    // Escape / backdrop click).
    // OLD: setTimeout(() => setShowSuccess(false), 7000);
  }, []);

  return (
    <div className="flex flex-col gap-[14px]">
      {/* Success bar — matches HTML exactly.
          NOTE: carried over from the napes original as-is, including the
          `&& false` that keeps it permanently hidden. On napes this was dead
          because FormProviderV2 redirected to /thank-you instead; here it
          stays dead because <ThankYouPopup/> below is the confirmation.
          Left in place rather than deleted, per repo convention. */}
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
        /**
         * Stay on-page — the thank-you POPUP is the confirmation.
         *
         * Without this the provider falls back to its default
         * redirectTo = THANK_YOU_ROUTE ("/thank-you"), which is what was
         * navigating visitors off this campaign surface and into the main PR
         * site shell. Same opt-out the two /dpw forms use.
         */
        redirectTo={null}
        testing={
          true
        } /* Skip captcha validation — this form has no captcha field */
      >
        <ContactFormInner onDone={handleDone} />
      </FormProviderV2>

      {/* Thank-you popup — shown only on a confirmed successful submit. */}
      <ThankYouPopup
        open={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
}
