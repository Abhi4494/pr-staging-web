"use client";

import { OBJECT } from "@/types";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
import { usePriceTrendSubscribe } from "./SubscribeContainer";
import Link from "next/link";
import { containsString } from "@/utils/helpers";
import { InputFields } from "@/data/Inputs";

type Props = {
  className?: string;
  isUserLoggedIn: boolean;
};

const defaultInputStyle = {
  containerClass: "",
  inputClass:
    "w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1",
  labelClass: "block text-black-2 mb-1",
  showClearButton: false,
};

function SubscribeForm({ className, isUserLoggedIn }: Props) {
  const { id, productName, slug, seoData } = usePriceTrendSubscribe();

  const url = containsString(slug, "-price-trends")
    ? slug
    : slug + "-price-trends";

  const redirectUrl = isUserLoggedIn
    ? `price-trend-dashboard/${url}`
    : `/resource-center/${url}`;

  // Define the fields array dynamically for the Form component
  const fields = [
    {
      name: InputFields.firstName.name,
      label: InputFields.firstName.label,
      placeholder: InputFields.firstName.placeholder,
      apiField: "firstName",
      type: "text",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: defaultInputStyle,
    },
    {
      name: InputFields.lastName.name,
      label: InputFields.lastName.label,
      placeholder: InputFields.lastName.placeholder,
      apiField: "lastName",
      type: "text",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Last Name is required" : null,
      style: defaultInputStyle,
    },
    {
      name: InputFields.country.name,
      label: InputFields.country.label,
      placeholder: InputFields.country.placeholder,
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
      name: InputFields.phnNumber.name,
      label: InputFields.phnNumber.label,
      placeholder: InputFields.phnNumber.placeholder,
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
      name: InputFields.businessEmail.name,
      label: InputFields.businessEmail.label,
      placeholder: InputFields.businessEmail.placeholder,
      apiField: "Email",
      type: "email",
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: defaultInputStyle,
    },
    {
      name: InputFields.companyName.name,
      label: InputFields.companyName.label,
      placeholder: InputFields.companyName.placeholder,
      apiField: "CompanyName",
      type: "text",
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    {
      name: InputFields.designation.name,
      label: InputFields.designation.label,
      placeholder: InputFields.designation.placeholder,
      apiField: "JobTitle",
      type: "text",
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    {
      name: InputFields.message.name,
      label: InputFields.message.label,
      placeholder: InputFields.message.placeholder,
      apiField: "Message",
      type: "textarea",
      value: "",
      required: true,
      style: {
        ...defaultInputStyle,
        containerClass: "col-span-full",
      },
    },
    {
      name: InputFields.captcha.name,
      label: InputFields.captcha.label,
      placeholder: InputFields.captcha.placeholder,
      apiField: "CaptchaInput",
      type: "captchaV2",
      captcha: "",
      value: "",
      required: true,
      customValidator: (v: string) =>
        v.trim() === "" ? "Captcha is required" : null,
      parentClass: "captcha-priceindex-subscription",
      style: {
        ...defaultInputStyle,
        inputClass: `border-0`,
        containerClass: "tab-md:col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    body[`ProductId`] = String(id || "NA");
    await fetchQuickFormAPI("requestpt", body);
  };

  return (
    <section className={`${className}`}>
      <div className="stn-pad-x">
        <div className="mt-7 mb-4">
          <h2 className="stn-h2 mb-2">
            {seoData?.MetaTitle ? (
              <span className="capitalize">{seoData?.MetaTitle}</span>
            ) : (
              <>
                <span className="capitalize">{productName}</span> Prices, Latest
                Price, News, Chart
              </>
            )}
          </h2>
          <p className="text-black-2">
            {seoData?.MetaDescription ? (
              <>{seoData.MetaDescription}</>
            ) : (
              `Procurement Resource delivers up-to-date ${productName} price
            assessments through a SaaS platform that lets you track markets by
            region, grade, currency, and more. For customized dashboards or
            additional details, contact our team.`
            )}{" "}
            <Link href={redirectUrl} className="text-blue-1">
              {" "}
              Read More
            </Link>
          </p>
        </div>
        <div className="p-4 md:p-6 bg-white border border-gray-4 rounded-xl">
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
                "w-full bg-purple-3 text-white py-3 rounded hover:bg-purple-43 transition",
            }}
          >
            <FormV2 />
          </FormProviderV2>
        </div>
      </div>
    </section>
  );
}

export default SubscribeForm;
