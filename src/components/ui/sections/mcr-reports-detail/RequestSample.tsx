"use client";

import { OBJECT } from "@/types";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import React, { useContext } from "react";
import FormV2 from "../../common/forms/v2/FormV2";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import { ReportDetails } from "./MCRReportsContainerPage";
import { InputFields } from "@/data/Inputs";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "@/utils/helpers";

type Props = {
  className?: string;
};

const defaultInputStyle = {
  containerClass: "",
  inputClass:
    "w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1",
  labelClass: "block text-black-2 mb-1",
  showClearButton: false,
};

function RequestSample({ className }: Props) {
  //   const { report } = React.useContext(ActiveTabContext);
  const context = useContext(ReportDetails);
  const {
    fullName,
    firstName,
    lastName,
    country,
    phnNumber,
    businessEmail,
    companyName,
    // designation, // 2026-05-29 — unused since the JobTitle/Designation
    // field entry was commented out sitewide. Kept here as a one-line
    // comment per the never-delete-old-code rule so a revert is just an
    // uncomment + field-entry uncomment.
    message,
    captcha,
  } = InputFields;

  // Split a "Full Name" string into a first / last pair for the hidden
  // first_name + last_name fields below.
  //   - 0 words  → { first: "", last: "" }
  //   - 1 word   → { first: <word>, last: "" }       (e.g. "Madonna")
  //   - 2 words  → { first: <w0>, last: <w1> }       (e.g. "John Doe")
  //   - 3+ words → last word goes to `last`, all preceding words join into
  //                `first` (per user requirement: "Deep prakash pandey" →
  //                first: "Deep prakash", last: "pandey")
  // Whitespace is normalised (multiple/leading/trailing spaces collapsed).
  // Mirrored from price-trend-products/subscribe/SubscribeForm.tsx (the
  // 2026-05-28 reference for the Full Name merge across all forms).
  const splitFullName = (full: string): { first: string; last: string } => {
    const parts = (full || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return { first: "", last: "" };
    if (parts.length === 1) return { first: parts[0], last: "" };
    const last = parts[parts.length - 1];
    const first = parts.slice(0, -1).join(" ");
    return { first, last };
  };

  const fields = [
    // 2026-05-29 — Sitewide port of the SubscribeForm "merge first+last into
    // a single Full Name" change (originally landed 2026-05-28 on the
    // price-trend subscribe form, see ../price-trend-products/subscribe/
    // SubscribeForm.tsx). The visible input is the Full Name; the two
    // `showField: false` mirrors just below feed Freshworks + the /requestmrr
    // backend with discrete first_name / last_name halves, auto-derived
    // from Full Name keystrokes via the `derive` callback. Original
    // firstName + lastName entries preserved (commented out further down)
    // per the never-delete-old-code rule, in case we need to revert.
    {
      name: fullName.name,
      label: fullName.label,
      placeholder: fullName.placeholder,
      apiField: "Name",
      type: "name",
      maxLength: NAME_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: defaultInputStyle,
    },
    // Hidden Freshworks-only mirrors of the visible Full Name field above.
    // `showField: false` does three things:
    //   1. FormV2 hides the wrapping container via `display: none`
    //   2. FormProviderV2.validate() skips them (no required / customValidator)
    //   3. fieldInputV2's inner <input> becomes type="hidden" (kills browser
    //      autofill + tab focus — defense in depth)
    // The `derive` callback runs on every keystroke in `full_name` and writes
    // back the computed split, so by submit time formData already has both
    // halves filled in for the Freshworks DOM scrape.
    {
      name: firstName.name,
      label: firstName.label,
      placeholder: firstName.placeholder,
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[fullName.name] || "").first,
    },
    {
      name: lastName.name,
      label: lastName.label,
      placeholder: lastName.placeholder,
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[fullName.name] || "").last,
    },
    // Original visible firstName + lastName entries (pre-2026-05-29).
    // Preserved per the never-delete-old-code rule so a revert is a
    // copy-paste away.
    // {
    //   name: firstName.name,
    //   label: firstName.label,
    //   placeholder: firstName.placeholder,
    //   apiField: "firstName",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   customValidator: (value: string) =>
    //     value.trim() === "" ? "First Name is required" : null,
    //   style: defaultInputStyle,
    // },
    // {
    //   name: lastName.name,
    //   label: lastName.label,
    //   placeholder: lastName.placeholder,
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
      name: country.name,
      label: country.label,
      placeholder: country.placeholder,
      apiField: "Country",
      type: "country",
      value: "",
      showField: false,
    },
    // {
    //   name: country.name,
    //   label: country.label,
    //   placeholder: country.placeholder,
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
      name: businessEmail.name,
      label: businessEmail.label,
      placeholder: businessEmail.placeholder,
      apiField: "Email",
      type: "email",
      maxLength: EMAIL_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: defaultInputStyle,
    },
    {
      name: phnNumber.name,
      label: phnNumber.label,
      placeholder: phnNumber.placeholder,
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
      name: companyName.name,
      label: companyName.label,
      placeholder: companyName.placeholder,
      apiField: "CompanyName",
      type: "text",
      maxLength: COMPANY_NAME_MAX_LENGTH,
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    // 2026-05-29 — Dropped Designation/JobTitle field sitewide (mirrors the
    // SubscribeForm reference). Original visible entry preserved (commented)
    // below per the never-delete-old-code rule.
    // {
    //   name: designation.name,
    //   label: designation.label,
    //   placeholder: designation.placeholder,
    //   apiField: "JobTitle",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   style: defaultInputStyle,
    // },
    // 2026-11-05 — Designation re-added as an OPTIONAL field on every Request
    // Sample form (Ritesh Jha / Vishal request). Placed between
    // Company and Message; apiField "JobTitle" is the original backend key
    // (see the commented 2026-05-29 entry above). NOT required — no validator.
    {
      name: InputFields.designation.name,
      label: InputFields.designation.label,
      placeholder: InputFields.designation.placeholder,
      apiField: "JobTitle",
      type: "text",
      value: "",
      required: false,
      // 2026-11-05 — default width (same as the other fields), not full row.
      // OLD: style: { ...defaultInputStyle, containerClass: "col-span-full" },
      style: defaultInputStyle,
    },
    {
      name: message.name,
      label: message.label,
      placeholder: message.placeholder,
      // Note: apiField on this form is "SpecificRequest" (not the standard
      // "Message") — backend contract for /requestmrr. The field IS the
      // same logical message/comments textarea though, so the 2026-05-29
      // sitewide "message is optional" toggle still applies.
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
      name: captcha.name,
      label: captcha.label,
      placeholder: captcha.placeholder,
      apiField: "CaptchaInput",
      type: "captchaV2",
      captcha: "",
      // placeholder: "Enter captcha code",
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
    body[`ReportId`] = String(context?.id ?? 0);
    await fetchQuickFormAPI("requestmrr", body);
  };

  return (
    <div className={`${className}`}>
      <FormProviderV2
        fields={fields}
        additionalData={{
          formId: "mcr-report-request-sample-form",
          fw: true,
          queryType: "Request Sample - Manufacturing Report",
          hiddenField: true,
          resourceName: context?.reportName || "",
          resourceCategory: "Manufacturing Report",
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

export default RequestSample;
