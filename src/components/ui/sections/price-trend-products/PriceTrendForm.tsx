import { fetchQuickFormAPI } from "@/lib/forms/api";
import { OBJECT } from "@/types";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import { InputFields } from "@/data/Inputs";

function PriceTrenForm() {
  const { id, productName } = usePriceTrendProduct();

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
        value.trim() === "" ? "Name is required" : null,
      style: {
        containerClass: "col-span-1",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      },
    },
    {
      name: InputFields.lastName.name,
      label: InputFields.lastName.label,
      apiField: "lastName",
      type: "text",
      placeholder: InputFields.lastName.placeholder,
      value: "",
      required: false,
      style: {
        containerClass: "hidden col-span-1",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      },
    },
    {
      name: InputFields.country.name,
      label: InputFields.country.label,
      apiField: "Country",
      type: "country",
      placeholder: InputFields.country.placeholder,
      value: "",
      required: false,
      style: {
        containerClass: "hidden col-span-1",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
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
        value.trim() === "" ? "Contact Number is required" : null,
      style: {
        containerClass: "col-span-1",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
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
        containerClass: "col-span-full",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      },
    },
    {
      name: InputFields.companyName.name,
      label: InputFields.companyName.label,
      apiField: "CompanyName",
      type: "text",
      placeholder: InputFields.companyName.placeholder,
      value: "",
      required: false,
      style: {
        containerClass: "hidden col-span-1",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      },
    },
    {
      name: InputFields.designation.name,
      label: InputFields.designation.label,
      apiField: "JobTitle",
      type: "text",
      placeholder: InputFields.designation.placeholder,
      value: "",
      required: false,
      style: {
        containerClass: "hidden col-span-1",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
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
      customValidator: (value: string) =>
        value.trim() === "" ? "Message is required" : null,
      style: {
        containerClass: "col-span-full",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
        rows: 4,
      },
    },
    {
      name: InputFields.captcha.name,
      label: InputFields.captcha.label,
      apiField: "CaptchaInput",
      type: "captchaV2",
      placeholder: InputFields.captcha.placeholder,
      captcha: "",
      value: "",
      required: true,
      customValidator: (v: string) =>
        v.trim() === "" ? "Captcha is required" : null,
      parentClass: `captcha-price-trend-form`,
      style: {
        containerClass: "col-span-full",
        labelClass: "block mb-1 text-white text-base font-light",
        inputClass:
          "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    // Handle form submission
    // cout(body, "Submitting form with body:");
    body[`ProductId`] = String(id ?? 0);
    await fetchQuickFormAPI("requestpt", body);
    // return response;
  };

  return (
    <>
      <FormProviderV2
        fields={fields}
        additionalData={{
          formId: "price-trend-product-form",
          fw: true,
          queryType: "Price Trend Product",
          hiddenField: true,
          resourceName: productName || "",
          resourceCategory: "Price Trend Product",
        }}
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

export default PriceTrenForm;

{
  /* <form className="space-y-4">
  <div className="flex flex-col md:flex-row gap-4">
    <div className="w-full md:w-1/2">
      <label className="block mb-1 text-white text-base font-light">
        Name
      </label>
      <input
        type="text"
        placeholder="Full Name"
        className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
      />
    </div>
    <div className="w-full md:w-1/2">
      <label className="block mb-1 text-white text-base font-light">
        Contact Number
      </label>
      <input
        type="tel"
        placeholder="Mobile"
        className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
      />
    </div>
  </div>

  <div>
    <label className="block mb-1 text-white text-base font-light">
      E-Mail
    </label>
    <input
      type="email"
      placeholder="Business Email Id"
      className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
    />
  </div>

  <div>
    <label className="block mb-1 text-white text-base font-light">
      Message
    </label>
    <textarea
      placeholder="Mention Your Required Product And Region"
      className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
    ></textarea>
  </div>

  <button
    type="submit"
    className="w-full bg-purple-1 text-white py-3 rounded-md hover:bg-purple-2 transition-all text-center text-base font-normal"
  >
    Send Message
  </button>
</form> */
}
