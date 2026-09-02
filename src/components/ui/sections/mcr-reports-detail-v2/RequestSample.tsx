"use client";

import { OBJECT } from "@/types";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import React, { useContext } from "react";
import FormV2 from "../../common/forms/v2/FormV2";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import { ReportDetails } from "./MCRReportsContainerPage";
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

  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      apiField: "Name",
      type: "name",
      maxLength: NAME_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: defaultInputStyle,
    },
    {
      name: "email",
      label: "Business E-mail",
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
      name: "mobile",
      label: "Mobile Number",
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
      name: "company",
      label: "Company Name",
      apiField: "CompanyName",
      type: "text",
      maxLength: COMPANY_NAME_MAX_LENGTH,
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    // Country: submitted to the API but NEVER shown. Migrated 2026-05-29
    // from a previously-VISIBLE col-span-1 entry to the cleaner
    // `showField: false` flag (cf. the Field type addition on 2026-05-28).
    // CountryInputV2 still mounts so its useEffect can mirror the form
    // context's `selectedCountryData` (driven by the phone input's flag
    // dropdown) into formData["Country"]. Note: this form does not have
    // Freshworks integration (`fw: true` is absent on additionalData), so
    // no hidden first_name / last_name `derive` mirrors are needed here —
    // the /requestmrr backend already accepts the merged `Name` field
    // directly. Old visible entry preserved (commented) below.
    {
      name: "country",
      label: "Country",
      apiField: "Country",
      type: "country",
      value: "",
      showField: false,
    },
    // {
    //   name: "country",
    //   label: "Country",
    //   apiField: "Country",
    //   type: "country",
    //   value: "",
    //   required: true,
    //   style: {
    //     ...defaultInputStyle,
    //     showClearButton: false,
    //   },
    // },
    // 2026-05-29 — Dropped Designation/JobTitle field sitewide (mirrors the
    // SubscribeForm reference). Original visible entry preserved (commented)
    // below per the never-delete-old-code rule.
    // {
    //   name: "JobTitle",
    //   label: "Job Title",
    //   apiField: "JobTitle",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   style: defaultInputStyle,
    // },
    {
      name: "request",
      label: "Any Specific Request",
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
      name: "captchaInput",
      label: "Please enter the captcha",
      apiField: "CaptchaInput",
      type: "captchaV2",
      captcha: "",
      // placeholder: "Enter Captcha Code",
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
