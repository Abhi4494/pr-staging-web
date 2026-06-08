import { fetchQuickFormAPI } from "@/lib/forms/api";
import {
  CAPTCHA_CANVAS_HEIGHT,
  CAPTCHA_CANVAS_WIDTH,
  generateCaptchaToken,
  handleCaptchaRefresh,
  handleNotify,
  removeKey,
} from "@/utils/helpers";
import {
  // IdCard, // 2026-05-29 — unused since the JobTitle JSX was commented out
  // sitewide. Kept here as a one-line comment per the never-delete-old-code
  // rule so a JobTitle revert is just an uncomment + JSX uncomment.
  Mail,
  MessageSquare,
  Send,
  ShieldAlert,
  Sparkles,
  UserRound,
} from "lucide-react";
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import LoaderV6 from "../loader/LoaderV6";
import Icon from "@/components/svgs";
import CommonPhoneInput from "../common-inputs/PhoneInput";
import useCountryData from "@/hooks/useCountryData";
import CommonCountryInput from "../common-inputs/CountryInput";
import { InputFields } from "@/data/Inputs";
import { drawCaptcha } from "@/utils/drawCaptcha";

interface Props {
  ProductId?: string;
  ReportId?: string;
  resourceName?: string;
  resourceCategory?: string;
  apiEndPoint?: string;
  closeForm?: (forceClose?: boolean) => void;
  onFormDataChange?: (hasFilledFields: boolean) => void;
}

function RequestCustomisation(props: Props) {
  const {
    ProductId = "",
    ReportId = "",
    resourceName = "",
    resourceCategory = "",
    apiEndPoint = "",
    closeForm,
    onFormDataChange,
  } = props;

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

  // ========================================
  // OPTIMIZATION: Memoized initialFormData
  // Prevents object recreation on every render
  // ========================================
  // 2026-05-29 — Added `fullName` (the new visible field) alongside the
  // legacy `firstName` + `lastName` (now derived + hidden) per the sitewide
  // Full Name merge. JobTitle stays in state for now (the Designation drop
  // commented out the JSX but leaves the formData key intact — it just
  // never gets populated, so the backend receives "" if it reads it).
  const initialFormData = useMemo(
    () => ({
      fullName: "",
      firstName: "",
      lastName: "",
      Email: "",
      Country: "",
      MobileNumber: "",
      JobTitle: "",
      CompanyName: "",
      SpecificRequest: "",
      captcha: "",
    }),
    [],
  );
  const captchaToken = generateCaptchaToken();

  const [formData, setFormData] =
    useState<Record<string, string>>(initialFormData);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  // const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [captcha, setCaptcha] = useState("");
  const [spin, setSpin] = React.useState<boolean>(false);
  const router = useRouter();
  const captchaContainerRef = React.useRef<HTMLDivElement | null>(null);
  const captchaInputRef = React.useRef<HTMLInputElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const {
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    selectedCountryData,
    setSelectedCountryData,
  } = useCountryData(true);

  useEffect(() => {
    setCaptcha(captchaToken);
  }, []);

  // 2026-05-29 — Country is hidden sitewide but still submitted to the
  // backend. The CommonCountryInput JSX below is wrapped in display:none,
  // so its onChange (which would otherwise populate formData.Country) is
  // never fired by the user. Mirror selectedCountryData (driven by the
  // phone input's flag dropdown) into formData.Country so the backend
  // still receives a country at submit time — same trick FormProviderV2
  // uses for its showField:false country entries.
  useEffect(() => {
    const countryName = selectedCountryData?.name || "";
    if (countryName && formData.Country !== countryName) {
      setFormData((prev) => ({ ...prev, Country: countryName }));
    }
  }, [selectedCountryData, formData.Country]);

  React.useEffect(() => {
    // setChallenge(captcha);
    if (captcha) {
      drawCaptcha(captcha, canvasRef);
    }
  }, [captcha]);

  // // Check if form has any filled fields and notify parent
  useEffect(() => {
    if (!onFormDataChange) return;

    const hasFilledFields = Object.entries(formData).some(([key, value]) => {
      // Ignore captcha field
      if (key === "captcha") return false;
      return value.trim() !== "";
    });

    onFormDataChange(hasFilledFields);
  }, [formData, onFormDataChange]);

  // ========================================
  // OPTIMIZATION: Memoized validate function
  // Prevents function recreation on every render
  // ========================================
  const validate = useCallback((): boolean => {
    // Perform validation logic here
    const errors: Record<string, string> = {};

    // 2026-05-29 — Validate the new visible Full Name field (replaces the
    // pre-2026-05-29 separate firstName + lastName checks, which were:
    //   if (!formData.firstName.trim()) errors.firstName = "First name is required.";
    //   if (!formData.lastName.trim())  errors.lastName  = "Last name is required.";
    // Preserved as comments per the never-delete-old-code rule.).
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required.";
    }

    // Email validation
    if (!formData.Email.trim()) {
      errors.Email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.Email)) {
      errors.Email = "Please enter a valid email address.";
    }

    // Validate Phone
    const phonePattern = /^[0-9]{10}$/;
    if (!formData.MobileNumber || !phonePattern.test(formData.MobileNumber)) {
      errors.MobileNumber = "Please enter a valid 10-digit number.";
    }

    //Comapny Name
    if (!formData.CompanyName.trim()) {
      errors.CompanyName = "Company name is required.";
    }

    // 2026-05-29 — Country / JobTitle / SpecificRequest are no longer
    // user-validated. Country is hidden + auto-derived from the phone flag
    // dropdown (see Country-mirror useEffect above), JobTitle was dropped
    // sitewide, and SpecificRequest (the message textarea) is now optional.
    // Original checks preserved as comments per the never-delete-old-code
    // rule:
    //   //Country Name
    //   if (!formData.Country.trim()) {
    //     errors.Country = "Country name is required.";
    //   }
    //   //Job Title
    //   if (!formData.JobTitle.trim()) {
    //     errors.JobTitle = "Job Title is required.";
    //   }
    //   // Request validation
    //   if (!formData.SpecificRequest.trim()) {
    //     errors.SpecificRequest = "Please enter your question or request.";
    //   }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData]);

  // ========================================
  // OPTIMIZATION: Memoized handleChange
  // Prevents function recreation on every render
  // ========================================
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const key = e.target.dataset?.field || e.target.name;
      const value = e.target.value;
      // 2026-05-29 — When the user types in the merged "Full Name" field,
      // also derive firstName + lastName and write them back in the same
      // setState so the hidden FW mirrors below stay in sync (the form is
      // Freshworks-scraped at submit time — `data-fw-form="true"` is on
      // the <form> element below, plus the cf_* hidden inputs near the
      // bottom of the JSX).
      if (key === "fullName") {
        const { first, last } = splitFullName(value);
        setFormData((prev) => ({
          ...prev,
          fullName: value,
          firstName: first,
          lastName: last,
        }));
        return;
      }
      setFormData((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  // ========================================
  // OPTIMIZATION: Memoized handleSubmit
  // Prevents function recreation on every render
  // ========================================
  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      // Validate form data
      if (!validate()) {
        handleNotify({
          type: "error",
          message: "Please fill all required fields correctly.",
        });
        return;
      }

      const effectiveCountryCode =
        selectedCountryCode || selectedCountryData?.dialCodePlus || "";

      if (!effectiveCountryCode) {
        handleNotify({
          type: "error",
          message: "Country Not Selected!!! Try Again.",
        });
        handleCaptchaRefresh(300, setCaptcha, setSpin);
        return;
      }

      if (captcha !== formData.captcha) {
        handleNotify({
          type: "error",
          message: "Invalid Captcha!!! Try Again.",
        });
        handleCaptchaRefresh(300, setCaptcha, setSpin);
        return;
      }

      setSubmitting(true);

      // 2026-06-01 — Submit-time guarantee that Country is populated. The
      // Country-mirror useEffect above derives formData.Country from
      // selectedCountryData (the phone-input flag dropdown), but when the
      // geo-IP default is auto-selected intl-tel-input never fires
      // `countrychange`, so selectedCountryData can still be null and
      // formData.Country empty at submit. Fall back to the country whose dial
      // code matches the selected phone code so Freshworks + the backend
      // always receive a Country.
      const resolvedCountry =
        formData.Country ||
        selectedCountryData?.name ||
        allCountryData.find((c) => c.dialCodePlus === effectiveCountryCode)
          ?.name ||
        "";

      // 2026-06-01 — Map the visible Full Name onto the `Name` API field the
      // /requestmrr (and the other quick-form) endpoints expect — the same
      // key the 8 FormProviderv2 forms send via `apiField: "Name"`. The
      // 2026-05-29 full-name merge (f935f481) stripped firstName + lastName
      // from this body (they're now Freshworks-only mirrors) but never added
      // a replacement name key, so the backend received neither `Name` nor
      // first/last and rejected every popup submit ("Some error occurred...").
      // `fullName` is the local state key only — drop it from the body too.
      const body = {
        ...removeKey(
          removeKey(
            removeKey(removeKey(formData, "captcha"), "firstName"),
            "lastName",
          ),
          "fullName",
        ),
        Name: formData.fullName,
        Country: resolvedCountry,
        MobileNumber: `${effectiveCountryCode} ${formData.MobileNumber}`,
      };
      const apiBody =
        ProductId !== ""
          ? { ...body, ProductId: ProductId }
          : ReportId !== ""
            ? { ...body, ReportId: ReportId }
            : { ...body };
      try {
        // body[`ReportId`] = String(context?.id ?? 0);
        if (apiEndPoint == "") throw new Error("No End Point");
        await fetchQuickFormAPI(apiEndPoint, apiBody);
        handleNotify({
          type: "success",
          message: "Form submitted successfully!",
        });
        setFormData(initialFormData);
        // force close true to prevent confirmation popup since form is reset
        closeForm?.(true);
        // Redirect to the thank-you page after a successful submit (popups have
        // 9 fields, so they fall under the "3+ field" redirect rule).
        router.push("/thank-you");
      } catch (err) {
        handleNotify({
          type: "error",
          message:
            "Some error occurred while submitting details!!! Please try again.",
        });
        console.log(err);
        // setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setSubmitting(false);
        handleCaptchaRefresh(300, setCaptcha, setSpin);
      }
    },
    [
      formData,
      captcha,
      selectedCountryCode,
      ProductId,
      ReportId,
      apiEndPoint,
      closeForm,
      validate,
      initialFormData,
      selectedCountryData?.dialCodePlus,
      selectedCountryData?.name,
      allCountryData,
      router,
    ],
  );

  return (
    <>
      {/* =====poupup ==1  */}
      <div className="mx-auto max-w-md bg-gray-1 rounded-2xl shadow-lg p-6 flex flex-col items-center">
        {/* Top circle icon */}
        <div className="bg-[linear-gradient(135deg,_#2B7FFF_0%,_#9810FA_100%)] rounded-full w-12 h-12 flex items-center justify-center mb-4">
          <Sparkles className="text-white" size={26} />
        </div>
        {/* Heading */}
        <h2 className="text-lg md:text-2xl font-medium main-inter text-black-1 text-center mb-1">
          Request Customisation
        </h2>
        <p className="text-black-2 text-sm text-center mb-6">
          Tell us about your specific needs and we&apos;ll get back to you
        </p>

        <form
          id={`request-customization-${~resourceCategory ? resourceCategory.split(" ").join("-").toLowerCase() : ""}-form-v1`}
          data-fw-form="true"
          className="w-full grid md:grid-cols-2 gap-4"
          onSubmit={handleSubmit}
        >
          {/* 2026-05-29 — Sitewide port of the SubscribeForm "merge first+last
              into a single Full Name" change (originally landed 2026-05-28).
              Visible input is the Full Name; the two hidden mirrors just
              below feed Freshworks at submit time with discrete first_name /
              last_name halves, auto-derived from Full Name keystrokes in
              handleChange via splitFullName(). Original firstName + lastName
              divs preserved (commented out further down) per the
              never-delete-old-code rule, in case we need to revert. */}
          <div className="relative fullName">
            <label
              htmlFor="fullName"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <UserRound className="text-purple-1" size={16} />
              <span>
                {InputFields.fullName.label}
                <span className="text-red-500">*</span>
              </span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              required
              placeholder={InputFields.fullName.placeholder}
              className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.fullName}
              onChange={handleChange}
            />
            {validationErrors.fullName && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.fullName}
              </span>
            )}
          </div>
          {/* Hidden Freshworks-only mirrors of the Full Name field. Rendered
              as native type="hidden" inputs so FW's DOM scrape at submit
              time still picks them up under their original `firstName` /
              `lastName` names. Values stay in sync via handleChange's
              splitFullName derivation. readOnly silences React's
              uncontrolled-input warning since there's no onChange. */}
          <input
            type="hidden"
            name="firstName"
            value={formData.firstName}
            readOnly
          />
          <input
            type="hidden"
            name="lastName"
            value={formData.lastName}
            readOnly
          />
          {/* Original visible firstName + lastName divs (pre-2026-05-29).
              Preserved per the never-delete-old-code rule so a revert is a
              copy-paste away.
          <div className="relative firstName">
            <label
              htmlFor="firstName"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <UserRound className="text-purple-1" size={16} />
              {InputFields.firstName.label}
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              required
              placeholder={InputFields.firstName.placeholder}
              className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.firstName}
              onChange={handleChange}
            />
            {validationErrors.firstName && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.firstName}
              </span>
            )}
          </div>
          <div className="relative lastName">
            <label
              htmlFor="lastName"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <UserRound className="text-purple-1" size={16} />
              {InputFields.lastName.label}
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              required
              placeholder={InputFields.lastName.placeholder}
              className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.lastName}
              onChange={handleChange}
            />
            {validationErrors.lastName && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.lastName}
              </span>
            )}
          </div>
          */}
          {/* 2026-05-29 — Sitewide visible-field-order standardization:
              sequence is fullName → businessEmail → phnNumber → companyName
              → message → captcha. Email moved UP (was after the phone input
              pre-2026-05-29) so it pairs with Full Name in row 1; phone +
              company pair in row 2. CommonCountryInput was at the top of
              this block pre-2026-05-29 — now hidden (display:none) and
              moved further down. JobTitle commented out per the sitewide
              Designation drop. */}
          <div className="relative email">
            <label
              htmlFor="email"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <Mail className="text-purple-1" size={16} />
              <span>
                {InputFields.businessEmail.label}
                <span className="text-red-500">*</span>
              </span>
            </label>
            <input
              type="email"
              id="email"
              name="Email"
              required
              placeholder={InputFields.businessEmail.placeholder}
              className={`w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm ${
                !!formData.Email ? "" : "truncate"
              }`}
              value={formData.Email}
              onChange={handleChange}
            />
            {validationErrors.Email && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.Email}
              </span>
            )}
          </div>
          <CommonPhoneInput
            type="text"
            id="mobile"
            name="MobileNumber"
            required={true}
            placeholder={InputFields.phnNumber.placeholder}
            searchInputClassName="w-full pl-2 p-1 border border-gray-300 rounded-md"
            phoneInputContainerClassName="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
            phoneInputClassName="focus:outline-none ml-2"
            value={formData.MobileNumber}
            onChange={handleChange}
            validationError={validationErrors.MobileNumber}
            containerClassName=""
            labelClassName="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            allCountryData={allCountryData}
            selectedCountryCode={selectedCountryCode}
            setSelectedCountryCode={setSelectedCountryCode}
            selectedCountryData={selectedCountryData}
            setSelectedCountryData={setSelectedCountryData}
            showSelectedCountryFlag={false}
          />
          <div className="relative company">
            <label
              htmlFor="company"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              {/* <Mail className="text-purple-1" size={16} /> */}
              <Icon name="buildings" />
              <span>
                {InputFields.companyName.label}
                <span className="text-red-500">*</span>
              </span>
            </label>
            <input
              type="text"
              id="Company"
              name="CompanyName"
              required
              placeholder={InputFields.companyName.placeholder}
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.CompanyName}
              onChange={handleChange}
            />
            {validationErrors.CompanyName && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.CompanyName}
              </span>
            )}
          </div>
          {/* Country: hidden 2026-05-29 (matches sitewide change).
              CommonCountryInput stays MOUNTED inside this display:none
              wrapper so its props/effects still wire up — but the user can
              no longer see it. formData.Country is populated separately
              from selectedCountryData via the Country-mirror useEffect
              near the top of this component (driven by the phone-input
              flag dropdown). Wrapper is `display: none` (not Tailwind's
              `hidden`) so it takes ZERO grid space — the visible items
              before/after it pair up cleanly. */}
          <div style={{ display: "none" }}>
            <CommonCountryInput
              name="Country"
              value={formData.Country}
              onChange={handleChange}
              validationError={validationErrors.Country}
              required={false}
              allCountryData={allCountryData}
              selectedCountryCode={selectedCountryCode}
              setSelectedCountryCode={setSelectedCountryCode}
              selectedCountryData={selectedCountryData}
              setSelectedCountryData={setSelectedCountryData}
              countryInputContainerClassName="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus-within:border-gray-2 focus-within:ring-1 focus-within:ring-gray-1 outline-none transition placeholder:text-sm"
              countryInputClassName="focus:outline-none ml-2"
              labelClassName="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            />
          </div>
          {/* 2026-05-29 — Dropped Designation/JobTitle field sitewide
              (mirrors the SubscribeForm reference). Original visible div
              preserved (commented) below per the never-delete-old-code
              rule.
          <div className="relative job-title">
            <label
              htmlFor="JobTitle"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <IdCard className="text-purple-1" size={16} />
              {InputFields.designation.label}
            </label>
            <input
              type="text"
              id="JobTitle"
              name="JobTitle"
              required
              placeholder={InputFields.designation.placeholder}
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.JobTitle}
              onChange={handleChange}
            />
            {validationErrors.JobTitle && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.JobTitle}
              </span>
            )}
          </div>
          */}
          <div className="relative col-span-full">
            <label
              htmlFor="request"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <MessageSquare className="text-purple-1" size={16} />
              {InputFields.message.label}
            </label>
            {/* 2026-05-29 — Message textarea is optional sitewide. The
                `required` attribute (used to be on the line just below the
                rows={3}) was removed; the validate() call for
                formData.SpecificRequest above was also commented out. */}
            <textarea
              id="request"
              name={InputFields.message.name}
              data-field="SpecificRequest"
              rows={2}
              placeholder={InputFields.message.placeholder}
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.SpecificRequest}
              onChange={handleChange}
            />
          </div>
          <div ref={captchaContainerRef} className="relative col-span-full">
            <label
              htmlFor="captcha"
              className="flex items-center gap-2 font-medium text-black-1 text-sm mb-1"
            >
              <ShieldAlert className="text-purple-1" size={16} />
              <span>
                {InputFields.captcha.label}
                <span className="text-red-500">*</span>
              </span>
            </label>
            {/* 2026-06-08 — `items-stretch` so the input box matches the
                captcha-canvas height on the inline (md+) row; `flex-wrap
                md:flex-nowrap` restores the original below-md behaviour where
                the input drops to its own full-width row (the old `@md:`
                container-query variants were inert — no `@container` ancestor
                here — so they're switched to real viewport `md:` breakpoints). */}
            <div className="flex justify-between gap-2 flex-wrap md:flex-nowrap items-stretch">
              <div className="flex items-center gap-2">
                <span className=" rounded-lg border border-dotted border-gray-4 bg-gray-4 text-center select-none">
                  {spin ? (
                    // <LoaderV6 className="justify-center" dotBG="bg-gray-6" />
                    // Loader placeholder sized to match canvas (+2px for border) so there's no layout shift when refresh toggles.
                    // OLD: w-[232px] h-[44px] (hardcoded for 230×42 canvas).
                    <div
                      style={{
                        width: CAPTCHA_CANVAS_WIDTH + 2,
                        height: CAPTCHA_CANVAS_HEIGHT + 2,
                      }}
                      className="flex items-center justify-center"
                    >
                      <LoaderV6 dotBG="bg-gray-6" />
                    </div>
                  ) : (
                    // captcha — dimensions come from central config in src/utils/helpers.ts.
                    // OLD: width={230} height={42} (sized for 7 chars — too wide once CAPTCHA_LENGTH dropped to 4).
                    <canvas
                      ref={canvasRef}
                      width={CAPTCHA_CANVAS_WIDTH}
                      height={CAPTCHA_CANVAS_HEIGHT}
                      className="border border-gray-200 rounded-md"
                      role="img"
                      aria-label="Imagen de captcha"
                    />
                  )}
                </span>
                <button
                  type="button"
                  className="rounded bg-purple-1 text-white px-4 py-2 flex items-center"
                  onClick={() => handleCaptchaRefresh(500, setCaptcha, setSpin)}
                >
                  <span className={`${spin ? "animate-spin " : ""}`}>
                    &#8635;
                  </span>
                </button>
              </div>

              <div className="relative flex w-full bg-gray-1 flex-row items-stretch gap-2 rounded-md border border-gray-4 md:mt-0">
                <input
                  ref={captchaInputRef}
                  id="captcha"
                  type="text"
                  name="captcha"
                  value={formData.captcha}
                  placeholder={InputFields.captcha.placeholder}
                  onChange={handleChange}
                  className="w-full h-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
                />
                {/* <div className="text-gray-2 self-center">|</div> */}
              </div>
            </div>
            {validationErrors.captcha && (
              <p className="text-red-500 text-sm absolute top-full">
                {validationErrors.captcha}
              </p>
            )}
          </div>
          <input
            type="hidden"
            id="cf_lead_source"
            name="cf_lead_source"
            value="PR"
          ></input>
          <input
            type="hidden"
            id="cf_query_type"
            name="cf_query_type"
            value={"Request Customisation - " + (resourceCategory || "")}
          ></input>
          {!!resourceName && (
            <input
              type="hidden"
              name="cf_report_name"
              id="cf_report_name"
              value={resourceName}
            />
          )}
          {!!resourceCategory && (
            <input
              type="hidden"
              name="cf_report_segment"
              id="cf_report_segment"
              value={resourceCategory}
            />
          )}
          <button
            type="submit"
            disabled={submitting}
            className={`col-span-full mt-1 py-3 rounded-md bg-[linear-gradient(90deg,_#2B7FFF_0%,_#9810FA_100%)] text-white font-normal flex items-center justify-center gap-2 text-base shadow shadow-purple-200 hover:from-[#4677d6] hover:to-[#9820fe] transition ${
              submitting
                ? "animate-pulse cursor-not-allowed pointer-events-none"
                : ""
            } disabled:bg-gray-400 disabled:opacity-55`}
          >
            <Send size={18} />
            {submitting ? "Submitting..." : "Send Request"}
          </button>
        </form>
      </div>
    </>
  );
}

export default RequestCustomisation;

{
  /* <input
  type="text"
  id="mobile"
  name="MobileNumber"
  required
  placeholder="9999-9999-99"
  className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
  value={formData.MobileNumber}
  onChange={handleChange}
  /> */
}

{
  /* <div className="relative country">
  <label
    htmlFor="country"
    className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
  >
    <Globe className="text-purple-1" size={16} />
    Country Name
  </label>
  <input
    type="text"
    id="country"
    name="Country"
    required
    placeholder="Enter country name.."
    className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
    value={formData.Country}
    onChange={handleChange}
  />
  {validationErrors.Country && (
    <span className="absolute left-0 top-full text-red-500 text-xs">
      {validationErrors.Country}
    </span>
  )}
</div> */
}
