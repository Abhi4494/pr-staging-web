import { fetchFormDataAPI } from "@/lib/forms/api";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { OBJECT } from "@/types";
import { objectToFormData } from "@/utils/helpers";

function ContactForm() {
  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      apiField: "Name",
      type: "text",
      placeholder: "Full Name",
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
    {
      name: "email",
      label: "E-Mail",
      apiField: "Email",
      type: "email",
      placeholder: "Enter Your Business email",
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
      name: "phone",
      label: "Phone Number",
      apiField: "PhoneNumber",
      type: "phone",
      placeholder: "Your phone number",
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
      name: "company",
      label: "Company Name",
      apiField: "CompanyName",
      type: "text",
      placeholder: "Your Company Name",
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
      name: "designation",
      label: "Designation",
      apiField: "designation",
      type: "text",
      placeholder: "Your Designation",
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
      name: "message",
      label: "Message",
      apiField: "Message",
      type: "textarea",
      placeholder: "Mention Your Required Product and Region",
      value: "",
      required: false,
      row:2,
      style: {
        containerClass: "col-span-full",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
        rows: 4,
      },
    },
    {
      name: "captchaInput",
      label: "Please enter the Captcha",
      apiField: "CaptchaInput",
      type: "captcha",
      captcha: "",
      placeholder: "Enter Captcha Code",
      value: "",
      required: true,
      customValidator: (v: string) =>
        v.trim() === "" ? "Captcha is required" : null,
      parentClass: "captcha-contact-us",
      style: {
        inputClass: `border-0`,
        containerClass:"col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    // Handle form submission
    // cout(body, "Submitting form with body:");
    //   body[`ReportId`] = String(report?.id ?? 0);
    const newBody = objectToFormData(body);
    await fetchFormDataAPI("contact", newBody);
    // return response;
  };

  return (
    <>
      <FormProviderV2
        fields={fields}
        buttonText="Send Message"
        apiEndpoint="/api/submit" // Update with your actual API endpoint
        onSubmit={handleFormSubmit}
        isCountryDataNeeded={true} // Indicate that this field is a phone input
        style={{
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
