import { fetchFormDataAPI } from "@/lib/forms/api";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { OBJECT } from "@/types";
import { objectToFormData } from "@/utils/helpers";

function ContactForm() {
  const fields = [
    {
      name: "fullName",
      label: "Name",
      apiField: "Name",
      type: "text",
      placeholder: "Name",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: {
        containerClass: "col-span-full",
        inputClass:
          "w-full px-4 py-2 rounded-[2px] bg-transparent border border-contact-form-border focus:outline-none focus:ring-2 focus:opacity-100",
        labelClass: "text-gray-5 mb-1",
      },
    },
    {
      name: "email",
      label: "E-Mail",
      apiField: "Email",
      type: "email",
      placeholder: "Business Email Id",
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: {
        containerClass: "col-span-full",
        inputClass:
          "w-full px-4 py-2 rounded-[2px] bg-transparent border border-contact-form-border focus:outline-none focus:ring-2 focus:opacity-100",
        labelClass: "text-gray-5 mb-1",
      },
    },
    {
      name: "phone",
      label: "Contact Number",
      apiField: "PhoneNumber",
      type: "phone",
      placeholder: "Mobile Number",
      //   value: "+00 0000000000",
      value: "1234567890",
      required: true,
      countryCodeRequired: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Phone Number is required" : null,
      style: {
        containerClass: "hidden col-span-full",
        inputClass:
          "w-full px-4 py-2 rounded-[2px] bg-transparent border border-contact-form-border focus:outline-none focus:ring-2 focus:opacity-100",
        labelClass: "text-gray-5 mb-1",
      },
    },
    {
      name: "company",
      label: "Company Name",
      apiField: "CompanyName",
      type: "text",
      placeholder: "Your Company Name",
      value: "N/A",
      required: false,
      style: {
        containerClass: "hidden col-span-1",
        inputClass:
          "w-full px-4 py-2 rounded-[2px] bg-transparent border border-contact-form-border focus:outline-none focus:ring-2 focus:opacity-100",
        labelClass: "text-gray-5 mb-1",
      },
    },
    {
      name: "message",
      label: "Message",
      apiField: "Message",
      type: "textarea",
      //   placeholder: "Mention Your Required Product and Region",
      placeholder: "Message",
      value: "",
      required: true,
      style: {
        containerClass: "col-span-full",
        inputClass:
          "w-full px-4 py-2 rounded-[2px] bg-transparent border border-contact-form-border focus:outline-none focus:ring-2 focus:opacity-100",
        labelClass: "text-gray-5 mb-1",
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
      parentClass: "captcha-hompage-contact-form",
      style: {
        inputClass: `border-0`,
        containerClass: "tab-md:col-span-full",
        labelClass: "text-gray-5 mb-1",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    // Handle form submission
    // await fetchQuickFormAPI("contact", body);
        const newBody = objectToFormData(body);
        await fetchFormDataAPI("contact", newBody);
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
          gridCols: 1, // Single column for mobile, can be changed dynamically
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
