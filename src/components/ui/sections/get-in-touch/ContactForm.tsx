/**
 * Contact form card for the Get in Touch page.
 *
 * Uses FormProviderV2 for state management and country-code data.
 * Renders a CUSTOM form layout (not FormV2) to match the HTML design exactly.
 * Saves to localStorage until the backend API is ready.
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
import { submitQRContactForm } from "@/lib/get-in-touch/api";
import Btn from "../../common/Btn";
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
    apiField: "designation",
    type: "text",
    value: "",
    placeholder: "e.g. Procurement Manager, VP Supply Chain",
    required: true,
    style: { containerClass: "col-span-full" },
  },
  {
    name: "message",
    label: "Message",
    apiField: "message",
    type: "textarea",
    value: "",
    placeholder:
      "Tell us about your procurement needs or the markets you\u2019re interested in\u2026",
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
 * Submit handler — maps form fields to API payload shape and calls the API.
 * The API expects: name, email, mobile (with country code), company_name, designation, message.
 * FormProviderV2 passes the compiled formData as `body`.
 *
 * Throws on failure so FormProviderV2 knows the submission failed.
 */
const submitContactForm = async (body: OBJECT): Promise<unknown> => {
  /**
   * FormProviderV2 handles country code prepend for type:"phone" fields
   * with countryCodeRequired:true. The apiBody arrives with phone already
   * formatted as e.g. "+91 9876543210". We strip the space for the API
   * which expects format like "+919876543210".
   */
  const rawPhone = ((body.phone as string) || "").replace(/\s+/g, "");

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
    console.log("Form submitted successfully with data:", formData);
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
          {loading ? "Sending\u2026" : "Send Message"}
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
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSuccess = useCallback(() => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 7000);
  }, []);

  return (
    <div className="flex flex-col gap-[14px]">
      {/* Success bar — matches HTML exactly */}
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
