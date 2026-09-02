"use client";

import { X } from "lucide-react";
import type { PriceTrendsStaticWords } from "@/lib/price-trends/lang";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";
import type { OBJECT, SeoMetaDeta } from "@/types";
import { useEffect } from "react";
import { InputFields } from "@/data/Inputs";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
import Btn from "@/components/ui/common/Btn";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "@/utils/helpers";

type Props = {
  id: number;
  productName: string;
  slug: string;
  seoData?: SeoMetaDeta;
  langCode?: PriceTrendsLangCode;
  staticWords?: PriceTrendsStaticWords;
  onClose: () => void;
};

const defaultInputStyle = {
  containerClass: "",
  inputClass:
    "w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1 text-sm",
  labelClass: "block text-black-2 mb-1 text-sm",
  showClearButton: false,
};

interface SubscribeFormProps extends Props {
  className?: string;
}

function SubscribeForm(props: SubscribeFormProps) {
  const { id, className, productName, seoData, staticWords } = props;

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
    {
      name: InputFields.firstName.name,
      label: InputFields.firstName.label,
      placeholder: InputFields.firstName.placeholder,
      apiField: "firstName",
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
      apiField: "lastName",
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").last,
    },
    {
      name: InputFields.country.name,
      label: InputFields.country.label,
      placeholder: InputFields.country.placeholder,
      apiField: "Country",
      type: "country",
      value: "",
      showField: false,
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
      maxLength: EMAIL_MAX_LENGTH,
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
      maxLength: COMPANY_NAME_MAX_LENGTH,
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
      row:2,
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
      parentClass: "",
      style: {
        ...defaultInputStyle,
        inputClass: `border-0`,
        containerClass: "col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    body[`ProductId`] = String(id || "NA");
    await fetchQuickFormAPI("requestpt", body);
  };

  return (
    <section className={`${className ?? ""} my-7`}>
      <div className="stn-pad-x">
        <div className="mb-4">
          <h2 className="font-semibold text-lg md:text-xl lg:text-2xl mb-2">
            {seoData?.MetaTitle ? (
              <span className="capitalize">{seoData?.MetaTitle}</span>
            ) : (
              <>
                <span className="capitalize">{productName}</span> Prices, Latest
                Price, News, Chart
              </>
            )}
          </h2>
        </div>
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
          // ORIGINAL (hardcoded EN, pre-2026-08-19):
          //   buttonText="Send Message"
          buttonText={staticWords?.send_message || "Send Message"}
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
    </section>
  );
}

function PriceRequestModal({
  id,
  productName,
  slug,
  seoData,
  langCode,
  staticWords,
  onClose,
}: Props) {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header");
    const isHeaderVisible = header
      ? header.getBoundingClientRect().bottom > 0 &&
        header.getBoundingClientRect().top < window.innerHeight
      : false;

    if (isHeaderVisible) {
      const banner = document.querySelector<HTMLElement>(
        "[data-pr-banner-section]",
      );
      if (banner) {
        window.scrollTo({
          top: banner.getBoundingClientRect().top + window.scrollY,
          behavior: "auto",
        });
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 mb-0"
      role="dialog"
      aria-modal="true"
      aria-label={seoData?.MetaTitle || `${productName} price request`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[100dvh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-gray-1 shadow-lg scrollbar-hide">
        <Btn
          type="button"
          pressScale={0.9}
          className="absolute right-2 top-2 z-10 rounded-full border border-purple-1 bg-white p-1 hover:scale-105"
          onClick={onClose}
          aria-label="Close price request form"
        >
          <X color="var(--color-purple-1)" />
        </Btn>
        <SubscribeForm
          {...{
            id,
            productName,
            slug,
            seoData,
            langCode,
            staticWords,
            onClose,
          }}
        />
      </div>
    </div>
  );
}

export default PriceRequestModal;
