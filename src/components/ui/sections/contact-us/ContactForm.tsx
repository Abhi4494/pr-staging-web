import { fetchFormDataAPI } from "@/lib/forms/api";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { OBJECT, Option } from "@/types";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
  objectToFormData,
  splitFullName,
} from "@/utils/helpers";
import { InputFields } from "@/data/Inputs";

/**
 * Inquiry-type options for the "How can we help?" dropdown on /contact-us.
 * Labels and values are intentionally identical so the backend receives the human-readable string.
 * `id` is what SingleSelectIdInput stores in form state — mapping back to the label happens
 * automatically because the input matches on `id`.
 */
const inquiryTypeOptions: Option[] = [
  { id: 1, label: "Connect With Us", value: "Connect With Us" },
  { id: 2, label: "Schedule a Demo", value: "Schedule a Demo" },
  { id: 3, label: "Media Contact", value: "Media Contact" },
];

function ContactForm() {
  // 2026-06-19 — Aligned the /contact-us page form with the lean request-sample
  // field set: one visible Full Name (+ hidden first_name/last_name mirrors
  // derived via splitFullName), hidden Country (synced from the phone flag
  // dropdown), Message optional. Per requirement, this page is the ONE
  // exception that KEEPS the Designation field (now optional) plus its
  // Inquiry-Type dropdown and Upload-Document field. The visible Full Name
  // posts as "Name" (like request-sample); the hidden first_name/last_name
  // mirrors are Freshworks-DOM (fw cms) only and excluded from the API body
  // (Country is hidden too but still posts). Reference:
  // src/components/ui/sections/preseability-report/request-sample/RequestSample.tsx
  const fields = [
    // --- Inquiry type ---------------------------------------------------------
    // First field in the form, spans the full width. Defaults to "Connect With Us" (id 1).
    // `hideSelectOption: true` removes the reset row; `neutralTheme: true` matches the
    // country / phone dropdown palette; `showClearButton: false` drops the X icon so the
    // field looks like a plain select (not a clearable input).
    {
      name: "inquiry_type",
      label: "", // label suppressed — header block above the form provides context
      apiField: "inquiryType",
      type: "single-select-id",
      dropdown: inquiryTypeOptions,
      hideSelectOption: true,
      neutralTheme: true,
      value: "1", // default id — "Connect With Us"
      required: true,
      style: {
        containerClass: "col-span-full", // take the entire form width
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "hidden", // hides the empty label element entirely
        showClearButton: false, // no X clear icon
      },
    },
    {
      name: InputFields.fullName.name,
      label: InputFields.fullName.label,
      // Full Name IS the API name field (posts as "Name", like request-sample).
      apiField: "Name",
      type: "name",
      maxLength: NAME_MAX_LENGTH,
      placeholder: InputFields.fullName.placeholder,
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
      },
    },
    // Hidden mirrors of the visible Full Name. showField:false hides the
    // container + skips validation; `derive` keeps them in lockstep as the
    // user types so they reach the API body + Freshworks DOM at submit time.
    {
      name: InputFields.firstName.name,
      label: InputFields.firstName.label,
      // fw cms (Freshworks DOM) only — no apiField, so it is excluded from the API body.
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").first,
    },
    {
      name: InputFields.lastName.name,
      label: InputFields.lastName.label,
      // fw cms (Freshworks DOM) only — no apiField, so it is excluded from the API body.
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").last,
    },
    // Country: submitted but never shown (showField:false). CountryInputV2
    // still mounts to mirror the phone flag dropdown selection into
    // formData["Country"].
    {
      name: InputFields.country.name,
      label: InputFields.country.label,
      apiField: "Country",
      type: "country",
      placeholder: InputFields.country.placeholder,
      value: "",
      showField: false,
    },
    {
      name: InputFields.businessEmail.name,
      label: InputFields.businessEmail.label,
      apiField: "Email",
      type: "email",
      maxLength: EMAIL_MAX_LENGTH,
      placeholder: InputFields.businessEmail.placeholder,
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
      },
    },
    {
      name: InputFields.phnNumber.name,
      label: InputFields.phnNumber.label,
      apiField: "PhoneNumber",
      type: "phone",
      placeholder: InputFields.phnNumber.placeholder,
      value: "",
      required: true,
      countryCodeRequired: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Phone Number is required" : null,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
      },
    },
    {
      name: InputFields.companyName.name,
      label: InputFields.companyName.label,
      apiField: "CompanyName",
      type: "text",
      maxLength: COMPANY_NAME_MAX_LENGTH,
      placeholder: InputFields.companyName.placeholder,
      value: "",
      required: true,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
      },
    },
    // 2026-06-19 — Designation KEPT on /contact-us (the one exception), now
    // optional (was: required: true).
    {
      name: InputFields.designation.name,
      label: InputFields.designation.label,
      apiField: "designation",
      type: "text",
      placeholder: InputFields.designation.placeholder,
      value: "",
      required: false,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
      },
    },
    {
      name: "document",
      label: "Upload Document",
      apiField: "upload_document",
      type: "upload",
      placeholder: "Upload Your Document",
      value: "",
      required: false,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
        showClearButton: false,
      },
    },
    {
      name: InputFields.message.name,
      label: InputFields.message.label,
      apiField: "Message",
      type: "textarea",
      placeholder: InputFields.message.placeholder,
      value: "",
      // 2026-06-19 — Message optional sitewide (was: required: true).
      required: false,
      row: 2,
      style: {
        containerClass: "col-span-full",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
        rows: 4,
      },
    },
    {
      name: InputFields.captcha.name,
      label: InputFields.captcha.label,
      apiField: "CaptchaInput",
      type: "captchaV2",
      captcha: "",
      placeholder: InputFields.captcha.placeholder,
      value: "",
      required: true,
      customValidator: (v: string) =>
        v.trim() === "" ? "Captcha is required" : null,
      parentClass: "captcha-contact-us",
      style: {
        inputClass: `border-0`,
        containerClass: "col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    const newBody = objectToFormData(body);
    await fetchFormDataAPI("contact", newBody);
  };

  return (
    <>
      <FormProviderV2
        fields={fields}
        additionalData={{
          formId: "contact-us-page-form",
          fw: true,
          queryType: "Contact Us",
        }}
        buttonText="Send Message"
        apiEndpoint="/api/submit" // Update with your actual API endpoint
        onSubmit={handleFormSubmit}
        isCountryDataNeeded={true} // Indicate that this field is a phone input
        style={{
          defaultGridClass: "grid grid-cols-1 @lg:grid-cols-2 gap-4",
          gridCols: 2, // Single column for mobile, can be changed dynamically
          gap: 4, // Gap between fields
          SubmitbuttonClass:
            "w-full bg-purple-1 hover:bg-purple-2 text-white py-2 px-4 rounded-md font-normal text-lg transition-all",
        }}
      >
        <FormV2 />
      </FormProviderV2>
    </>
  );
}

export default ContactForm;
