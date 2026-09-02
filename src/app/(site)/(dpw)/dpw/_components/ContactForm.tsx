"use client";

/**
 * ContactForm — inline white form card inside the footer CTA section
 * (NOT the auto-open modal; that's ContactModal.tsx with slightly
 * different fields). Per the design: Name / Number (side by side),
 * Email / Company Name (side by side), Designation, Message,
 * purple "Send message" bar, small consent line.
 *
 * v2 (2026-08-18): rewired from the v1 UI-only submit to the project's
 * FormProviderV2 pattern, referencing the napes get-in-touch form
 * (src/components/ui/sections/get-in-touch/ContactForm.tsx):
 *   - FormProviderV2 owns state/validation/country data; custom layout
 *     (not FormV2) keeps the Figma design intact.
 *   - v3 (2026-08-18): now submits to the DEDICATED DPW endpoint
 *     (admin/auth/store-contact-dpw on the admin_sourcing_compass service)
 *     via submitDpwContactForm — this is the "it will be changed" the v2
 *     note below anticipated. OLD target was the site's contact-us API
 *     (form/contact-us-submit) via objectToFormData + fetchFormDataAPI.
 *   - Dummy captchaV2 field + testing={true} bypass captcha (no captcha
 *     in the design) — same trick as the napes form.
 *   - redirectTo={null} + DpwThankYouPopup on success ("after filling any
 *     form a thank you pop up should be shown").
 */
import { useRef, useState } from "react";
import {
  FormProviderV2,
  useFormContextV2,
} from "@/components/ui/common/forms/v2/FormProviderv2";
import type { Field } from "@/components/ui/common/forms/type";
import type { OBJECT } from "@/types";
// Dedicated /dpw lead endpoint + the shared FormProviderV2-body → payload
// mapper (see src/lib/dpw/api.ts for the verified API contract).
import { mapDpwFormBody, submitDpwContactForm } from "@/lib/dpw/api";
/* OLD (v2, contact-us API — superseded 2026-08-18):
import { objectToFormData } from "@/utils/helpers";
import { fetchFormDataAPI } from "@/lib/forms/api"; */
import { CONTACT } from "./content";
import DpwPhoneInput from "./DpwPhoneInput";
import DpwThankYouPopup from "./DpwThankYouPopup";
import Btn from "@/components/ui/common/Btn";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "@/utils/helpers";

// Field styling shared across inputs/textarea.
const inputCls =
  "w-full rounded-[10px] border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1B1338] placeholder:text-[#A8A3B3] outline-none focus:border-[#7951BD] focus:ring-2 focus:ring-[#7951BD]/20 transition";
const labelCls = "mb-1.5 block text-sm font-semibold text-[#241A3B]";

/* Field definitions — apiField names mirror the /contact-us form. The
   `half` containerClass flag drives the Figma 2-col rows:
   Name|Number, then Email|Company Name; the rest span full width. */
const FORM_FIELDS: Field[] = [
  {
    name: "name",
    label: "Name",
    apiField: "Name",
    type: "name",
    maxLength: NAME_MAX_LENGTH,
    value: "",
    placeholder: "Your full name",
    required: true,
    customValidator: (v: string) => (v.trim() === "" ? "Name is required" : null),
    style: { containerClass: "half" },
  },
  {
    name: "phone",
    label: "Number",
    apiField: "PhoneNumber",
    type: "phone",
    value: "",
    placeholder: "555 123 4567",
    required: true,
    countryCodeRequired: true,
    style: { containerClass: "half" },
  },
  {
    name: "email",
    label: "Email",
    apiField: "Email",
    type: "email",
    maxLength: EMAIL_MAX_LENGTH,
    value: "",
    placeholder: "you@company.com",
    required: true,
    customValidator: (v: string) =>
      !/\S+@\S+\.\S+/.test(v) ? "Invalid email address" : null,
    style: { containerClass: "half" },
  },
  {
    name: "company",
    label: "Company Name",
    apiField: "CompanyName",
    type: "text",
    maxLength: COMPANY_NAME_MAX_LENGTH,
    value: "",
    placeholder: "Company name",
    required: true,
    style: { containerClass: "half" },
  },
  {
    name: "designation",
    label: "Designation",
    apiField: "Designation",
    type: "text",
    value: "",
    placeholder: "Your role",
    required: false,
  },
  {
    name: "message",
    label: "Message",
    apiField: "Message",
    type: "textarea",
    value: "",
    placeholder: "How can we help you?",
    required: false,
    row: 4,
  },
  /**
   * Dummy captcha field — blocks FormProviderV2's auto-injected captchaV2
   * (no captcha in the Figma design). Same bypass as the napes form;
   * skipped in rendering below.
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

/* Inner renderer — custom layout over FormProviderV2 context. */
function FooterFormInner({ onDone }: { onDone: () => void }) {
  const { fields, formData, handleChange, handleSubmit, validationErrors, loading } =
    useFormContextV2();

  return (
    <form
      className="mt-6 grid grid-cols-2 gap-4 mob-lg:grid-cols-1"
      onSubmit={async (e) => {
        // handleSubmit swallows API errors (toast) — success is confirmed
        // via the okRef flag in the parent, surfaced through onDone.
        await handleSubmit(e);
        onDone();
      }}
    >
      {fields?.map((field) => {
        // Dummy captcha never renders.
        if (field.type === "captcha" || field.type === "captchaV2") return null;
        const hasError = !!validationErrors[field.name];
        // `half` fields share a 2-col row; everything else spans full width.
        const isHalf = field.style?.containerClass === "half";
        const id = `dpw-f-${field.name}`;

        return (
          <div
            key={field.name}
            className={isHalf ? "mob-lg:col-span-full" : "col-span-full"}
          >
            <label className={labelCls} htmlFor={id}>
              {field.label}{" "}
              {field.required && <span className="text-red-500">*</span>}
            </label>

            {field.type === "phone" ? (
              // Country-code prefix + number input (napes PhoneInput fork).
              <DpwPhoneInput
                name={field.name}
                value={formData[field.name] ?? ""}
                placeholder={field.placeholder || ""}
                required={field.required}
                error={hasError ? validationErrors[field.name] : undefined}
                onChange={handleChange}
              />
            ) : field.type === "textarea" ? (
              <textarea
                id={id}
                name={field.name}
                value={formData[field.name] ?? ""}
                placeholder={field.placeholder || ""}
                required={field.required}
                rows={field.row || 4}
                onChange={handleChange}
                className={`${inputCls} resize-none ${hasError ? "!border-red-500" : ""}`}
              />
            ) : (
              <input
                id={id}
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
                className={`${inputCls} ${hasError ? "!border-red-500" : ""}`}
              />
            )}

            {hasError && (
              <p className="mt-1 text-xs text-red-500">{validationErrors[field.name]}</p>
            )}
          </div>
        );
      })}

      {/* Send message — purple bar per the design; spans both columns. */}
      <Btn
        type="submit"
        disabled={loading}
        pressScale={0.97}
        className="col-span-full w-full rounded-[12px] bg-[#543585] shadow-[0_10px_24px_-8px_rgba(84,53,133,0.20)] py-3.5 text-base font-bold text-white transition hover:bg-[#7951BD] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : CONTACT.form.submitLabel}
      </Btn>
      <p className="col-span-full text-center text-xs text-[#6B7280]">
        {CONTACT.form.disclaimer}
      </p>
    </form>
  );
}

export default function ContactForm() {
  // thanksOpen — thank-you popup after a confirmed successful submit.
  const [thanksOpen, setThanksOpen] = useState(false);
  // Success flag set by the submit fn (see ContactModal for rationale —
  // FormProviderV2.handleSubmit catches failures internally).
  const okRef = useRef(false);

  /**
   * Submit — posts to the dedicated DPW endpoint (store-contact-dpw).
   *
   * This form carries all six mapped fields (the modal omits Designation).
   *
   * MUST throw on failure: FormProviderV2 catches the throw and shows its
   * message as an error toast, and the throw is what keeps okRef false so
   * the thank-you popup does NOT open on a failed lead.
   */
  const submitFooterForm = async (body: OBJECT): Promise<unknown> => {
    okRef.current = false;
    const result = await submitDpwContactForm(
      mapDpwFormBody(body as Record<string, unknown>),
    );
    // Rate limit (429), validation (400), server (500) and network failures
    // all arrive here as success:false with a presentable message.
    if (!result.success) throw new Error(result.message);
    okRef.current = true;
    return result.data;
  };

  /* OLD (v2, contact-us API — superseded 2026-08-18):
  const submitFooterForm = async (body: OBJECT): Promise<unknown> => {
    okRef.current = false;
    const formBody = objectToFormData(body as Record<string, string>);
    const result = await fetchFormDataAPI("contact", formBody);
    okRef.current = true;
    return result;
  }; */

  return (
    <div className="rounded-[16px] bg-white p-7 shadow-xl tab-sm:p-5">
      <h3 className="font-poppins text-[22px] font-bold text-[#241A3B]">
        {CONTACT.form.title}
      </h3>
      <p className="mt-1.5 text-xs text-[#6B7280]">{CONTACT.form.subtitle}</p>

      <FormProviderV2
        fields={FORM_FIELDS}
        buttonText={CONTACT.form.submitLabel}
        apiEndpoint=""
        isCountryDataNeeded={true}
        onSubmit={submitFooterForm}
        clearAfterSubmit={true}
        // Stay on-page: thank-you POPUP is the confirmation (no /thank-you
        // redirect — that route carries the PR site chrome).
        redirectTo={null}
        testing={true} /* Skip captcha validation — no captcha field rendered */
      >
        <FooterFormInner
          onDone={() => {
            if (okRef.current) setThanksOpen(true);
          }}
        />
      </FormProviderV2>

      {/* Thank-you popup — required after ANY successful form submit. */}
      <DpwThankYouPopup open={thanksOpen} onClose={() => setThanksOpen(false)} />
    </div>
  );
}
