"use client";

import { OBJECT } from "@/types";
// import { count } from "console";
import Form from "../../common/forms/Form";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { cout } from "@/utils/helpers";
import { ActiveTabContext } from "./ReportOverview";
import React from "react";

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
  showClearButton: true,
};

function ReportSample({ className }: Props) {

  const {report} = React.useContext(ActiveTabContext)

  // Define the fields array dynamically for the Form component
  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      apiField: "Name",
      type: "text",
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
      type: "tel",
      value: " ",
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
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    {
      name: "country",
      label: "Country",
      apiField: "Country",
      type: "text",
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    {
      // name: "customization",
      // label: "Additional Customization (Report Region)",
      name: "JobTitle",
      label: "Job Title",
      apiField: "JobTitle",
      type: "text",
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    {
      name: "request",
      label: "Any Specific Request",
      apiField: "SpecificRequest",
      type: "textarea",
      value: "",
      required: true,
      style: {
        ...defaultInputStyle,
        containerClass: "col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    // Handle form submission
    cout(body, "Submitting form with body:");
    body[`ReportId`] = String(report?.id ?? 0);
    const response = await fetchQuickFormAPI("pcrreport", body);
    console.log(response, "error response");
    // return response;
  };

  return (
    <div className={`${className}`}>
      <Form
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
      />
    </div>
  );
}

export default ReportSample;
