"use client";

import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { OBJECT } from "@/types";
import PCRPricingCard from "../PCRPricingCard";
import { useLayoutProps } from "@/providers/LayoutPropsProvider";
import { PCRPricingPlan } from "@/interfaces";
import { InputFields } from "@/data/Inputs";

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
  showClearButton: false,
};

function PCRProductRequestSample({ className }: Props) {
  const { productDetails } =
    useLayoutProps<Record<string, Record<string, unknown>>>();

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

  // Define the fields array dynamically for the Form component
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
      // name: "JobTitle",
      // label: "Job Title",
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
      type: "captcha",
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
    // Handle form submission
    // cout(body, "Submitting form with body:");
    body[`ProductId`] = String(productDetails?.id ?? 0);
    await fetchQuickFormAPI("pcrproduct", body);
    // return response;
  };

  return (
    <section className={`${className} relative form-section scroll-m-[140px]`}>
      <div className="form-container relative grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col">
          <FormProviderV2
            fields={fields}
            additionalData={{
              formId: "pcr-product-request-sample-form",
              fw: true,
              queryType: "PCR Product Request Sample",
              hiddenField: true,
              resourceName: (productDetails.name as string) || "",
              resourceCategory: "Product",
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
        <div className="max-lg:hidden col-span-12 lg:col-span-4 xl:col-span-3 tab-lg:px-[36px] tab-sm:px-4">
          <PCRPricingCard
            productId={productDetails.id as string}
            pricingDetails={productDetails.pricingDetails as PCRPricingPlan[]}
            displayPayementMethods={false}
          />
        </div>
      </div>
    </section>
  );
}

export default PCRProductRequestSample;
