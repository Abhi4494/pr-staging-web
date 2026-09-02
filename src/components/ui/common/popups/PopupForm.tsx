"use client";

// 2026-06-09 — Shared logic extracted from RequestCustomisation, AskOurAnalyst,
// and InquiryBeforeBuying (all three were identical except for header icon,
// gradients, title/subtitle, query-type prefix, and message icon).
// Each popup is now a thin wrapper that passes a `config` object here.

import { fetchQuickFormAPI } from "@/lib/forms/api";
import {
  CAPTCHA_CANVAS_HEIGHT,
  CAPTCHA_CANVAS_WIDTH,
  CAPTCHA_LENGTH,
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  EMAIL_PATTERN,
  generateCaptchaToken,
  handleCaptchaRefresh,
  handleNotify,
  NAME_MAX_LENGTH,
  removeKey,
  sanitizeCaptchaInput,
  sanitizeEmailCharacters,
  sanitizeNameInput,
} from "@/utils/helpers";
import { CheckCircle2, Mail, Send, ShieldAlert, UserRound } from "lucide-react";
import React, {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import LoaderV6 from "../loader/LoaderV6";
import Icon from "@/components/svgs";
import CommonPhoneInput from "../common-inputs/PhoneInput";
import useCountryData from "@/hooks/useCountryData";
import CommonCountryInput from "../common-inputs/CountryInput";
import { InputFields } from "@/data/Inputs";
import { drawCaptcha } from "@/utils/drawCaptcha";

export interface PopupFormConfig {
  formIdPrefix: string;
  headerIcon: ReactNode;
  headerGradient: string;
  title: string;
  subtitle: string;
  messageIcon: ReactNode;
  accentGradient: string;
  queryTypePrefix: string;
}

export interface PopupFormProps {
  ProductId?: string;
  ReportId?: string;
  resourceName?: string;
  resourceCategory?: string;
  apiEndPoint?: string;
  closeForm?: (forceClose?: boolean) => void;
  onFormDataChange?: (hasFilledFields: boolean) => void;
  config: PopupFormConfig;
}

// Splits "Full Name" into first/last for hidden Freshworks mirrors.
//   0 words → {first:"",last:""}
//   1 word  → {first:word,last:""}
//   2 words → {first:w0,last:w1}
//   3+ words → last word = last, all preceding = first
// Mirrored from SubscribeForm.tsx (2026-05-28 reference).
function splitFullName(full: string): { first: string; last: string } {
  const parts = (full || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  const last = parts[parts.length - 1];
  const first = parts.slice(0, -1).join(" ");
  return { first, last };
}

function PopupForm({
  ProductId = "",
  ReportId = "",
  resourceName = "",
  resourceCategory = "",
  apiEndPoint = "",
  closeForm,
  onFormDataChange,
  config,
}: PopupFormProps) {
  // 2026-05-29 — Added fullName (visible) alongside hidden firstName + lastName
  // (Freshworks mirrors, auto-derived). JobTitle kept in state but not validated;
  // SpecificRequest is now optional.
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
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [spin, setSpin] = useState(false);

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

  // 2026-05-29 — Country is hidden but still submitted to backend. Mirror
  // selectedCountryData (driven by phone flag dropdown) into formData.Country.
  useEffect(() => {
    const countryName = selectedCountryData?.name || "";
    if (countryName && formData.Country !== countryName) {
      setFormData((prev) => ({ ...prev, Country: countryName }));
    }
  }, [selectedCountryData, formData.Country]);

  useEffect(() => {
    if (captcha) drawCaptcha(captcha, canvasRef);
  }, [captcha]);

  // Notify parent whether form has any filled fields (drives confirmation dialog on close).
  // Also suppress when submitted=true: after a successful submit the country-mirror effect
  // re-populates formData.Country (auto-derived from phone flag, not user-entered), which
  // would otherwise set hasFilledFields=true in the parent and trigger the discard dialog
  // when the user closes the thank-you view via the popup X button.
  useEffect(() => {
    if (!onFormDataChange) return;
    if (submitting || submitted) {
      onFormDataChange(false);
      return;
    }
    const hasFilledFields = Object.entries(formData).some(([key, value]) => {
      if (key === "captcha") return false;
      return value.trim() !== "";
    });
    onFormDataChange(hasFilledFields);
  }, [formData, onFormDataChange, submitting, submitted]);

  const validate = useCallback((): boolean => {
    const errors: Record<string, string> = {};

    // 2026-05-29 — Merged firstName + lastName into single fullName field.
    if (!formData.fullName.trim()) errors.fullName = "Full name is required.";

    if (!formData.Email.trim()) {
      errors.Email = "Email is required.";
    } else if (!EMAIL_PATTERN.test(formData.Email)) {
      errors.Email = "Please enter a valid email address.";
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!formData.MobileNumber || !phonePattern.test(formData.MobileNumber)) {
      errors.MobileNumber = "Please enter a valid 10-digit number.";
    }

    if (!formData.CompanyName.trim())
      errors.CompanyName = "Company name is required.";

    // 2026-05-29 — Country auto-derived, JobTitle dropped, SpecificRequest optional.

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const key = e.target.dataset?.field || e.target.name;
      // 2026-05-29 — Derive firstName + lastName from fullName for Freshworks mirrors.
      if (key === "fullName") {
        // A person's name never legitimately contains a digit or a symbol
        // like @/#/* — filter those at the keystroke rather than only
        // rejecting on submit. Unicode-aware, so real names in any script,
        // hyphenated names, and names with apostrophes all still work.
        const value = sanitizeNameInput(e.target.value);
        const { first, last } = splitFullName(value);
        setFormData((prev) => ({
          ...prev,
          fullName: value,
          firstName: first,
          lastName: last,
        }));
        return;
      }
      setFormData((prev) => ({ ...prev, [key]: e.target.value }));
    },
    [],
  );

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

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

      // 2026-06-01 — Submit-time Country guarantee: geo-IP auto-select doesn't
      // fire countrychange, so selectedCountryData can be null at submit. Fall
      // back to dial-code lookup so Freshworks + backend always receive a Country.
      const resolvedCountry =
        formData.Country ||
        selectedCountryData?.name ||
        allCountryData.find((c) => c.dialCodePlus === effectiveCountryCode)
          ?.name ||
        "";

      // 2026-06-01 — Map fullName onto `Name` API field (fullName is local state
      // only; backend expects `Name`).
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
          ? { ...body, ProductId }
          : ReportId !== ""
            ? { ...body, ReportId }
            : { ...body };

      try {
        if (apiEndPoint === "") throw new Error("No End Point");
        await fetchQuickFormAPI(apiEndPoint, apiBody);
        handleNotify({ type: "success", message: "Form submitted successfully!" });
        setFormData(initialFormData);
        // 2026-06-09 — Show inline thank-you instead of redirecting.
        // closeForm?.(true); // was: force-close popup before redirect
        // router.push("/thank-you"); // was: redirect after submit
        setSubmitted(true);
        // ─── GTM TRACKING ────────────────────────────────────────────────────
        // Paste the GTM event code here when received.
        // Available at this point: config.queryTypePrefix, resourceName,
        // resourceCategory, ProductId, ReportId, resolvedCountry, formData.Email
        // Example shape:
        //   window.dataLayer?.push({ event: "popup_form_submit", formType: config.queryTypePrefix, ... });
        // ─────────────────────────────────────────────────────────────────────
      } catch (err) {
        handleNotify({
          type: "error",
          message:
            "Some error occurred while submitting details!!! Please try again.",
        });
        console.log(err);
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
      validate,
      initialFormData,
      selectedCountryData?.dialCodePlus,
      selectedCountryData?.name,
      allCountryData,
    ],
  );

  // 2026-06-09 — Inline thank-you replaces the old router.push("/thank-you").
  if (submitted) {
    return (
      <div className="mx-auto max-w-md bg-gray-1 rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 text-center min-h-[300px] justify-center">
        <div
          style={{ background: config.accentGradient }}
          className="rounded-full w-16 h-16 flex items-center justify-center"
        >
          <CheckCircle2 className="text-white" size={36} />
        </div>
        <h2 className="text-2xl font-medium main-inter text-black-1">
          Thank You!
        </h2>
        <p className="text-black-2 text-sm max-w-xs">
          Your request has been submitted successfully. Our team will get back
          to you shortly.
        </p>
        <button
          onClick={() => closeForm?.(true)}
          style={{ background: config.accentGradient }}
          className="mt-2 py-3 px-8 rounded-md text-white font-normal text-base shadow shadow-purple-200 hover:opacity-90 transition"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md bg-gray-1 rounded-2xl shadow-lg p-6 flex flex-col items-center">
      {/* Header icon */}
      <div
        style={{ background: config.headerGradient }}
        className="rounded-full w-12 h-12 flex items-center justify-center mb-4"
      >
        {config.headerIcon}
      </div>
      <h2 className="text-lg md:text-2xl font-medium main-inter text-black-1 text-center mb-1">
        {config.title}
      </h2>
      <p className="text-black-2 text-sm text-center mb-6">{config.subtitle}</p>

      <form
        id={`${config.formIdPrefix}-${resourceCategory ? resourceCategory.split(" ").join("-").toLowerCase() : ""}-form-v1`}
        data-fw-form="true"
        className="w-full grid md:grid-cols-2 gap-4"
        onSubmit={handleSubmit}
      >
        {/* 2026-05-29 — fullName visible; firstName + lastName are hidden
            Freshworks mirrors, auto-derived from fullName via splitFullName. */}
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
            maxLength={NAME_MAX_LENGTH}
          />
          {validationErrors.fullName && (
            <span className="absolute left-0 top-full text-red-500 text-xs">
              {validationErrors.fullName}
            </span>
          )}
        </div>
        {/* Hidden Freshworks-only mirrors — FW's DOM scrape at submit picks them up. */}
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
            onChange={(event) => {
              // Strips whitespace AND any character an email can never
              // legitimately contain (!, #, spaces, etc.) at the keystroke.
              // EMAIL_PATTERN below still does the real whole-value check on
              // submit.
              event.target.value = sanitizeEmailCharacters(event.target.value);
              handleChange(event);
            }}
            maxLength={EMAIL_MAX_LENGTH}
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
            maxLength={COMPANY_NAME_MAX_LENGTH}
          />
          {validationErrors.CompanyName && (
            <span className="absolute left-0 top-full text-red-500 text-xs">
              {validationErrors.CompanyName}
            </span>
          )}
        </div>

        {/* Country: hidden 2026-05-29. CommonCountryInput stays mounted (display:none)
            so its effects wire up; formData.Country is populated via the Country-mirror
            useEffect above (driven by phone flag dropdown). */}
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

        {/* 2026-05-29 — Message textarea is optional sitewide. */}
        <div className="relative col-span-full">
          <label
            htmlFor="request"
            className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
          >
            {config.messageIcon}
            {InputFields.message.label}
          </label>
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
          {validationErrors.SpecificRequest && (
            <span className="absolute left-0 top-full text-red-500 text-xs">
              {validationErrors.SpecificRequest}
            </span>
          )}
        </div>

        {/* Captcha — 2026-06-08 flex-wrap + items-stretch so input matches canvas height. */}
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
          <div className="flex justify-between gap-2 flex-wrap md:flex-nowrap items-stretch">
            <div className="flex items-center gap-2">
              <span className="rounded-lg border border-dotted border-gray-4 bg-gray-4 text-center select-none">
                {spin ? (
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
                // a11y: icon-only (↻) button — discernible name for SR / AI agents (PSI agent-accessibility audit)
                aria-label="Refresh CAPTCHA"
                title="Refresh CAPTCHA"
                className="rounded bg-purple-1 text-white px-4 py-2 flex items-center"
                onClick={() => handleCaptchaRefresh(500, setCaptcha, setSpin)}
              >
                <span className={spin ? "animate-spin" : ""}>&#8635;</span>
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
                onChange={(event) => {
                  // Cap what can ever be typed to the real captcha's
                  // charset/length instead of letting an obviously-wrong
                  // value sit in the field until submit rejects it.
                  event.target.value = sanitizeCaptchaInput(
                    event.target.value,
                  );
                  handleChange(event);
                }}
                maxLength={CAPTCHA_LENGTH}
                className="w-full h-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              />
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
        />
        <input
          type="hidden"
          id="cf_query_type"
          name="cf_query_type"
          value={`${config.queryTypePrefix} - ${resourceCategory || ""}`}
        />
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
          style={{ background: config.accentGradient }}
          className={`col-span-full mt-1 py-3 rounded-md text-white font-normal flex items-center justify-center gap-2 text-base shadow shadow-purple-200 hover:opacity-90 transition ${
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
  );
}

export default PopupForm;
