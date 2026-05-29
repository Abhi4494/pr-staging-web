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
    fullName,
    // firstName, // 2026-05-29 (cf_name follow-up) — unused since the hidden
    // firstName + lastName Freshworks mirror entries were superseded by a
    // single hidden `cf_name` field. Both kept here as one-line comments
    // per the never-delete-old-code rule so a revert is just an uncomment
    // + field-entry uncomment.
    // lastName,
    country,
    phnNumber,
    businessEmail,
    companyName,
    // designation, // 2026-05-29 — unused since the JobTitle/Designation
    // field entry was commented out sitewide. Kept here as a one-line
    // comment per the never-delete-old-code rule so a revert is just an
    // uncomment + field-entry uncomment.
    message,
    captcha,
  } = InputFields;

  // 2026-05-29 (follow-up to the same-day Full Name merge ship): the
  // pre-existing `splitFullName` helper here is GONE — Freshworks now reads
  // a single hidden `cf_name` input (see below) instead of two hidden
  // firstName + lastName halves, so no per-half split is needed. The helper
  // is preserved as a canonical reference at dummy/snippets/splitFullName.ts
  // (gitignored, local-only) in case a future change needs it back.

  // Define the fields array dynamically for the Form component
  const fields = [
    // 2026-05-29 — Sitewide port of the SubscribeForm "merge first+last into
    // a single Full Name" change (originally landed 2026-05-28 on the
    // price-trend subscribe form, see ../../price-trend-products/subscribe/
    // SubscribeForm.tsx). The visible input is the Full Name; the two
    // `showField: false` mirrors just below feed Freshworks + the /pcrproduct
    // backend with discrete first_name / last_name halves, auto-derived
    // from Full Name keystrokes via the `derive` callback. Original
    // firstName + lastName entries preserved (commented out further down)
    // per the never-delete-old-code rule, in case we need to revert.
    {
      name: fullName.name,
      label: fullName.label,
      placeholder: fullName.placeholder,
      apiField: "Name",
      type: "text",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: defaultInputStyle,
    },
    // 2026-05-29 (follow-up) — Single hidden `cf_name` mirror of the visible
    // Full Name field above. Freshworks DOM-scrapes this field by `name`
    // attribute at submit time (the form is FW-integrated via
    // `additionalData.fw:true`); the value just mirrors the user's typed
    // Full Name verbatim — no firstName/lastName split anymore.
    //
    // `showField: false` does three things:
    //   1. FormV2 hides the wrapping container via `display: none`
    //   2. FormProviderV2.validate() skips it (no required / customValidator)
    //   3. fieldInputV2's inner <input> becomes type="hidden" (kills browser
    //      autofill + tab focus — defense in depth)
    //
    // `apiField` is intentionally omitted so this field is excluded from the
    // /pcrproduct API body (the FormProviderV2 apiBody reduce has a matching
    // `if (!field.apiField) return acc;` guard added 2026-05-29). The visible
    // Full Name field above carries the name to the backend under `Name`.
    //
    // The pre-2026-05-29 firstName + lastName hidden mirrors that used to
    // sit here (with `derive` callbacks calling splitFullName()) are
    // preserved as the commented block below per the never-delete-old-code
    // rule; the splitFullName helper itself lives at dummy/snippets/
    // splitFullName.ts.
    {
      name: "cf_name",
      label: "cf_name",
      placeholder: "",
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) => d[fullName.name] || "",
    },
    // {
    //   name: firstName.name,
    //   label: firstName.label,
    //   placeholder: firstName.placeholder,
    //   apiField: "firstName",
    //   type: "text",
    //   value: "",
    //   showField: false,
    //   derive: (d: Record<string, string>) =>
    //     splitFullName(d[fullName.name] || "").first,
    // },
    // {
    //   name: lastName.name,
    //   label: lastName.label,
    //   placeholder: lastName.placeholder,
    //   apiField: "lastName",
    //   type: "text",
    //   value: "",
    //   showField: false,
    //   derive: (d: Record<string, string>) =>
    //     splitFullName(d[fullName.name] || "").last,
    // },
    // Original visible firstName + lastName entries (pre-2026-05-29).
    // Preserved per the never-delete-old-code rule so a revert is a
    // copy-paste away.
    // {
    //   name: firstName.name,
    //   label: firstName.label,
    //   placeholder: firstName.placeholder,
    //   apiField: "firstName",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   customValidator: (value: string) =>
    //     value.trim() === "" ? "First Name is required" : null,
    //   style: defaultInputStyle,
    // },
    // {
    //   name: lastName.name,
    //   label: lastName.label,
    //   placeholder: lastName.placeholder,
    //   apiField: "lastName",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   customValidator: (value: string) =>
    //     value.trim() === "" ? "Last Name is required" : null,
    //   style: defaultInputStyle,
    // },
    // Country: submitted to the API + Freshworks but NEVER shown. Migrated
    // 2026-05-29 from a previously-VISIBLE col-span-1 entry to the cleaner
    // `showField: false` flag (cf. the Field type addition on 2026-05-28).
    // CountryInputV2 still mounts so its useEffect can mirror the form
    // context's `selectedCountryData` (driven by the phone input's flag
    // dropdown) into formData["Country"]. Old visible entry preserved
    // (commented) below.
    {
      name: country.name,
      label: country.label,
      placeholder: country.placeholder,
      apiField: "Country",
      type: "country",
      value: "",
      showField: false,
    },
    // {
    //   name: country.name,
    //   label: country.label,
    //   placeholder: country.placeholder,
    //   apiField: "Country",
    //   type: "country",
    //   value: "",
    //   required: true,
    //   style: {
    //     ...defaultInputStyle,
    //     showClearButton: false,
    //   },
    // },
    // 2026-05-29 — Sitewide visible-field-order standardization: sequence is
    // fullName → businessEmail → phnNumber → companyName → message →
    // captcha. On this form businessEmail moved up (was AFTER phnNumber
    // pre-2026-05-29) so it pairs with fullName in row 1; phnNumber pairs
    // with companyName in row 2.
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
      name: companyName.name,
      label: companyName.label,
      placeholder: companyName.placeholder,
      apiField: "CompanyName",
      type: "text",
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    // 2026-05-29 — Dropped Designation/JobTitle field sitewide (mirrors the
    // SubscribeForm reference). Original visible entry preserved (commented)
    // below per the never-delete-old-code rule.
    // {
    //   // name: "JobTitle",
    //   // label: "Job Title",
    //   name: designation.name,
    //   label: designation.label,
    //   placeholder: designation.placeholder,
    //   apiField: "JobTitle",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   style: defaultInputStyle,
    // },
    {
      name: message.name,
      label: message.label,
      placeholder: message.placeholder,
      // Note: apiField on this form is "SpecificRequest" (not the standard
      // "Message") — backend contract for /pcrproduct. The field IS the
      // same logical message/comments textarea though, so the 2026-05-29
      // sitewide "message is optional" toggle still applies.
      apiField: "SpecificRequest",
      type: "textarea",
      value: "",
      // 2026-05-29 — Message/comments textarea is optional sitewide
      // (was: required: true).
      required: false,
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
              queryType: "Request Sample - Product",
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
