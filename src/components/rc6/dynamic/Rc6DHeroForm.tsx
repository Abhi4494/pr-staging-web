"use client";

/**
 * Hero "Access Your Free … Price Sample" form — the site's own form stack end to end: FormProviderV2 (state, validation, captcha, country / dial
 * code, `query_from_type`, redirect) rendering through FormV2 + FieldInputV2 (PhoneNumberInputV2, CaptchaInputV2, the hidden country field).
 * Same fields / apiFields / Freshworks contract / `requestpt` endpoint as the live price-trend request-sample form (PriceTrendForm.tsx).
 *
 * v6-design specifics are done with per-field `style` classes plus the scoped rc6d.css (the design's own `.field / label / input / .btn` rules
 * skin the inputs; the phone, captcha and multi-select skins live in rc6d.css too). The "I need" multi-select is the new `multi-select` field
 * type in FieldInputV2; it is sent to the backend as `other_requirement` (ticked values joined with ", ").
 *
 * `query_from_type` comes from `additionalData.queryType` (it also feeds the hidden `cf_query_type`).
 */
import { useState } from "react";
import { useRouter } from "next/navigation";
import Rc6DPostSubmitPopup, { parseSubmitInfo, type SubmitInfo } from "@/components/rc6/dynamic/Rc6DPostSubmitPopup";
import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
import type { Field } from "@/components/ui/common/forms/type";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { COMPANY_NAME_MAX_LENGTH, EMAIL_MAX_LENGTH, NAME_MAX_LENGTH } from "@/utils/helpers";
import type { OBJECT, Option } from "@/types";

/** Sent as `query_from_type` (backend) and `cf_query_type` (Freshworks). Same "Request Sample - <thing>" convention as the other request-sample forms. */
export const RC6_HERO_QUERY_TYPE = "Request Sample - Price Trend Banner";

const NEEDS: Option[] = ["Latest prices", "Historical price data", "Price forecast", "Supplier list", "Custom report"].map((v, i) => ({ id: i + 1, label: v, value: v }));

const splitFullName = (full: string) => {
  const parts = (full || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  return { first: parts.slice(0, -1).join(" "), last: parts[parts.length - 1] };
};

const half = { containerClass: "field col-span-1 min-w-0", inputClass: "w-full", errorClass: "f-err", showClearButton: false };
const wide = { containerClass: "field col-span-full min-w-0", inputClass: "w-full", errorClass: "f-err", showClearButton: false };

const FIELDS: Field[] = [
  { name: "full_name", label: "Full name", apiField: "Name", type: "name", placeholder: "Your name", maxLength: NAME_MAX_LENGTH, value: "", required: true, customValidator: (v) => (v.trim() === "" ? "Full name is required" : null), style: half },
  // hidden first/last-name mirrors for Freshworks + CRM (derived from Full name, as on the live form)
  { name: "first_name", label: "First Name", type: "text", value: "", showField: false, derive: (d) => splitFullName(d["full_name"] || "").first },
  { name: "last_name", label: "Last Name", type: "text", value: "", showField: false, derive: (d) => splitFullName(d["full_name"] || "").last },
  { name: "country", label: "Country", apiField: "Country", type: "country", value: "", showField: false },
  { name: "business_email", label: "Business email", apiField: "Email", type: "email", placeholder: "you@company.com", maxLength: EMAIL_MAX_LENGTH, value: "", required: true, customValidator: (v) => (!/\S+@\S+\.\S+/.test(v) ? "Enter a valid email address" : null), style: half },
  { name: "phone_number", label: "Phone / WhatsApp", apiField: "MobileNumber", type: "phone", placeholder: "98765 43210", value: "", required: true, countryCodeRequired: true, customValidator: (v) => (v.trim() === "" ? "Phone number is required" : null), style: { ...half, inputClass: "ph-box" } },
  { name: "company_name", label: "Company", apiField: "CompanyName", type: "text", placeholder: "Company name", maxLength: COMPANY_NAME_MAX_LENGTH, value: "", style: half },
  { name: "JobTitle", label: "Designation", apiField: "JobTitle", type: "text", placeholder: "Your designation", value: "", style: half },
  // "I need": sent to the backend as `other_requirement` (ticked values joined with ", "). Was UI-only before 2026-11-26 (old: sent in `Message`).
  { name: "need", label: "I need", apiField: "other_requirement", type: "multi-select", dropdown: NEEDS, placeholder: "Select requirement", value: "", style: half },
  { name: "captchaInput", label: "Captcha", apiField: "CaptchaInput", type: "captchaV2", placeholder: "Enter the code", captcha: "", value: "", required: true, customValidator: (v) => (v.trim() === "" ? "Captcha is required" : null), parentClass: "cap-v2", style: { ...wide, containerClass: "field cap-field col-span-full min-w-0" } },
];

export default function Rc6DHeroForm({ productId, productName, consent, sendText }: { productId: number; productName: string; consent?: string; sendText?: string }) {
  const router = useRouter();
  // 2026-12-11: the /thank-you redirect is held back (redirectTo={null}); a post-submit popup (business email if personal + Any Additional
  // Requirements) runs first and then sends the user to /thank-you. See Rc6DPostSubmitPopup.
  const [post, setPost] = useState<{ info: SubmitInfo; email: string } | null>(null);
  const goThankYou = () => router.push("/thank-you");
  const onSubmit = async (body: OBJECT) => {
    body["ProductId"] = String(productId ?? 0);
    const response = await fetchQuickFormAPI("requestpt", body);
    const info = parseSubmitInfo(response);
    if (!info.requestSampleId) { goThankYou(); return; } // nothing to amend -> straight to thank-you, as before
    setPost({ info, email: String(body["Email"] ?? "") });
  };
  return (
    <>
      <FormProviderV2
        fields={FIELDS}
        additionalData={{ formId: "rc6-price-trend-hero-form", fw: true, queryType: RC6_HERO_QUERY_TYPE, hiddenField: true, resourceName: productName, resourceCategory: "Price Trend Product" }}
        buttonText={`${sendText || "Send Request"} →`}
        apiEndpoint="/api/submit"
        onSubmit={onSubmit}
        redirectTo={null /* post-submit popup first, then goThankYou(). Old: default redirect */}
        isCountryDataNeeded={true}
        style={{ defaultGridClass: "grid grid-cols-1 min-[480px]:grid-cols-2 gap-x-3", SubmitbuttonClass: "btn btn-primary btn-block" }}
      >
        <FormV2 />
        <p className="consent"><svg className="ic" aria-hidden="true"><use href="#i-lock" /></svg>{consent || "Secure · Reply within a few minutes · No spam. By submitting you agree to be contacted."}</p>
      </FormProviderV2>
      {post && <Rc6DPostSubmitPopup info={post.info} emailOnRecord={post.email} onDone={goThankYou} />}
    </>
  );
}
