"use client";

import { OBJECT } from "@/types";
// import Form from "../../common/forms/Form";
import { fetchQuickFormAPI } from "@/lib/forms/api";
// import { cout } from "@/utils/helpers";
import { ActiveTabContext } from "./ReportOverview";
import React from "react";
import FormV2 from "../../common/forms/v2/FormV2";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import { InputFields } from "@/data/Inputs";

type Props = {
  className?: string;
};

const defaultInputStyle = {
  containerClass: "",
  inputClass:
    "w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1",
  labelClass: "block text-black-2 mb-1",
  // errorClass: "",
  // colSpan: 0,
  // placeholderClass: "string",
  showClearButton: false,
};

function ReportSample({ className }: Props) {
  const { report } = React.useContext(ActiveTabContext);

  // 2026-05-29 (follow-up to the same-day Full Name merge ship): the
  // pre-existing `splitFullName` helper here is GONE — Freshworks now reads
  // a single hidden `cf_name` input (see below) instead of two hidden
  // firstName + lastName halves, so no per-half split is needed. The helper
  // is preserved as a canonical reference at dummy/snippets/splitFullName.ts
  // (gitignored, local-only) in case a future change needs it back.

  // Define the fields array dynamically for the Form component
  const fields = [
    // 2026-05-29 — Sitewide port of the SubscribeForm "merge first+last into
    // a single Full Name" change (originally landed 2026-05-28 on the
    // price-trend subscribe form, see ../price-trend-products/subscribe/
    // SubscribeForm.tsx). The visible input is the Full Name; the two
    // `showField: false` mirrors just below feed Freshworks + the /pcrreport
    // backend with discrete first_name / last_name halves, auto-derived
    // from Full Name keystrokes via the `derive` callback. Original
    // firstName + lastName entries preserved (commented out further down)
    // per the never-delete-old-code rule, in case we need to revert.
    {
      name: InputFields.fullName.name,
      label: InputFields.fullName.label,
      placeholder: InputFields.fullName.placeholder,
      apiField: "Name",
      type: "text",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: defaultInputStyle,
    },
    // 2026-05-29 (follow-up) — Single hidden `cf_name` mirror of the visible
    // Full Name field above. Freshworks DOM-scrapes this field by `name`
    // attribute at submit time (the form is FW-integrated via
    // `additionalData.fw:true`); the value just mirrors the user's typed
    // Full Name verbatim — no firstName/lastName split anymore.
    //
    // `showField: false` does three things:
    //   1. FormV2 hides the wrapping container via `display: none`
    //   2. FormProviderV2.validate() skips it (no required / customValidator)
    //   3. fieldInputV2's inner <input> becomes type="hidden" (kills browser
    //      autofill + tab focus — defense in depth)
    //
    // `apiField` is intentionally omitted so this field is excluded from the
    // /pcrreport API body (the FormProviderV2 apiBody reduce has a matching
    // `if (!field.apiField) return acc;` guard added 2026-05-29). The visible
    // Full Name field above carries the name to the backend under `Name`.
    //
    // The pre-2026-05-29 firstName + lastName hidden mirrors that used to
    // sit here (with `derive` callbacks calling splitFullName()) are
    // preserved as the commented block below per the never-delete-old-code
    // rule; the splitFullName helper itself lives at dummy/snippets/
    // splitFullName.ts.
    {
      name: "cf_name",
      label: "cf_name",
      placeholder: "",
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        d[InputFields.fullName.name] || "",
    },
    // {
    //   name: InputFields.firstName.name,
    //   label: InputFields.firstName.label,
    //   placeholder: InputFields.firstName.placeholder,
    //   apiField: "firstName",
    //   type: "text",
    //   value: "",
    //   showField: false,
    //   derive: (d: Record<string, string>) =>
    //     splitFullName(d[InputFields.fullName.name] || "").first,
    // },
    // {
    //   name: InputFields.lastName.name,
    //   label: InputFields.lastName.label,
    //   placeholder: InputFields.lastName.placeholder,
    //   apiField: "lastName",
    //   type: "text",
    //   value: "",
    //   showField: false,
    //   derive: (d: Record<string, string>) =>
    //     splitFullName(d[InputFields.fullName.name] || "").last,
    // },
    // Original visible firstName + lastName entries (pre-2026-05-29).
    // Preserved per the never-delete-old-code rule so a revert is a
    // copy-paste away.
    // {
    //   name: InputFields.firstName.name,
    //   label: InputFields.firstName.label,
    //   placeholder: InputFields.firstName.placeholder,
    //   apiField: "firstName",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   customValidator: (value: string) =>
    //     value.trim() === "" ? "Full Name is required" : null,
    //   style: defaultInputStyle,
    // },
    // {
    //   name: InputFields.lastName.name,
    //   label: InputFields.lastName.label,
    //   placeholder: InputFields.lastName.placeholder,
    //   apiField: "lastName",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   customValidator: (value: string) =>
    //     value.trim() === "" ? "Last Name is required" : null,
    //   style: defaultInputStyle,
    // },
    // Country: submitted to the API + Freshworks but NEVER shown. Migrated
    // 2026-05-29 from a previously-VISIBLE col-span-1 entry to the cleaner
    // `showField: false` flag (cf. the Field type addition on 2026-05-28).
    // CountryInputV2 still mounts so its useEffect can mirror the form
    // context's `selectedCountryData` (driven by the phone input's flag
    // dropdown) into formData["Country"]. Old visible entry preserved
    // (commented) below.
    {
      name: InputFields.country.name,
      label: InputFields.country.label,
      placeholder: InputFields.country.placeholder,
      apiField: "Country",
      type: "country",
      value: "",
      showField: false,
    },
    // {
    //   name: InputFields.country.name,
    //   label: InputFields.country.label,
    //   placeholder: InputFields.country.placeholder,
    //   apiField: "Country",
    //   type: "country",
    //   value: "",
    //   required: true,
    //   style: {
    //     ...defaultInputStyle,
    //     showClearButton: false,
    //   },
    // },
    // 2026-05-29 — Sitewide visible-field-order standardization: sequence is
    // fullName → businessEmail → phnNumber → companyName → message →
    // captcha. On this form businessEmail moved up (was AFTER phnNumber
    // pre-2026-05-29) so it pairs with fullName in row 1; phnNumber pairs
    // with companyName in row 2.
    {
      name: InputFields.businessEmail.name,
      label: InputFields.businessEmail.label,
      placeholder: InputFields.businessEmail.placeholder,
      apiField: "Email",
      type: "email",
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: defaultInputStyle,
    },
    {
      name: InputFields.phnNumber.name,
      label: InputFields.phnNumber.label,
      placeholder: InputFields.phnNumber.placeholder,
      apiField: "MobileNumber",
      type: "phone",
      value: "",
      required: true,
      countryCodeRequired: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Mobile Number is required" : null,
      style: defaultInputStyle,
    },
    {
      name: InputFields.companyName.name,
      label: InputFields.companyName.label,
      placeholder: InputFields.companyName.placeholder,
      apiField: "CompanyName",
      type: "text",
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    // 2026-05-29 — Dropped Designation/JobTitle field sitewide (mirrors the
    // SubscribeForm reference). Original visible entry preserved (commented)
    // below per the never-delete-old-code rule.
    // {
    //   name: InputFields.designation.name,
    //   label: InputFields.designation.label,
    //   placeholder: InputFields.designation.placeholder,
    //   apiField: "JobTitle",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   style: defaultInputStyle,
    // },
    {
      name: InputFields.message.name,
      label: InputFields.message.label,
      placeholder: InputFields.message.placeholder,
      // Note: apiField on this form is "SpecificRequest" (not the standard
      // "Message") — backend contract for /pcrreport. The field IS the same
      // logical message/comments textarea though, so the 2026-05-29 sitewide
      // "message is optional" toggle still applies.
      apiField: "SpecificRequest",
      type: "textarea",
      value: "",
      // 2026-05-29 — Message/comments textarea is optional sitewide
      // (was: required: true).
      required: false,
      style: {
        ...defaultInputStyle,
        containerClass: "col-span-full",
      },
    },
    {
      name: InputFields.captcha.name,
      label: InputFields.captcha.label,
      placeholder: InputFields.captcha.placeholder,
      apiField: "CaptchaInput",
      type: "captchaV2",
      captcha: "",
      value: "",
      required: true,
      customValidator: (v: string) =>
        v.trim() === "" ? "Captcha is required" : null,
      parentClass: "captcha-requestsample",
      style: {
        inputClass: `border-0`,
        containerClass: "desk-sm:col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    // Handle form submission
    // cout(body, "Submitting form with body:");
    body[`ReportId`] = String(report?.id ?? 0);
    await fetchQuickFormAPI("pcrreport", body);
    // return response;
  };

  return (
    <div className={`${className}`}>
      <FormProviderV2
        fields={fields}
        additionalData={{
          formId: "pcr-report-request-sample-form",
          fw: true,
          queryType: "Request Sample - Production Cost Report",
          hiddenField: true,
          resourceName: report?.name || "",
          resourceCategory: "PCR Report",
        }}
        buttonText="Send Message"
        apiEndpoint="/api/submit" // Update with your actual API endpoint
        onSubmit={handleFormSubmit}
        isCountryDataNeeded={true} // Indicate that this field is a phone input
        style={{
          gridCols: 2, // Single column for mobile, can be changed dynamically
          gap: 4, // Gap between fields
          SubmitbuttonClass:
            "w-full bg-purple-3 text-white py-3 rounded hover:bg-purple-43 transition",
        }}
      >
        <FormV2 />
      </FormProviderV2>
    </div>
  );
}

export default ReportSample;

{
  /* <Form
  fields={fields}
  buttonText="Send Message"
  apiEndpoint="/api/submit" // Update with your actual API endpoint
  onSubmit={handleFormSubmit}
  isCountryCodeNeeded={true} // Indicate that this field is a phone input
  style={{
    gridCols: 2, // Single column for mobile, can be changed dynamically
    gap: 4, // Gap between fields
    SubmitbuttonClass:
    "w-full bg-purple-3 text-white py-3 rounded hover:bg-purple-43 transition",
    }} 
    />*/
}
