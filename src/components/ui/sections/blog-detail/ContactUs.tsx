"use client";
import { OBJECT } from "@/types";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { fetchFormDataAPI } from "@/lib/forms/api";
import {
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
  objectToFormData,
  splitFullName,
} from "@/utils/helpers";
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
  // 2026-06-19 — `xs` is no longer consumed (the grid is now container-query
  // driven, see `defaultGridClass` below). Kept on the prop surface for
  // backwards-compat with any caller; this no-op reference silences the
  // unused-var lint, same pattern as `emailClassName`.
  if (false) console.log(emailClassName, xs);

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
      type: "name",
      maxLength: NAME_MAX_LENGTH,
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
      maxLength: EMAIL_MAX_LENGTH,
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
        // 2026-06-19 — was `@lg:col-span-1`; moved to `@sm` to break in step
        // with the grid (see defaultGridClass note). Full-width while the form
        // is 1-col, one cell once the grid is 2-col.
        // 2026-06-22 — Phone is now just a NORMAL cell (no col-span dance). It
        // auto-spans 1 column in the 2-col bands (md, ≥1280) where it pairs with
        // Company Name, and in the 1-col bands (base, lg) `grid-cols-1` already
        // makes every cell full width — so an explicit `col-span-full` was
        // redundant. The grid (defaultGridClass) alone drives the 1↔2 col switch.
        // OLD: containerClass: "col-span-full @sm:col-span-1 gap-1",
        // OLD: containerClass: "col-span-full @min-[388px]:col-span-1 gap-1",
        // OLD: containerClass: "col-span-full @min-[354px]:col-span-1 gap-1",
        // OLD: containerClass: "col-span-full min-[1280px]:col-span-1 gap-1",
        containerClass: "gap-1",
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
      required: true,
      style: {
        ...defaultInputStyle,
        containerClass: "gap-1",
      },
    },
    // 2026-11-05 — Designation re-added as an OPTIONAL field on every form
    // (Ritesh Jha / Vishal request). apiField "designation" = the key the live
    // /contact-us form sends to the same "contact" endpoint. Same styling as Company above.
    {
      name: InputFields.designation.name,
      label: InputFields.designation.label,
      apiField: "designation",
      type: "text",
      placeholder: InputFields.designation.placeholder,
      value: "",
      required: false,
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
        // 2026-06-19 — keep the captcha (canvas + input) spanning the FULL form
        // width whenever the grid is 2-col. Was keyed to the viewport
        // (`tab-md` = ≤991px); now keyed to the form's own width via `@sm`, to
        // break in step with the container-query grid above. When the grid is
        // 1-col (narrow form) a single cell is already full width, so this is a
        // no-op there.
        // OLD (preserved per repo rule "never delete old code"):
        //   containerClass: "tab-md:col-span-full",
        // 2026-06-22 — Captcha ALWAYS spans the full form width: `col-span-full`
        // unconditionally. It must span both columns in EITHER 2-col band (md
        // full-width form, and ≥1280 sidebar) so the canvas + input share one
        // row; in the 1-col bands `col-span-full` is just the natural full width.
        // (Earlier `min-[1280px]:col-span-full` left the captcha as a half-width
        // single cell in the md 2-col band — wrong.) The wrap/no-wrap of the
        // canvas-vs-input row is handled separately by `.captcha-blog-and-news`
        // in style.css, keyed to the same md/lg/1280 chain.
        // OLD: containerClass: "@sm:col-span-full",
        // OLD: containerClass: "@min-[388px]:col-span-full",
        // OLD: containerClass: "@min-[354px]:col-span-full",
        // OLD: containerClass: "min-[1280px]:col-span-full",
        containerClass: "col-span-full",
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
            // 2026-06-19 — Fields now switch to 2-col based on the FORM's own
            // width (container query) instead of the viewport. The old grid
            // used viewport breakpoints (`md:grid-cols-2 lg:grid-cols-1`), so on
            // screens >1280px it forced 1-col at `lg:` no matter how wide the
            // form's column actually was — leaving the blog/news sidebar form
            // stacked vertically (flex-col) even when the column had room for 2.
            // The wrapper is `@container` (the CONTACT_US_STYLE div above), so
            // `@sm:grid-cols-2` keys off the FORM's width, not the viewport.
            // Threshold note: in the blog/news sidebar the form is far narrower
            // than the viewport — at a 1440px viewport it measures only ~411px
            // (DevTools-verified), so `@lg` (512px) never matched. `@sm` (24rem
            // / 384px) is below that ~411px sidebar width so the fields go 2-col
            // there, while still staying 1-col on phones (full-width form is
            // ~330px) where 2 columns would be cramped — i.e. 2-col exactly when
            // the form "has enough space". Phone + captcha fields below key off
            // the same `@sm` so all break together. Used ONLY on blog/news
            // detail pages; being container-query based it adapts safely to
            // whatever width each layout gives it.
            //
            // Spacing: was `@xs:gap-4 @xs:space-y-0 space-y-6` — `space-y-6`
            // (24px) was a fallback that only kicked in BELOW `@xs` (20rem /
            // 320px). In the blog/news sidebar the form drops under 320px on
            // narrower desktops (e.g. ~273px at a 1024px viewport), so it hit
            // that 24px fallback and put oversized gaps above/below every field
            // — most visible around the (2-line) captcha. A CSS grid's own `gap`
            // already spaces rows at any width, so `space-y` here was redundant.
            // Replaced with a flat `gap-4` (16px) → consistent rhythm at every
            // width and no more 24px fallback. (≥320px was already 16px via
            // `@xs:gap-4`, so the wide/2-col layout is unchanged.)
            // 2026-06-22 — VIEWPORT-breakpoint chain (NOT a container query), and
            // NON-MONOTONIC by design (1→2→1→2 as the screen grows), because the
            // blog/news sidebar column collapses to `col-span-full` (full width)
            // in the md range:
            //   • base   (<768)       → grid-cols-1  : mobile, form ~330px, 1-col
            //   • md     (768–1023)   → grid-cols-2  : sidebar is FULL WIDTH here
            //                                          (~850px), tons of room → 2-col
            //   • lg     (1024–1279)  → grid-cols-1  : sidebar is narrow (~300px),
            //                                          2-col looked cramped → 1-col
            //                                          (stakeholder: "1-col for
            //                                          ONLY 1279–1024")
            //   • ≥1280  (xl)         → grid-cols-2  : sidebar has room again →
            //                                          2-col (original ask)
            // Why viewport and not container: the lg sidebar (~300px) and the xl
            // sidebar (~360px) widths OVERLAP the md/desktop cases the wrong way,
            // so no single container-width threshold can separate "1024–1279 →
            // 1-col" from "md full-width → 2-col" and "≥1280 → 2-col". Only the
            // viewport knows which layout context we're in. Uses the NAMED `xl`
            // (= 1280px; the project keeps Tailwind's default breakpoints since
            // its custom `screens` are under `theme.extend`). NB: an arbitrary
            // `min-[1280px]` does NOT work here — Tailwind v4 sorts arbitrary
            // min-[] variants in a separate group that lands BEFORE the named
            // breakpoints, so `lg:grid-cols-1` won the cascade at ≥1280 and the
            // grid stayed 1-col; the named `xl` sorts after `lg` and wins.
            // Phone + captcha + the captcha wrap CSS all key off the SAME
            // md/lg/xl chain so they break in step. Used ONLY on blog/news
            // detail pages.
            // History: started `md:grid-cols-2 lg:grid-cols-1` (no xl → >1280 was
            // stuck 1-col); my container-query detour (`@sm` → `@min-[388px]` →
            // `@min-[354px]`) pinned 1280 but DROPPED the md/lg chain, so the md
            // full-width form went 1-col + stretched. This restores md/lg AND
            // adds the missing `min-[1280px]:grid-cols-2`.
            // OLD (preserved per repo rule "never delete old code"):
            //   defaultGridClass: `grid grid-cols-1 lg:grid-cols-1 md:grid-cols-${xs || 2} @xs:gap-4 @xs:space-y-0 space-y-6`,
            //   (intermediate) `grid grid-cols-1 @sm:grid-cols-2 @xs:gap-4 @xs:space-y-0 space-y-6`
            //   (then)         `grid grid-cols-1 @sm:grid-cols-2 gap-4`
            //   (then)         `grid grid-cols-1 @min-[388px]:grid-cols-2 gap-4`
            //   (then)         `grid grid-cols-1 @min-[354px]:grid-cols-2 gap-4`
            //   (then)         `grid grid-cols-1 min-[1280px]:grid-cols-2 gap-4`
            //   (then, min-[1280px] lost cascade to lg) same with `min-[1280px]:grid-cols-2`
            defaultGridClass: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4`,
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
