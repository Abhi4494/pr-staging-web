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
      placeholder: "Full Name",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: {
        containerClass: "col-span-full lg:col-span-1",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-6",
        labelClass: "block text-black-1 text-base mb-1",
      },
    },
    {
      name: "email",
      label: "E-Mail",
      apiField: "Email",
      type: "email",
      placeholder: "Business email Id",
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: {
        containerClass: "col-span-full lg:col-span-1",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-6",
        labelClass: "block text-black-1 text-base mb-1",
      },
    },
    {
      name: "phone",
      label: "Contact Number",
      apiField: "PhoneNumber",
      type: "phone",
      placeholder: "Mobile Number",
      value: "",
      required: true,
      countryCodeRequired: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Phone Number is required" : null,
      style: {
        containerClass: "col-span-full",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-6",
        labelClass: "block text-black-1 text-base mb-1",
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
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-6",
        labelClass: "block text-black-1 text-base mb-1",
      },
    },
    {
      name: "message",
      label: "Message",
      apiField: "Message",
      type: "textarea",
      placeholder: "Mention Your Required Product and Region",
      value: "",
      required: true,
      style: {
        containerClass: "col-span-full",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-6",
        labelClass: "block text-black-1 text-base mb-1",
        rows: 4,
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    // Handle form submission
    // cout(body, "Submitting form with body:");
    //   body[`ReportId`] = String(report?.id ?? 0);
    // await fetchQuickFormAPI("contact", body);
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
