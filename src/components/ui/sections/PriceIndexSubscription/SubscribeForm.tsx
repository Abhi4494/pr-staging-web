"use client";

import { OBJECT, Option } from "@/types";
import { fetchPostPriceTrendsProductDetail } from "@/lib/price-trends/api";
import { useFormContextV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
import React from "react";
import { InputFields } from "@/data/Inputs";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "@/utils/helpers";
// import { removeKey } from "@/utils/helpers";

type Props = {
  className?: string;
};

const defaultInputStyle = {
  containerClass: "",
  inputClass:
    "w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1",
  labelClass: "block text-black-2 mb-1",
  showClearButton: false,
};

// 2026-12-16: /priceindex/subscription?purl=<product url> (sent by the v6 resource-center "Subscribe Now" button) preselects the product.
// Client-side on purpose: reading searchParams on the server page would make the whole route dynamic (kills ISR). Accepts the full
// slug ("soda-ash-price-trends") or the bare one ("soda-ash"). Unknown/invalid purl -> the dropdown stays empty, nothing breaks.
function PurlPreselect({ onResolved }: { onResolved: (o: Option) => void }) {
  const { setFormData } = useFormContextV2();
  React.useEffect(() => {
    let purl = new URLSearchParams(window.location.search).get("purl")?.trim().toLowerCase() || "";
    if (!purl || !/^[a-z0-9-]+$/.test(purl)) return;
    if (!purl.endsWith("-price-trends")) purl = `${purl}-price-trends`;
    let alive = true;
    fetchPostPriceTrendsProductDetail({ url: purl })
      .then((res) => {
        const d = res?.statusCode === 200 ? res.data : null;
        const id = Number(d?.ProductID);
        if (!alive || !id || !d?.Name) return;
        onResolved({ id, label: d.Name, value: d.Name });
        setFormData((prev) => ({ ...prev, ProductId: String(id) }));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);
  return null;
}

function SubscribeForm({ className }: Props) {
  const [preselected, setPreselected] = React.useState<Option | null>(null);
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

  // Define the fields array dynamically for the Form component
  const fields = [
    // 2026-05-29 — Sitewide port of the SubscribeForm "merge first+last into
    // a single Full Name" change (originally landed 2026-05-28 on the
    // price-trend subscribe form, see ../price-trend-products/subscribe/
    // SubscribeForm.tsx). The visible input is the Full Name; the two
    // `showField: false` mirrors just below feed Freshworks + the /requestpt
    // backend with discrete first_name / last_name halves, auto-derived
    // from Full Name keystrokes via the `derive` callback. Original
    // firstName + lastName entries preserved (commented out further down)
    // per the never-delete-old-code rule, in case we need to revert.
    {
      name: InputFields.fullName.name,
      label: InputFields.fullName.label,
      placeholder: InputFields.fullName.placeholder,
      apiField: "Name",
      type: "name",
      maxLength: NAME_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: defaultInputStyle,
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
      placeholder: InputFields.firstName.placeholder,
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").first,
    },
    {
      name: InputFields.lastName.name,
      label: InputFields.lastName.label,
      placeholder: InputFields.lastName.placeholder,
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").last,
    },
    // Original visible firstName + lastName entries (pre-2026-05-29).
    // Preserved per the never-delete-old-code rule so a revert is a
    // copy-paste away.
    // {
    //   name: InputFields.firstName.name,
    //   label: InputFields.firstName.label,
    //   placeholder: InputFields.firstName.placeholder,
    //   apiField: "firstName",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   customValidator: (value: string) =>
    //     value.trim() === "" ? "Full Name is required" : null,
    //   style: defaultInputStyle,
    // },
    // {
    //   name: InputFields.lastName.name,
    //   label: InputFields.lastName.label,
    //   placeholder: InputFields.lastName.placeholder,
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
      name: InputFields.country.name,
      label: InputFields.country.label,
      placeholder: InputFields.country.placeholder,
      apiField: "Country",
      type: "country",
      value: "",
      showField: false,
    },
    // {
    //   name: InputFields.country.name,
    //   label: InputFields.country.label,
    //   placeholder: InputFields.country.placeholder,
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
      name: InputFields.businessEmail.name,
      label: InputFields.businessEmail.label,
      placeholder: InputFields.businessEmail.placeholder,
      apiField: "Email",
      type: "email",
      maxLength: EMAIL_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: defaultInputStyle,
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
      name: InputFields.companyName.name,
      label: InputFields.companyName.label,
      placeholder: InputFields.companyName.placeholder,
      apiField: "CompanyName",
      type: "text",
      maxLength: COMPANY_NAME_MAX_LENGTH,
      value: "",
      required: true,
      style: defaultInputStyle,
    },
    // 2026-05-29 — Dropped Designation/JobTitle field sitewide (mirrors the
    // SubscribeForm reference). Original visible entry preserved (commented)
    // below per the never-delete-old-code rule.
    // {
    //   name: InputFields.designation.name,
    //   label: InputFields.designation.label,
    //   placeholder: InputFields.designation.placeholder,
    //   apiField: "JobTitle",
    //   type: "text",
    //   value: "",
    //   required: true,
    //   style: defaultInputStyle,
    // },
    {
      name: "ProductId",
      label: "Select the Product",
      apiField: "ProductId",
      type: "price-trend-products",
      value: "",
      dropdown: preselected ? [preselected] : undefined, // PurlPreselect: shows the preselected product's name
      required: true,
      customValidator: (value: string) =>
        value.trim() === ""
          ? "Select valid product from the dropdown menu"
          : null,
      style: {
        ...defaultInputStyle,
      },
    },
    // 2026-11-05 — Designation re-added as an OPTIONAL field (same change as the
    // Request Sample forms). apiField "JobTitle" = original backend key.
    {
      name: InputFields.designation.name,
      label: InputFields.designation.label,
      placeholder: InputFields.designation.placeholder,
      apiField: "JobTitle",
      type: "text",
      value: "",
      required: false,
      style: defaultInputStyle,
    },
    {
      name: InputFields.message.name,
      label: InputFields.message.label,
      placeholder: InputFields.message.placeholder,
      apiField: "Message",
      type: "textarea",
      value: "",
      // 2026-05-29 — Message is optional sitewide (was: required: true).
      required: false,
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
      parentClass: `captcha-priceindex-subscription`,
      style: {
        ...defaultInputStyle,
        inputClass: `border-0`,
        containerClass: "tab-md:col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    await fetchQuickFormAPI("requestpt", body);
  };

  return (
    <section className={`${className}`}>
      <div className="stn-pad-x">
        <div className="p-4 md:p-6 bg-white border border-gray-4 rounded-xl">
          <FormProviderV2
            fields={fields}
            additionalData={{
              formId: "price-trend-product-form",
              fw: true,
              queryType: "Price Trend Product",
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
            <PurlPreselect onResolved={setPreselected} />
            <FormV2 />
          </FormProviderV2>
        </div>
      </div>
    </section>
  );
}

export default SubscribeForm;
