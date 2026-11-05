import { fetchQuickFormAPI } from "@/lib/forms/api";
import { OBJECT } from "@/types";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import { InputFields } from "@/data/Inputs";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "@/utils/helpers";

function PriceTrenForm() {
  const { id, productName } = usePriceTrendProduct();

  // Split a "Full Name" string into a first / last pair for the hidden
  // first_name + last_name fields below.
  //   - 0 words  → { first: "", last: "" }
  //   - 1 word   → { first: <word>, last: "" }       (e.g. "Madonna")
  //   - 2 words  → { first: <w0>, last: <w1> }       (e.g. "John Doe")
  //   - 3+ words → last word goes to `last`, all preceding words join into
  //                `first` (per user requirement: "Deep prakash pandey" →
  //                first: "Deep prakash", last: "pandey")
  // Whitespace is normalised (multiple/leading/trailing spaces collapsed).
  // Mirrored from price-trend-products/subscribe/SubscribeForm.tsx (the
  // 2026-05-28 reference for the Full Name merge across all forms).
  const splitFullName = (full: string): { first: string; last: string } => {
    const parts = (full || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return { first: "", last: "" };
    if (parts.length === 1) return { first: parts[0], last: "" };
    const last = parts[parts.length - 1];
    const first = parts.slice(0, -1).join(" ");
    return { first, last };
  };

  const fields = [
    // 2026-05-29 — Sitewide port of the SubscribeForm "merge first+last into
    // a single Full Name" change (originally landed 2026-05-28 on the
    // price-trend subscribe form, see ./subscribe/SubscribeForm.tsx). The
    // visible input is the Full Name; the two `showField: false` mirrors
    // just below feed Freshworks + the /requestpt backend with discrete
    // first_name / last_name halves, auto-derived from Full Name keystrokes
    // via the `derive` callback. Original firstName + lastName entries are
    // preserved (commented out further down) per the never-delete-old-code
    // rule, in case we need to revert.
    {
      name: InputFields.fullName.name,
      label: InputFields.fullName.label,
      apiField: "Name",
      type: "name",
      maxLength: NAME_MAX_LENGTH,
      placeholder: InputFields.fullName.placeholder,
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      // style: {
      //   containerClass: "col-span-1",
      //   labelClass: "block mb-1 text-black-1 text-base font-light",
      //   inputClass:
      //     "w-full text-black-1 font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      // },
      style: {
        containerClass: "col-span-1",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3",
        labelClass: "block text-black-1 text-base mb-1",
      },
    },
    // Hidden Freshworks-only mirrors of the visible Full Name field above.
    // `showField: false` does three things:
    //   1. FormV2 hides the wrapping container via `display: none`
    //   2. FormProviderV2.validate() skips them (no required / customValidator)
    //   3. fieldInputV2's inner <input> becomes type="hidden" (kills browser
    //      autofill + tab focus — defense in depth)
    // The `derive` callback runs on every keystroke in `full_name` and writes
    // back the computed split, so by submit time formData already has both
    // halves filled in for the Freshworks DOM scrape.
    {
      name: InputFields.firstName.name,
      label: InputFields.firstName.label,
      type: "text",
      placeholder: InputFields.firstName.placeholder,
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").first,
    },
    {
      name: InputFields.lastName.name,
      label: InputFields.lastName.label,
      type: "text",
      placeholder: InputFields.lastName.placeholder,
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").last,
    },
    // Original visible firstName + previously-hidden lastName entries
    // (pre-2026-05-29). Preserved per the never-delete-old-code rule so a
    // revert is a copy-paste away.
    // {
    //   name: InputFields.firstName.name,
    //   label: InputFields.firstName.label,
    //   apiField: "firstName",
    //   type: "text",
    //   placeholder: InputFields.firstName.placeholder,
    //   value: "",
    //   required: true,
    //   customValidator: (value: string) =>
    //     value.trim() === "" ? "Name is required" : null,
    //   style: {
    //     containerClass: "col-span-1",
    //     labelClass: "block mb-1 text-white text-base font-light",
    //     inputClass:
    //       "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
    //   },
    // },
    // {
    //   name: InputFields.lastName.name,
    //   label: InputFields.lastName.label,
    //   apiField: "lastName",
    //   type: "text",
    //   placeholder: InputFields.lastName.placeholder,
    //   value: "",
    //   required: false,
    //   style: {
    //     containerClass: "hidden col-span-1",
    //     labelClass: "block mb-1 text-white text-base font-light",
    //     inputClass:
    //       "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
    //   },
    // },
    // Country: submitted to the API + Freshworks but NEVER shown. Migrated
    // 2026-05-29 from the old `containerClass: "hidden"` + `required: false`
    // ad-hoc combo to the cleaner `showField: false` flag (cf. the Field
    // type addition on 2026-05-28). CountryInputV2 still mounts so its
    // useEffect can mirror the form context's `selectedCountryData` (driven
    // by the phone input's flag dropdown) into formData["Country"]. Old
    // entry preserved (commented) below.
    {
      name: InputFields.country.name,
      label: InputFields.country.label,
      apiField: "Country",
      type: "country",
      placeholder: InputFields.country.placeholder,
      value: "",
      showField: false,
    },
    // {
    //   name: InputFields.country.name,
    //   label: InputFields.country.label,
    //   apiField: "Country",
    //   type: "country",
    //   placeholder: InputFields.country.placeholder,
    //   value: "",
    //   required: false,
    //   style: {
    //     containerClass: "hidden col-span-1",
    //     labelClass: "block mb-1 text-white text-base font-light",
    //     inputClass:
    //       "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
    //     showClearButton: false,
    //   },
    // },
    // 2026-05-29 — Sitewide visible-field-order standardization: sequence is
    // fullName → businessEmail → phnNumber → [companyName if visible] →
    // message → captcha. On this form businessEmail moved up (was AFTER
    // phnNumber pre-2026-05-29) and resized col-span-full → col-span-1 so it
    // pairs with fullName in row 1. phnNumber moved down + resized col-span-1
    // → col-span-full because companyName stays hidden here (no row-2 pair).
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
      // style: {
      //   // Was: "col-span-full" (pre-2026-05-29) — now col-span-1 to pair
      //   // with fullName in row 1 of the new visible-field sequence.
      //   containerClass: "col-span-1",
      //   labelClass: "block mb-1 text-black-1 text-base font-light",
      //   inputClass:
      //     "w-full text-black-1 font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      // },
      style: {
        containerClass: "col-span-1",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3",
        labelClass: "block text-black-1 text-base mb-1",
      },
    },
    {
      name: InputFields.phnNumber.name,
      label: InputFields.phnNumber.label,
      // apiField: "PhoneNumber",
      apiField: "MobileNumber",
      type: "phone",
      placeholder: InputFields.phnNumber.placeholder,
      value: "",
      required: true,
      countryCodeRequired: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Contact Number is required" : null,
      // style: {
      //   // Was: "col-span-1" (pre-2026-05-29) — now col-span-full because
      //   // companyName stays hidden on this form, so phnNumber has no pair
      //   // partner in row 2 of the new visible sequence.
      //   containerClass: "col-span-full",
      //   labelClass: "block mb-1 text-black-1 text-base font-light",
      //   inputClass:
      //     "w-full text-black-1 font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      // },
      style: {
        containerClass: "col-span-full lg:col-span-1",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3",
        labelClass: "block text-black-1 text-base mb-1",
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
      required: false,
      // style: {
      //   containerClass: "hidden col-span-1",
      //   labelClass: "block mb-1 text-black-1 text-base font-light",
      //   inputClass:
      //     "w-full text-black-1 font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      // },
      style: {
        containerClass: "col-span-1",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3",
        labelClass: "block text-black-1 text-base mb-1",
      },
    },
    // 2026-05-29 — Dropped Designation/JobTitle field sitewide (mirrors the
    // SubscribeForm reference). Original hidden entry preserved (commented)
    // below per the never-delete-old-code rule.
    // {
    //   name: InputFields.designation.name,
    //   label: InputFields.designation.label,
    //   apiField: "JobTitle",
    //   type: "text",
    //   placeholder: InputFields.designation.placeholder,
    //   value: "",
    //   required: false,
    //   style: {
    //     containerClass: "hidden col-span-1",
    //     labelClass: "block mb-1 text-white text-base font-light",
    //     inputClass:
    //       "w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
    //   },
    // },
    // 2026-11-05 — Designation re-added as an OPTIONAL field (this is the
    // "Schedule A Demo" form on /resource-center/<slug>, posting to /requestpt,
    // so the key is "JobTitle" like the other request-sample forms). Same
    // styling as Company above.
    {
      name: InputFields.designation.name,
      label: InputFields.designation.label,
      apiField: "JobTitle",
      type: "text",
      placeholder: InputFields.designation.placeholder,
      value: "",
      required: false,
      style: {
        containerClass: "col-span-1",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3",
        labelClass: "block text-black-1 text-base mb-1",
      },
    },
    {
      name: InputFields.message.name,
      label: InputFields.message.label,
      apiField: "Message",
      type: "textarea",
      placeholder: InputFields.message.placeholder,
      value: "",
      // 2026-05-29 — Message is optional sitewide (was: required: true).
      // The customValidator on this entry is intentionally commented out
      // for the same reason — kept inline per the never-delete-old-code
      // rule so a future re-enable is a single uncomment.
      required: false,
      row: 2,
      // customValidator: (value: string) =>
      //   value.trim() === "" ? "Message is required" : null,
      // style: {
      //   containerClass: "col-span-full",
      //   labelClass: "block mb-1 text-black-1 text-base font-light",
      //   inputClass:
      //     "w-full text-black-1 font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      //   rows: 4,
      // },
      style: {
        containerClass: "col-span-full",
        inputClass:
          "w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3",
        labelClass: "block text-black-1 text-base mb-1",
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
      // parentClass: `captcha-price-trend-form`,
      // style: {
      //   containerClass: "col-span-full",
      //   labelClass: "block mb-1 text-black-1 text-base font-light",
      //   inputClass:
      //     "w-full text-black-1 font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40",
      // },
      parentClass: `captcha-default`,
      style: {
        inputClass: `border-0`,
        containerClass: `col-span-full`,
        labelClass: "block text-black-1 text-base mb-1",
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
