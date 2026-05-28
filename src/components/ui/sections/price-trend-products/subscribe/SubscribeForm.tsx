"use client";

import { OBJECT } from "@/types";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
import { usePriceTrendSubscribe } from "./SubscribeContainer";
import Link from "next/link";
import Image from "next/image";
import { containsString } from "@/utils/helpers";
import { InputFields } from "@/data/Inputs";
// Icons for the right-side "What you'll unlock" feature bullets. Picked to
// align with what a price-trend subscription actually delivers (charts,
// regional/grade coverage, daily updates, analyst access) — kept distinct
// from the more generic company-benefits cards in SubscribeBenefits.tsx so
// the two sections don't visually echo each other.
import { LineChart, Globe2, BellRing, Headphones } from "lucide-react";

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
      required: false,
      style: {
        // ...defaultInputStyle,
        // showClearButton: false,
        containerClass: "hidden",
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
      name: InputFields.message.name,
      label: InputFields.message.label,
      placeholder: InputFields.message.placeholder,
      apiField: "Message",
      type: "textarea",
      value: "",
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
      parentClass: "captcha-priceindex-subscription",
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 items-stretch">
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

          {/*
            Right-hand "What you'll unlock" panel.
            - Filled the empty right grid column on lg+ — the form is shorter
              than what felt right at full-width on big screens, so the user
              switched to grid-cols-2 and asked for a contextual visual.
            - Hidden below lg: on mobile/tablet the form already stacks full
              width and the generic SubscribeBenefits cards below carry the
              value-prop weight; we don't want to push the form below the fold.
            - h-full + items-stretch on the parent grid keeps this card the
              same height as the form card, so they read as a balanced pair.
            - Icon-tile gradient matches SubscribeBenefits.tsx (270deg
              #902EFB → #4578FF) for visual continuity across the page.
            - Image is the existing /price-trends/dashbaord.webp (note the
              typo in filename — pre-existing in /public, do NOT rename here),
              which is the same dashboard preview already used elsewhere on
              the price-trends route, so the user sees what they're signing
              up for.
          */}
          <aside className="hidden lg:flex flex-col gap-6 p-6 bg-white border border-gray-4 rounded-xl h-full">
            {/* Heading + intro: lead with the product name (capitalised) so the
                panel reads as bespoke per-commodity, not boilerplate. */}
            {/* <div>
              <h3 className="text-2xl font-semibold text-black mb-2">
                Track <span className="capitalize">{productName}</span> prices
                with confidence
              </h3>
              <p className="text-black-2">
                Submit the form to unlock real-time price intelligence built
                for procurement, sourcing and category teams.
              </p>
            </div> */}

            {/* Dashboard preview image. Sized large enough to anchor the panel
                visually on big screens; object-contain keeps the full chart
                visible without cropping. Width/height are intrinsic ratios —
                Next/Image will downscale responsively via the parent width. */}
            <div className="relative overflow-hidden rounded-lg bg-gray-1 border border-gray-4">
              <Image
                src="/price-trend-products/dashboard2.webp"
                alt={`${productName} price trend dashboard preview`}
                width={900}
                height={500}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Feature bullets — kept tight (4 items) and price-trend specific
                (charts / coverage / updates / analyst access) so we don't
                overlap with the generic benefit cards rendered just below in
                SubscribeBenefits.tsx. */}
            <ul className="space-y-4">
              {[
                {
                  Icon: LineChart,
                  label: "Real-time & historical price charts",
                },
                {
                  Icon: Globe2,
                  label: "Region, grade & currency-level coverage",
                },
                {
                  Icon: BellRing,
                  label: "Daily updates with forecast trendlines",
                },
                {
                  Icon: Headphones,
                  label: "Direct support from procurement analysts",
                },
              ].map(({ Icon, label }, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg"
                    style={{
                      background:
                        "linear-gradient(270deg, #902EFB 0%, #4578FF 100%)",
                    }}
                  >
                    <Icon color="white" size={18} />
                  </span>
                  <span className="pt-1.5 text-black-2">{label}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default SubscribeForm;
