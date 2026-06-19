"use client";
import { OBJECT } from "@/types";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { fetchFormDataAPI } from "@/lib/forms/api";
import { objectToFormData, splitFullName } from "@/utils/helpers";
import { InputFields } from "@/data/Inputs";

type Props = {
  xs?: number;
  emailClassName?: string;
  title?: string;
  type?: string;
};

const CONTACT_US_STYLE = {
  borderRadius: "4px",
  border: "1px solid #EAEEFE",
  background: "linear-gradient(90deg, #261530 -5.62%, #2F0585 126.61%)",
  backdropFilter: "blur(16.5px)",
};

const defaultInputStyle = {
  labelClass: "flex gap-1 mb-1 text-white",
  // className: "p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]",
  inputClass:
    "p-2! text-white rounded-[2px] bg-white/13 backdrop-blur-[2px] w-full",
};

function ContactUs(props: Props) {
  const { emailClassName, xs, title = "", type = "blog" } = props;
  if (false) console.log(emailClassName);

  // 2026-06-19 — Aligned this contact-us form with the lean request-sample
  // field set: one visible Full Name (+ hidden first_name/last_name mirrors
  // derived via splitFullName), hidden Country (synced from the phone flag
  // dropdown), Designation dropped, Message optional. The visible Full Name
  // posts as "Name" (like request-sample); the hidden first_name/last_name
  // mirrors are Freshworks-DOM (fw cms) only and excluded from the API body
  // (Country is hidden too but still posts). Reference:
  // src/components/ui/sections/preseability-report/request-sample/RequestSample.tsx
  const fields = [
    {
      name: InputFields.fullName.name,
      label: InputFields.fullName.label,
      // Full Name IS the API name field (posts as "Name", like request-sample).
      apiField: "Name",
      type: "text",
      placeholder: InputFields.fullName.placeholder,
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: {
        ...defaultInputStyle,
        containerClass: "gap-1",
      },
    },
    {
      name: InputFields.firstName.name,
      label: InputFields.firstName.label,
      // fw cms (Freshworks DOM) only — no apiField, so it is excluded from the API body.
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").first,
    },
    {
      name: InputFields.lastName.name,
      label: InputFields.lastName.label,
      // fw cms (Freshworks DOM) only — no apiField, so it is excluded from the API body.
      type: "text",
      value: "",
      showField: false,
      derive: (d: Record<string, string>) =>
        splitFullName(d[InputFields.fullName.name] || "").last,
    },
    // Country: submitted but never shown (showField:false). CountryInputV2
    // still mounts to mirror the phone flag dropdown selection into
    // formData["Country"].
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
        ...defaultInputStyle,
        containerClass: "gap-1",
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
        value.trim() === "" ? "Phone Number is required" : null,
      style: {
        ...defaultInputStyle,
        containerClass: "col-span-full @lg:col-span-1 gap-1",
      },
    },
    {
      name: InputFields.companyName.name,
      label: InputFields.companyName.label,
      apiField: "CompanyName",
      type: "text",
      placeholder: InputFields.companyName.placeholder,
      value: "",
      required: true,
      style: {
        ...defaultInputStyle,
        containerClass: "gap-1",
      },
    },
    // 2026-06-19 — Designation/JobTitle dropped (kept only on /contact-us page).
    {
      name: InputFields.message.name,
      label: InputFields.message.label,
      apiField: "Message",
      type: "textarea",
      placeholder: InputFields.message.placeholder,
      value: "",
      // 2026-06-19 — Message optional sitewide (was: required: true).
      required: false,
      row: 2,
      style: {
        ...defaultInputStyle,
        containerClass: "col-span-full gap-1",
      },
    },
    {
      name: "captchaInput",
      label: "Please enter the captcha",
      apiField: "CaptchaInput",
      type: "captchaV2",
      captcha: "",
      placeholder: "Enter Captcha Code",
      value: "",
      required: true,
      customValidator: (v: string) =>
        v.trim() === "" ? "Captcha is required" : null,
      parentClass: "captcha-blog-and-news",
      style: {
        ...defaultInputStyle,
        inputClass: `border-0`,
        containerClass: "tab-md:col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    // await fetchQuickFormAPI("contact", body);
    const newBody = objectToFormData(body);
    await fetchFormDataAPI("contact", newBody);
  };

  return (
    <>
      <div className="p-4  @container" style={CONTACT_US_STYLE}>
        <div className="mb-5 text-white">
          <h4 className="text-lg">Our Team will be happy to assist you</h4>
          <p className="opacity-60">We are Just a Text away</p>
        </div>
        <FormProviderV2
          fields={fields}
          additionalData={{
            formId: `${type}-contact-us-form`,
            fw: true,
            queryType: `Contact Us - ${type}`,
            title: title,
          }}
          buttonText="Send Message"
          apiEndpoint="/api/submit" // Update with your actual API endpoint
          onSubmit={handleFormSubmit}
          isCountryDataNeeded={true} // Indicate that this field is a phone input
          style={{
            defaultGridClass: `grid grid-cols-1 lg:grid-cols-1 md:grid-cols-${
              xs || 2
            } @xs:gap-4 @xs:space-y-0 space-y-6`,
            gridCols: 1, // Single column for mobile, can be changed dynamically
            gap: 4, // Gap between fields
            SubmitbuttonClass:
              "w-full bg-purple-1 text-white p-2.5 rounded-lg hover:bg-purple-3 transition",
          }}
        >
          <FormV2 />
        </FormProviderV2>
      </div>
    </>
  );
}

export default ContactUs;

{
  /* <form>
  <div className="space-y-6">
    <div
      className={`grid grid-cols-1 @xs:grid-cols-${
        xs ?? 2
      } @xs:gap-4 @xs:space-y-0 space-y-6`}
    >
      <label className="flex flex-col gap-1">
        Name*
        <input
          type="text"
          placeholder="Full Name"
          className="p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]"
          required
        />
      </label>
      <label className="flex flex-col gap-1">
        Contact Number*
        <input
          type="text"
          placeholder="Mobile"
          className="p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]"
          required
        />
      </label>
      <label
        className={`flex flex-col gap-1 ${
          emailClassName ?? "col-span-full gap-1 order-3"
        }`}
      >
        E-Mail*
        <input
          type="email"
          placeholder="Business Email Id"
          className="p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]"
          required
        />
      </label>
    </div>
    <label className="flex flex-col gap-1">
      Message
      <textarea
        rows={2}
        placeholder="Mention Your required Product and region"
        className="p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]"
      />
    </label>
  </div>
  <button className="font-medium bg-purple-1 rounded-lg w-full text-center p-2.5 mt-4">
    Send Message
  </button>
</form> */
}
