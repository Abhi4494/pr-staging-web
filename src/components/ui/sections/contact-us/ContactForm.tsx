import { fetchFormDataAPI } from "@/lib/forms/api";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { OBJECT } from "@/types";
import { objectToFormData } from "@/utils/helpers";
import { InputFields } from "@/data/Inputs";

function ContactForm() {
  const fields = [
    {
      name: InputFields.firstName.name,
      label: InputFields.firstName.label,
      apiField: "firstName",
      type: "text",
      placeholder: InputFields.firstName.placeholder,
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "First Name is required" : null,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
      },
    },
    {
      name: InputFields.lastName.name,
      label: InputFields.lastName.label,
      apiField: "lastName",
      type: "text",
      placeholder: InputFields.lastName.placeholder,
      value: "",
      required: true,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
      },
    },
    {
      name: InputFields.country.name,
      label: InputFields.country.label,
      apiField: "Country",
      type: "country",
      placeholder: InputFields.country.placeholder,
      value: "",
      required: true,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2",
        labelClass: "block text-black-1 text-lg mb-1",
        showClearButton: false,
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
      name: InputFields.businessEmail.name,
      label: InputFields.businessEmail.label,
      apiField: "Email",
      type: "email",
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
      name: InputFields.companyName.name,
      label: InputFields.companyName.label,
      apiField: "CompanyName",
      type: "text",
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
    {
      name: InputFields.designation.name,
      label: InputFields.designation.label,
      apiField: "designation",
      type: "text",
      placeholder: InputFields.designation.placeholder,
      value: "",
      required: true,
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
      required: true,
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
