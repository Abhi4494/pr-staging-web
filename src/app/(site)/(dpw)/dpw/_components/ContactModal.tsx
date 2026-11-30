"use client";

/**
 * ContactModal — Contact Us popup (Figma frame 2: white card over dimmed
 * page). AUTO-OPENS on every page load/refresh via DpwAutoContactModal
 * (QR-scan landing behaviour, same as napes — 2026-08-18 brief).
 *
 * v2 (2026-08-18): rewired from the v1 UI-only submit to the project's
 * FormProviderV2 pattern, referencing the napes get-in-touch form
 * (src/components/ui/sections/get-in-touch/ContactForm.tsx):
 *   - FormProviderV2 owns state/validation/country data; we render a
 *     CUSTOM layout (not FormV2) to match the Figma design exactly.
 *   - v3 (2026-08-18): now submits to the DEDICATED DPW endpoint
 *     (admin/auth/store-contact-dpw on the admin_sourcing_compass service)
 *     via submitDpwContactForm — this is the "it will be changed" the v2
 *     note below anticipated. OLD target was the site's contact-us API
 *     (form/contact-us-submit) via objectToFormData + fetchFormDataAPI.
 *   - Dummy captchaV2 field + testing={true} bypass captcha validation
 *     (no captcha in the design) — same trick as the napes form.
 *   - On success the parent shows DpwThankYouPopup (redirectTo={null}
 *     keeps FormProviderV2 from routing to /thank-you, which would drop
 *     the visitor into the PR site shell).
 *
 * Fields per the Figma modal: Name*, Email Address*, Phone Number*,
 * Company Name, Message.
 */
import { useEffect, useRef } from "react";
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
import { CONTACT_MODAL } from "./content";
import { CloseIcon } from "./DpwIcons";
import DpwPhoneInput from "./DpwPhoneInput";
import Btn from "@/components/ui/common/Btn";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "@/utils/helpers";

// Shared input styling — matches the design's bordered, rounded fields.
const inputCls =
  "w-full rounded-lg border border-[#E2E0E6] bg-white px-3.5 py-2.5 text-sm text-[#1B1338] placeholder:text-[#A8A3B3] outline-none focus:border-[#7951BD] focus:ring-2 focus:ring-[#7951BD]/20 transition";

// Label styling — small bold with red asterisk added inline where required.
const labelCls = "mb-1.5 block text-[13px] font-semibold text-[#1B1338]";

/* Field definitions — apiField names mirror the /contact-us form
   (Name / Email / PhoneNumber / CompanyName / Message).

   The `half` containerClass marker (2026-08-19) pairs Name + Email onto one
   row on every screen above the mobile floor — see .dpw-modal-half in
   dpw.css. Only these two carry it; every other field spans the full width
   exactly as before. Same marker convention the sibling ContactForm.tsx
   already uses for its 2-col rows. */
const MODAL_FIELDS: Field[] = [
  {
    name: "name",
    label: "Name",
    apiField: "Name",
    type: "name",
    maxLength: NAME_MAX_LENGTH,
    value: "",
    placeholder: "John Doe",
    required: true,
    customValidator: (v: string) => (v.trim() === "" ? "Name is required" : null),
    style: { containerClass: "half" },
  },
  {
    name: "email",
    label: "Email Address",
    apiField: "Email",
    type: "email",
    maxLength: EMAIL_MAX_LENGTH,
    value: "",
    placeholder: "john@example.com",
    required: true,
    customValidator: (v: string) =>
      !/\S+@\S+\.\S+/.test(v) ? "Invalid email address" : null,
    style: { containerClass: "half" },
  },
  {
    name: "phone",
    label: "Phone Number",
    apiField: "PhoneNumber",
    type: "phone",
    value: "",
    placeholder: "555 000 0000",
    required: true,
    countryCodeRequired: true,
  },
  {
    name: "company",
    label: "Company Name",
    apiField: "CompanyName",
    type: "text",
    maxLength: COMPANY_NAME_MAX_LENGTH,
    value: "",
    placeholder: "Acme Corp",
    required: false,
  },
  // 2026-11-05 — Designation added (optional), same field the sibling
  // ContactForm.tsx already carries. apiField "Designation" is what
  // mapDpwFormBody reads for the dedicated DPW endpoint (NOT "JobTitle").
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
    placeholder: "Tell us how we can help you...",
    required: false,
    row: 3,
  },
  /**
   * Dummy captcha field — prevents FormProviderV2 from auto-injecting its
   * default captchaV2 field (which would fail validation since no captcha
   * is rendered — the Figma modal has none). Same bypass as the napes
   * get-in-touch form; skipped in rendering below.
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
function ModalFormInner({ onDone }: { onDone: () => void }) {
  const { fields, formData, handleChange, handleSubmit, validationErrors, loading } =
    useFormContextV2();

  return (
    <form
      /**
       * 2-col grid (2026-08-19). Was `space-y-4`; the swap is visually
       * identical while every child spans both columns — gap-4 reproduces the
       * same 16px rhythm — and it is what lets the two `half` fields sit side
       * by side above the mobile floor. Everything else, including the submit
       * button and the required-note, keeps col-span-full.
       */
      className="mt-5 grid grid-cols-2 gap-4"
      onSubmit={async (e) => {
        // handleSubmit swallows errors internally (toast on failure) — the
        // submit fn flips a success flag read by the parent via onDone.
        await handleSubmit(e);
        onDone();
      }}
    >
      {fields?.map((field) => {
        // Dummy captcha never renders.
        if (field.type === "captcha" || field.type === "captchaV2") return null;
        const hasError = !!validationErrors[field.name];
        const id = `dpw-m-${field.name}`;
        // `half` → .dpw-modal-half, which is full-width on mobile and narrows
        // to one column from 577px up (see dpw.css).
        const isHalf = field.style?.containerClass === "half";

        return (
          <div
            key={field.name}
            className={isHalf ? "dpw-modal-half" : "col-span-full"}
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
                rows={field.row || 3}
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

      {/* Send Message — full-width purple bar per the design. */}
      <Btn
        type="submit"
        disabled={loading}
        pressScale={0.97}
        className="col-span-full w-full rounded-lg bg-[#7951BD] py-3 text-sm font-semibold text-white transition hover:bg-[#543585] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : CONTACT_MODAL.submitLabel}
      </Btn>
      <p className="col-span-full text-[11px] text-[#A8A3B3]"> <span className="text-red-500">*</span>{CONTACT_MODAL.requiredNote}</p>
    </form>
  );
}

export default function ContactModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  // Fired after a CONFIRMED successful API submit — parent closes the modal
  // and opens the thank-you popup.
  onSuccess: () => void;
}) {
  // Success flag — set by the submit fn (only reached when the API call
  // resolved), read after handleSubmit returns. Needed because
  // FormProviderV2.handleSubmit catches failures internally.
  const okRef = useRef(false);

  // Close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  /**
   * Submit — posts to the dedicated DPW endpoint (store-contact-dpw).
   *
   * This modal has no Designation input, so `Designation` is absent from the
   * body and the mapper defaults it to "" — accepted by the API and stored
   * as NULL.
   *
   * MUST throw on failure: FormProviderV2 catches the throw and shows its
   * message as an error toast, and the throw is what keeps okRef false so
   * the parent does NOT advance to the thank-you popup on a failed lead.
   */
  const submitModalForm = async (body: OBJECT): Promise<unknown> => {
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
  const submitModalForm = async (body: OBJECT): Promise<unknown> => {
    okRef.current = false;
    const formBody = objectToFormData(body as Record<string, string>);
    const result = await fetchFormDataAPI("contact", formBody);
    okRef.current = true;
    return result;
  }; */

  return (
    // Overlay — dimmed backdrop per the design (#101124 @ ~80%); clicking it closes.
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101124]/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={CONTACT_MODAL.title}
    >
      {/* Card — stopPropagation so inner clicks don't close the overlay. */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[420px] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
      >
        {/* Close (×) — top-right, subtle grey. */}
        <Btn
          type="button"
          onClick={onClose}
          aria-label="Close"
          pressScale={0.9}
          className="absolute right-4 top-4 rounded-full p-1 text-[#A8A3B3] transition hover:bg-[#F2F0F5] hover:text-[#1B1338]"
        >
          <CloseIcon className="h-4 w-4" />
        </Btn>

        <h3 className="font-poppins text-xl font-bold text-[#1B1338]">
          {CONTACT_MODAL.title}
        </h3>
        <p className="mt-1 text-xs text-[#6E687C]">{CONTACT_MODAL.subtitle}</p>

        <FormProviderV2
          fields={MODAL_FIELDS}
          buttonText={CONTACT_MODAL.submitLabel}
          apiEndpoint=""
          isCountryDataNeeded={true}
          onSubmit={submitModalForm}
          clearAfterSubmit={true}
          // Stay on-page: the thank-you POPUP is the confirmation, not the
          // site-wide /thank-you route (which carries PR chrome).
          redirectTo={null}
          testing={true} /* Skip captcha validation — no captcha field rendered */
        >
          <ModalFormInner
            onDone={() => {
              // Only advance to the thank-you popup when the API confirmed.
              if (okRef.current) onSuccess();
            }}
          />
        </FormProviderV2>
      </div>
    </div>
  );
}
