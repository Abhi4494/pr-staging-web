"use client";

import { OBJECT } from "@/types";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import React, { useContext } from "react";
import FormV2 from "../../common/forms/v2/FormV2";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import { ReportDetails } from "./MCRReportsContainerPage";
import { InputFields } from "@/data/Inputs";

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
    firstName,
    lastName,
    country,
    phnNumber,
    businessEmail,
    companyName,
    designation,
    message,
    captcha,
  } = InputFields;

  const fields = [
    {
      name: firstName.name,
      label: firstName.label,
      placeholder: firstName.placeholder,
      apiField: "firstName",
      type: "text",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "First Name is required" : null,
      style: defaultInputStyle,
    },
    {
      name: lastName.name,
      label: lastName.label,
      placeholder: lastName.placeholder,
      apiField: "lastName",
      type: "text",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Last Name is required" : null,
      style: defaultInputStyle,
    },
    {
      name: country.name,
      label: country.label,
      placeholder: country.placeholder,
      apiField: "Country",
      type: "country",
      value: "",
      required: true,
      style: {
        ...defaultInputStyle,
        showClearButton: false,
      },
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
      name: businessEmail.name,
      label: businessEmail.label,
      placeholder: businessEmail.placeholder,
      apiField: "Email",
      type: "email",
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: defaultInputStyle,
    },
    {
      name: companyName.name,
      label: companyName.label,
      placeholder: companyName.placeholder,
      apiField: "CompanyName",
      type: "text",
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    {
      name: designation.name,
      label: designation.label,
      placeholder: designation.placeholder,
      apiField: "JobTitle",
      type: "text",
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    {
      name: message.name,
      label: message.label,
      placeholder: message.placeholder,
      apiField: "SpecificRequest",
      type: "textarea",
      value: "",
      required: true,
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
