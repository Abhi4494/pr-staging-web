"use client";

// ─────────────────────────────────────────────────────────────────────────────
// PopupFormV2 — 2026-08-25
//
// NEW, SELF-CONTAINED popup form body modelled on the Expert Market Research
// (EMR) "Download Free Sample" modal:
//   https://www.expertmarketresearch.com/prefeasibility-reports/
//     virgin-coconut-oil-manufacturing-plant-project-report
//
// Nothing here replaces the existing popups. The three legacy popups
// (RequestCustomisation / AskOurAnalyst / InquiryBeforeBuying) still render via
// ../PopupForm.tsx and are untouched — this file is a PARALLEL v2 surface so the
// resource-center "Download Free Sample" CTA can adopt the EMR layout first, and
// the other three can be migrated later by swapping their wrapper's import.
//
// Differences vs the legacy ../PopupForm.tsx (deliberate, per the EMR design):
//   • Gradient HEADER BAR across the top of the card (icon + title + subtitle)
//     instead of a centred circular icon above centred headings.
//   • SINGLE-COLUMN field stack (legacy uses a 2-col md grid).
//   • Plain text labels — NO leading lucide icon per label (legacy has icons).
//   • Country-code selector is a separate attached grey box on the left of the
//     phone input (legacy nests the code button inside the input's border via
//     the shared CommonPhoneInput). A local `CountryCodeSelect` is used here so
//     the split look is exact; CommonPhoneInput is intentionally NOT reused
//     because it hardcodes both a leading <Phone/> label icon and the red "*".
//   • Solid blue full-width uppercase SUBMIT button (legacy uses the gradient).
//   • Trust line with a lock glyph under the button.
//   • Thank-you view carries an "update your email" affordance (see below).
//
// Thank-you view (EMR parity, copy taken from the EMR modal):
//   "Thank you!" → "For a faster response, kindly use your business email."
//   → a Business Email field pre-filled with what the user just submitted +
//     an "Update Email" button.
// ─────────────────────────────────────────────────────────────────────────────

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
  isArrayValidAndNotEmpty,
  NAME_MAX_LENGTH,
  removeKey,
  sanitizeCaptchaInput,
  sanitizeEmailCharacters,
  sanitizeNameInput,
  sanitizePhoneDigits,
} from "@/utils/helpers";
import { drawCaptcha } from "@/utils/drawCaptcha";
import useCountryData, {
  AllCountryData,
  CountryData,
} from "@/hooks/useCountryData";
import { InputFields } from "@/data/Inputs";
import useOutsideClick from "@/hooks/useOutsideClick";
import { useLangCode } from "@/providers/LangCodeProvider";
import ImageComp from "../../defaults/ImageComp";
import LoaderV6 from "../../loader/LoaderV6";
import Btn from "../../Btn";
import { CheckCircle2, ChevronDown, Lock, RefreshCw, Send, X } from "lucide-react";
import React, {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { SetState } from "@/types";

// ── Config ───────────────────────────────────────────────────────────────────
// Everything that changes between popup *variants* lives here, so a new variant
// is a ~10-line preset (see ./configs.tsx) rather than a new component.
export interface PopupFormV2Config {
  /** Prefix for the <form id> — used by Freshworks' DOM scrape + GTM selectors. */
  formIdPrefix: string;
  /**
   * 2026-08-25 — FULL form-id BASE, verbatim, bypassing the
   * `${formIdPrefix}-${resourceCategory}` join below. `-v2` is still appended,
   * so passing "mcr-report-request-sample-form" renders
   * id="mcr-report-request-sample-form-v2" — byte-identical to what
   * FormV2.tsx renders from `additionalData.formId` on the request-sample
   * PAGE this popup replaced.
   *
   * WHY: Freshworks scrapes the form by its DOM id. When a CTA that used to
   * navigate to that page now opens this popup instead, the id (like every
   * other FW input — user spec 2026-08-25) must not change, or the lead
   * arrives against a form the CRM doesn't recognise. Omitted → the join is
   * used, unchanged.
   */
  formId?: string;
  /** Left-hand badge inside the gradient header bar (EMR shows a PDF badge). */
  headerIcon?: ReactNode;
  /** CSS background for the header bar. Kept as a raw string so presets can
   *  hand over any gradient without needing a Tailwind arbitrary-value class. */
  headerGradient: string;
  /** Bold white line in the header — the report / product NAME on its own. */
  title: string;
  /**
   * 2026-08-25 — trailing words appended to `title` to form the heading the
   * page itself uses: "Price Trends" → "Sugar Price Trends", or the PCR API's
   * `HeadingForProductionCost`. Kept as a SECOND prop rather than pre-joined by
   * the caller so the two halves can be styled apart later. Empty = name only.
   */
  titleSuffix?: string;
  /** Lighter line under the heading, e.g. "Download Free Sample". */
  subtitle: string;
  /**
   * Prefix for the hidden `cf_query_type` CRM field, joined with
   * `resourceCategory` as `"<prefix> - <category>"`. Used unless `queryType`
   * below overrides the whole value.
   */
  queryTypePrefix: string;
  /**
   * 2026-08-25 — FULL `cf_query_type` value, verbatim, bypassing the
   * prefix + category join above.
   *
   * WHY: this popup is now opened from CTAs that used to navigate to a
   * request-sample PAGE, and those pages' forms send a query type that the
   * join can't reproduce — the PCR report page sends
   * "Request Sample - Production Cost Report" while its resourceCategory is
   * "PCR Report", and the price-trend page sends a bare "Price Trend Product"
   * with no prefix at all. The CRM value must not change just because the lead
   * now comes from a popup (user spec 2026-08-25), so callers pass the exact
   * string the old form sent. Omitted → the join is used, unchanged.
   */
  queryType?: string;
  /** Submit button label. Rendered uppercase by the button class. */
  submitText?: string;
  /**
   * 2026-08-26 — CSS background for the SUBMIT button, so each popup variant
   * keeps the accent gradient it had before the v2 migration (the three legacy
   * popups each had their own; see ./configs.tsx). Raw string for the same
   * reason as `headerGradient`. Omitted → the solid `bg-blue-1` fallback below.
   */
  submitGradient?: string;
  /** Trust line under the submit button. Pass "" to hide it entirely. */
  secureNote?: string;
  /**
   * 2026-11-05 — show an OPTIONAL Designation input (sent as `JobTitle`) between
   * Company and Message. On only for the Request Sample presets (price-trend
   * "Download Free Sample" + the MCR/PCR banner popups); the three legacy
   * popups leave it off, so their payload stays byte-identical.
   */
  showDesignation?: boolean;
}

export interface PopupFormV2Props {
  ProductId?: string;
  ReportId?: string;
  resourceName?: string;
  resourceCategory?: string;
  apiEndPoint?: string;
  /** `forceClose` skips the parent's "discard changes?" confirmation, if any. */
  closeForm?: (forceClose?: boolean) => void;
  /** Lets a parent shell know whether to warn before closing. */
  onFormDataChange?: (hasFilledFields: boolean) => void;
  config: PopupFormV2Config;
}

// Shared input chrome — declared once so every field (and the thank-you view's
// email field) stays pixel-identical.
const INPUT_CLASS =
  "pv-input w-full rounded-lg border border-gray-5 bg-white px-4 py-2.5 text-sm text-black-1 placeholder:text-gray-400 outline-none transition focus:border-purple-1 focus:ring-1 focus:ring-purple-1";
const LABEL_CLASS =
  "pv-label block text-sm font-medium text-black-1 mb-1.5";

// Splits "Full Name" into first/last for the hidden Freshworks mirrors.
// Mirrored verbatim from ../PopupForm.tsx so both surfaces agree on the split:
//   0 words → {first:"",last:""}
//   1 word  → {first:word,last:""}
//   2 words → {first:w0,last:w1}
//   3+ words → last word = last, all preceding = first
function splitFullName(full: string): { first: string; last: string } {
  const parts = (full || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  const last = parts[parts.length - 1];
  const first = parts.slice(0, -1).join(" ");
  return { first, last };
}

// ── Submit-response parsing ──────────────────────────────────────────────────
// Every request-sample endpoint (MCR / PCR report / PCR product / price trend)
// returns the same three fields on a successful submit, so this parser is shared
// by all future variants of this popup. Measured shape (dev API, 2026-08-25):
//   { statusCode: 200,
//     message: "Report Enquiry submitted successfully",
//     showCorporateStep: true,                 ← TOP LEVEL, real boolean
//     data: { RequestSampleId: "35251", TypeId: null, ... } }
// TypeId is 1-3 on the MCR / PCR forms and null on price trend.
interface RequestSampleResponse {
  showCorporateStep?: boolean | string;
  RequestSampleId?: string | number;
  TypeId?: string | number | null;
  data?: {
    showCorporateStep?: boolean | string;
    RequestSampleId?: string | number;
    TypeId?: string | number | null;
  } | null;
}

/**
 * Reads showCorporateStep / RequestSampleId / TypeId out of a submit response.
 * Deliberately tolerant: it accepts the values at the top level OR nested under
 * `data`, and accepts showCorporateStep as a real boolean or the string
 * "true"/"false", so a backend shape tweak degrades to the safe path (no
 * corporate step) instead of throwing.
 */
function parseRequestSampleResponse(response: unknown): {
  showCorporateStep: boolean;
  requestSampleId: string;
  typeId: string | null;
} {
  const res = (response || {}) as RequestSampleResponse;
  const nested = res.data || {};

  const rawStep = res.showCorporateStep ?? nested.showCorporateStep;
  const rawId = nested.RequestSampleId ?? res.RequestSampleId;
  const rawTypeId = nested.TypeId ?? res.TypeId;

  return {
    showCorporateStep: rawStep === true || rawStep === "true",
    requestSampleId:
      rawId === undefined || rawId === null ? "" : String(rawId),
    // null is meaningful here (price trend) — keep it null rather than "".
    typeId:
      rawTypeId === undefined || rawTypeId === null ? null : String(rawTypeId),
  };
}

// Copy for the corporate-email step. Kept as constants so the other three popups
// reuse the exact same wording when they migrate to this component.
const CORPORATE_STEP_HEADING =
  "For a faster response, kindly use your business email.";
const CORPORATE_STEP_SUCCESS = "We have received your request successfully.";
const CORPORATE_STEP_GENERIC_ALERT =
  "Generic email addresses are not accepted. Please enter your corporate email address.";
const CORPORATE_STEP_SAME_EMAIL_ALERT =
  "This is the same email address you already provided. Please enter your corporate email address.";

/**
 * 2026-08-25 — TypeId the amend endpoint expects for a PRICE TREND lead.
 *
 * The submit response carries TypeId "1"-"3" for the MCR / PCR report / PCR
 * product forms, but **null** for price trend — that form's own endpoint has no
 * type to report. The amend endpoint still needs to know which table the
 * RequestSampleId lives in, and price trend is 4 there, so null is translated
 * to "4" on the way out rather than forwarded as-is.
 */
const PRICE_TREND_TYPE_ID = "4";

// ── Country code selector ────────────────────────────────────────────────────
// Local, EMR-shaped dial-code picker: a grey pill attached to the LEFT edge of
// the phone input. Deliberately NOT the shared CommonPhoneInput (see the file
// header for why). It consumes the exact same `useCountryData()` state the
// shared input does, so geo-IP auto-select + the Country mirror keep working.
function CountryCodeSelect({
  allCountryData,
  selectedCountryCode,
  setSelectedCountryCode,
  setSelectedCountryData,
}: {
  allCountryData: AllCountryData;
  selectedCountryCode: string;
  setSelectedCountryCode: SetState<string>;
  setSelectedCountryData: SetState<CountryData | null>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  // 2026-08-25 feedback — the search box must take focus the moment the dial-code
  // list opens, so the user can type a country straight away instead of having to
  // click into the field first.
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useOutsideClick(containerRef, () => {
    setIsOpen(false);
    setQuery("");
  });

  // Focus AFTER the open render commits (the input only exists while isOpen).
  // A ref+effect rather than the `autoFocus` attribute: autoFocus is flagged by
  // jsx-a11y and also fires before the dropdown's own layout settles.
  useEffect(() => {
    if (isOpen) searchInputRef.current?.focus();
  }, [isOpen]);

  const filtered = allCountryData.filter(
    (country) =>
      country.name.toLowerCase().includes(query.toLowerCase()) ||
      country.dialCode.includes(query) ||
      country.dialCodePlus.includes(query),
  );

  function handleSelect(dialCodePlus: string, iso2: string) {
    setSelectedCountryCode(dialCodePlus);
    setSelectedCountryData(
      allCountryData.find((country) => country.iso2 === iso2) || null,
    );
    setIsOpen(false);
    setQuery("");
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <Btn
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setQuery("");
        }}
        // a11y: the visible text is just "+91", so spell out what it controls.
        aria-label="Select country dial code"
        aria-expanded={isOpen}
        pressScale={0.97}
        className="pv-dial flex h-full cursor-pointer items-center gap-1 rounded-l-lg border border-r-0 border-gray-5 bg-gray-0 px-3 py-2.5 text-sm text-black-1"
      >
        <span>{selectedCountryCode}</span>
        <ChevronDown size={14} className="text-black-2" />
      </Btn>

      {isOpen && (
        <div className="absolute left-0 top-full z-20 mt-1 max-h-60 w-64 overflow-auto rounded-md border border-gray-5 bg-white shadow-md">
          <div className="sticky top-0 bg-white p-2">
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for a country"
              className="w-full rounded-md border border-gray-5 p-1 pl-2 text-sm outline-none"
            />
          </div>
          {isArrayValidAndNotEmpty(filtered) ? (
            filtered.map((country, index) => (
              <Btn
                type="button"
                key={`${country.iso2}-${index}`}
                onClick={() => handleSelect(country.dialCodePlus, country.iso2)}
                pressScale={0.98}
                className="flex w-full cursor-pointer items-center gap-2 p-2 text-sm hover:bg-gray-2"
              >
                <ImageComp
                  src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${country.iso2.toLowerCase()}.svg`}
                  alt={country.name || ""}
                  width={20}
                  height={15}
                  style={{ width: "20px", height: "15px", marginRight: "8px" }}
                />
                <span className="truncate">{country.name}</span>
                <span className="ml-auto text-black-2">
                  {country.dialCodePlus}
                </span>
              </Btn>
            ))
          ) : (
            <div className="p-2 text-sm text-black-2">No Country Code Found</div>
          )}
        </div>
      )}
    </div>
  );
}

function PopupFormV2({
  ProductId = "",
  ReportId = "",
  resourceName = "",
  resourceCategory = "",
  apiEndPoint = "",
  closeForm,
  onFormDataChange,
  config,
}: PopupFormV2Props) {
  // ───────────────────────────────────────────────────────────────────────
  // 2026-08-26 — one resolved query-type value, used TWICE.
  //
  // It has always fed the hidden `cf_query_type` input (Freshworks). It now
  // ALSO goes into the backend payload as `query_from_type` (see the submit
  // handler below), matching what FormProviderV2 does for the page forms.
  // Computed once here so the two can never drift apart — previously the
  // fallback join was written inline on the input.
  // ───────────────────────────────────────────────────────────────────────
  const resolvedQueryType = useMemo(
    () =>
      config.queryType ||
      `${config.queryTypePrefix} - ${resourceCategory || ""}`,
    [config.queryType, config.queryTypePrefix, resourceCategory],
  );

  // 2026-10-12 — SEO team ask (Ritesh Jha): identify localized-page leads in
  // the admin inquiries list. Same mechanism as FormProviderV2 (see
  // resolveQueryLanguage) — this popup posts its own apiBody independently of
  // FormProviderV2, so it needs the same wiring rather than inheriting it.
  // 2026-10-13: now the language CODE under `language_code` (backend spec); was resolveQueryLanguage(pathname) -> `query_language` display name.
  const queryLanguage = useLangCode(); // localized tree context ("" on EN); was pathname parsing

  // Field set mirrors the EMR modal exactly: Name, Business Email, Phone,
  // Company, Any Additional Requirements, Captcha. `Country` is hidden and
  // auto-derived from the dial-code picker (same contract as ../PopupForm.tsx).
  const initialFormData = useMemo(
    () => ({
      fullName: "",
      firstName: "",
      lastName: "",
      Email: "",
      Country: "",
      MobileNumber: "",
      CompanyName: "",
      JobTitle: "",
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

  // ── Thank-you / corporate-email step state ─────────────────────────────────
  // OLD (pre-2026-08-25, preserved per repo rule "never delete old code"): the
  // thank-you view always offered an "update email" box and the update re-posted
  // the whole accepted payload to the SAME submit endpoint with an
  // `IsEmailUpdate:"true"` marker, because no amend endpoint existed. A real one
  // now does (form/request-sample/email-update), so the payload no longer needs
  // to be retained:
  //   const [submittedPayload, setSubmittedPayload] = useState<Record<
  //     string,
  //     string
  //   > | null>(null);
  //   const [updateEmailError, setUpdateEmailError] = useState("");
  //   const [emailUpdated, setEmailUpdated] = useState(false);

  /**
   * Drives WHICH thank-you view is shown, straight off the submit response's
   * top-level `showCorporateStep`:
   *   false → the email is corporate → plain "Thank you!" view.
   *   true  → the email is personal/generic → the "use your business email"
   *           step with an editable email + Update Email button.
   */
  const [showCorporateStep, setShowCorporateStep] = useState(false);

  /**
   * Identifies the lead the corporate-email step amends. Both values come from
   * the submit response (`data.RequestSampleId` + `data.TypeId`) and are echoed
   * back verbatim — TypeId is 1-3 for the MCR / PCR report / PCR product forms
   * and null for price trend, and the backend uses it to pick the right table.
   */
  const [leadRef, setLeadRef] = useState<{
    requestSampleId: string;
    typeId: string | null;
  } | null>(null);

  /** The address currently on the lead — used to detect a same-email re-submit. */
  const [emailOnRecord, setEmailOnRecord] = useState("");
  const [updateEmail, setUpdateEmail] = useState("");
  /** Red "Alert!" line UNDER the input. */
  const [updateEmailAlert, setUpdateEmailAlert] = useState("");
  /** Green "Success!" line ABOVE the input. */
  const [updateEmailSuccess, setUpdateEmailSuccess] = useState("");
  const [updatingEmail, setUpdatingEmail] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const {
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    selectedCountryData,
    setSelectedCountryData,
  } = useCountryData(true);

  useEffect(() => {
    setCaptcha(captchaToken);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Country is hidden but still submitted. Mirror selectedCountryData (driven by
  // the dial-code dropdown / geo-IP auto-select) into formData.Country.
  useEffect(() => {
    const countryName = selectedCountryData?.name || "";
    if (countryName && formData.Country !== countryName) {
      setFormData((prev) => ({ ...prev, Country: countryName }));
    }
  }, [selectedCountryData, formData.Country]);

  useEffect(() => {
    if (captcha) drawCaptcha(captcha, canvasRef);
  }, [captcha]);

  // Tell the parent shell whether any field is dirty (drives a discard-changes
  // confirmation, if the shell has one). Suppressed once submitting/submitted so
  // the auto-derived Country doesn't make the thank-you view look "dirty".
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

    if (!formData.fullName.trim()) errors.fullName = "Name is required.";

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

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData]);

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const key = event.target.dataset?.field || event.target.name;
      // Derive the hidden firstName / lastName Freshworks mirrors from fullName.
      if (key === "fullName") {
        // A person's name never legitimately contains a digit or a symbol
        // like @/#/* — filter those at the keystroke rather than only
        // rejecting on submit. Unicode-aware, so real names in any script,
        // hyphenated names, and names with apostrophes all still work.
        const value = sanitizeNameInput(event.target.value);
        const { first, last } = splitFullName(value);
        setFormData((prev) => ({
          ...prev,
          fullName: value,
          firstName: first,
          lastName: last,
        }));
        return;
      }
      setFormData((prev) => ({ ...prev, [key]: event.target.value }));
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

      // Submit-time Country guarantee: geo-IP auto-select doesn't fire
      // countrychange, so selectedCountryData can still be null here. Fall back
      // to a dial-code lookup so the CRM always receives a Country.
      const resolvedCountry =
        formData.Country ||
        selectedCountryData?.name ||
        allCountryData.find((c) => c.dialCodePlus === effectiveCountryCode)
          ?.name ||
        "";

      // Local-only keys (captcha + the name mirrors) are stripped; `Name` is the
      // field the backend actually expects.
      // 2026-11-05 — `JobTitle` (Designation) only rides along on popups that
      // show the field (config.showDesignation); elsewhere it is stripped so the
      // legacy popups' payload is unchanged.
      const baseFormData = config.showDesignation
        ? formData
        : removeKey(formData, "JobTitle");
      const body = {
        ...removeKey(
          removeKey(
            removeKey(removeKey(baseFormData, "captcha"), "firstName"),
            "lastName",
          ),
          "fullName",
        ),
        Name: formData.fullName,
        Country: resolvedCountry,
        MobileNumber: `${effectiveCountryCode} ${formData.MobileNumber}`,
      };
      // 2026-08-26 — `query_from_type` carries the same value as the hidden
      // `cf_query_type` CRM input, so the backend can attribute the lead to
      // the popup it came from (user spec). Always present here: every preset
      // in ./configs.tsx sets a `queryTypePrefix`, so `resolvedQueryType` is
      // never blank.
      //
      // OLD (preserved per repo rule "never delete old code"):
      //   const apiBody =
      //     ProductId !== ""
      //       ? { ...body, ProductId }
      //       : ReportId !== ""
      //         ? { ...body, ReportId }
      //         : { ...body };
      const bodyWithQueryType = { ...body, query_from_type: resolvedQueryType };
      // Separate key, not appended to query_from_type — user spec 2026-10-12.
      const bodyWithQueryLanguage = queryLanguage
        ? { ...bodyWithQueryType, language_code: queryLanguage }
        : bodyWithQueryType;
      const apiBody =
        ProductId !== ""
          ? { ...bodyWithQueryLanguage, ProductId }
          : ReportId !== ""
            ? { ...bodyWithQueryLanguage, ReportId }
            : { ...bodyWithQueryLanguage };

      try {
        if (apiEndPoint === "") throw new Error("No End Point");
        // OLD (pre-2026-08-25): the response was discarded and the thank-you view
        // always offered the update-email box.
        //   await fetchQuickFormAPI(apiEndPoint, apiBody);
        //   setSubmittedPayload(apiBody as Record<string, string>);
        const response = await fetchQuickFormAPI(apiEndPoint, apiBody);
        handleNotify({
          type: "success",
          message: "Form submitted successfully!",
        });

        // The response decides which thank-you view appears:
        //   showCorporateStep true  → personal email → ask for a business one.
        //   showCorporateStep false → corporate email → plain thank-you.
        const parsed = parseRequestSampleResponse(response);
        setLeadRef(
          parsed.requestSampleId
            ? {
                requestSampleId: parsed.requestSampleId,
                typeId: parsed.typeId,
              }
            : null,
        );
        // Guard: without a RequestSampleId the amend call has nothing to target,
        // so fall back to the plain thank-you rather than showing a step that
        // can only fail.
        setShowCorporateStep(
          parsed.showCorporateStep && !!parsed.requestSampleId,
        );
        // Seed the step with the address just submitted, and remember it so a
        // re-submit of the SAME address is caught client-side (case 1) — the
        // backend accepts it silently rather than reporting it.
        setEmailOnRecord(formData.Email.trim());
        setUpdateEmail(formData.Email);
        setUpdateEmailAlert("");
        setUpdateEmailSuccess("");
        setFormData(initialFormData);
        setSubmitted(true);
        // ─── GTM TRACKING ──────────────────────────────────────────────────
        // Paste the GTM event code here when received. Available at this point:
        // config.queryTypePrefix, resourceName, resourceCategory, ProductId,
        // ReportId, resolvedCountry, apiBody.Email
        // ───────────────────────────────────────────────────────────────────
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
      config.showDesignation,
      captcha,
      selectedCountryCode,
      ProductId,
      ReportId,
      apiEndPoint,
      // 2026-08-26 — added with the `query_from_type` payload key.
      resolvedQueryType,
      // 2026-10-12 — added with the `query_language` payload key.
      queryLanguage,
      validate,
      initialFormData,
      selectedCountryData?.dialCodePlus,
      selectedCountryData?.name,
      allCountryData,
    ],
  );

  // ── "Update Email" (corporate-email step) ──────────────────────────────────
  // OLD (pre-2026-08-25, preserved per repo rule "never delete old code"): with
  // no amend endpoint available, this re-posted the whole accepted payload to the
  // SUBMIT endpoint with the new address plus an `IsEmailUpdate:"true"` marker
  // and relied on the CRM to dedupe. That created a second lead row per update.
  //   const handleUpdateEmail = useCallback(
  //     async (event: React.FormEvent) => {
  //       ...
  //       await fetchQuickFormAPI(apiEndPoint, {
  //         ...submittedPayload,
  //         Email: nextEmail,
  //         IsEmailUpdate: "true",
  //       });
  //       setEmailUpdated(true);
  //       ...
  //     },
  //     [updateEmail, submittedPayload, apiEndPoint],
  //   );
  //
  // NOW: posts to the dedicated amend endpoint (`emailupdate` →
  // form/request-sample/email-update), which patches the existing lead in place
  // and tells us whether the new address is personal or corporate. Note the body
  // key is `ReportId` but the VALUE is the RequestSampleId — that is the
  // backend's contract, not a mix-up.
  //
  // Three outcomes, per the 2026-08-25 feedback:
  //   1. same address re-entered → red alert only (caught locally; the API
  //      accepts a repeat silently, so it cannot report this case itself).
  //   2. another personal/generic address → green success ABOVE the input AND a
  //      red alert BELOW it; the step stays open so they can try again.
  //   3. a corporate address → drop the step, show the plain thank-you.
  const handleUpdateEmail = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      const nextEmail = updateEmail.trim();

      // — Local validation. Clears any earlier success line so a rejected
      //   attempt never reads as though it went through.
      if (!nextEmail) {
        setUpdateEmailSuccess("");
        setUpdateEmailAlert("Email is required.");
        return;
      }
      if (!EMAIL_PATTERN.test(nextEmail)) {
        setUpdateEmailSuccess("");
        setUpdateEmailAlert("Please enter a valid email address.");
        return;
      }

      // — Case 1: the address already on the lead.
      if (nextEmail.toLowerCase() === emailOnRecord.trim().toLowerCase()) {
        setUpdateEmailSuccess("");
        setUpdateEmailAlert(CORPORATE_STEP_SAME_EMAIL_ALERT);
        return;
      }

      // Nothing to target (submit succeeded but returned no RequestSampleId) —
      // close the step out to the plain thank-you rather than firing a request
      // that cannot land anywhere.
      if (!leadRef) {
        setShowCorporateStep(false);
        return;
      }

      setUpdateEmailAlert("");
      setUpdatingEmail(true);
      try {
        const response = await fetchQuickFormAPI("emailupdate", {
          // Backend contract: `ReportId` carries the RequestSampleId.
          ReportId: leadRef.requestSampleId,
          company_email: nextEmail,
          // "1"-"3" echoed verbatim from the submit response (MCR / PCR report /
          // PCR product). Price trend reports null there, so it is sent as "4" —
          // see PRICE_TREND_TYPE_ID.
          //
          // OLD (pre-2026-08-25, preserved per repo rule "never delete old
          // code") — forwarded the null straight through:
          //   TypeId: leadRef.typeId,
          TypeId: leadRef.typeId ?? PRICE_TREND_TYPE_ID,
        });

        // The amend always succeeds; `isPersonalEmail` is what decides the view.
        const raw = (response || {}) as {
          isPersonalEmail?: boolean | string;
          data?: { isPersonalEmail?: boolean | string } | null;
        };
        const flag = raw.isPersonalEmail ?? raw.data?.isPersonalEmail;
        const isPersonalEmail = flag === true || flag === "true";

        // The address is on the lead either way, so record it — that's what
        // makes a repeat of it fall into case 1 on the next attempt.
        setEmailOnRecord(nextEmail);

        if (isPersonalEmail) {
          // — Case 2: saved, but still not a corporate address.
          setUpdateEmailSuccess(CORPORATE_STEP_SUCCESS);
          setUpdateEmailAlert(CORPORATE_STEP_GENERIC_ALERT);
        } else {
          // — Case 3: corporate address accepted → plain thank-you.
          setUpdateEmailSuccess("");
          setUpdateEmailAlert("");
          setShowCorporateStep(false);
          handleNotify({
            type: "success",
            message: "Email updated successfully!",
          });
        }
      } catch (err) {
        setUpdateEmailSuccess("");
        setUpdateEmailAlert(
          err instanceof Error && err.message
            ? err.message
            : "Could not update the email. Please try again.",
        );
        console.log(err);
      } finally {
        setUpdatingEmail(false);
      }
    },
    [updateEmail, emailOnRecord, leadRef],
  );

  // ── Header bar (shared by the form view and the thank-you view) ────────────
  // Heading = name + trailing suffix (2026-08-25). They arrive as two separate
  // config props precisely so this is the ONLY place that decides how they read
  // together.
  //
  // 2026-08-26 — the heading is now ALWAYS ONE LINE, at every viewport, and
  // overflow is ellipsised rather than wrapped (user spec). The two halves are
  // NOT concatenated any more, because the name must survive the truncation and
  // only the suffix may be cut:
  //
  //   "Raw Sugar Manufacturing Plant Project Report Price Trends"
  //    └─ name, kept ─────────────────────────────┘ └─ suffix, may ellipsis ─┘
  //
  // HOW: the name is `shrink-0` — flexbox may NEVER take a pixel off it — while
  // the suffix is the only shrinkable item, so it absorbs the whole overflow
  // and ellipsises on its own. `max-w-full` is what still lets the NAME
  // truncate in the one case where cutting it is unavoidable: a name longer
  // than the entire row (the suffix is already at zero by then). `min-w-0` on
  // the suffix is what allows it to shrink below its text width at all;
  // without it `truncate` never engages.
  //
  // A shrink FACTOR split (name 1 / suffix 999) was tried first and is wrong:
  // proportional shrinking still hands the name ~1/1000th of the deficit, and a
  // sub-pixel shortfall (85.57px of an 86px word) is enough for the browser to
  // draw the ellipsis and drop three or four characters — "Raw Sug…" while the
  // suffix still had 50px of slack left to give.
  //
  // OLD (pre-2026-08-26, preserved per repo rule "never delete old code") —
  // single joined string that wrapped to 2-3 lines on narrow cards:
  //   const headingText = `${config.title} ${config.titleSuffix || ""}`.trim();
  //   <p className="pv-title font-heading text-base font-bold leading-snug text-white md:text-lg">
  //     {headingText}
  //   </p>
  const headingSuffix = config.titleSuffix?.trim() || "";
  const header = (
    <div
      style={{ background: config.headerGradient }}
      className="pv-header relative flex items-center gap-3 px-5 py-4"
    >
      {config.headerIcon ? (
        <span className="pv-icon shrink-0">{config.headerIcon}</span>
      ) : null}
      <div className="min-w-0 pr-8">
        {/* `title` attribute so the full heading is still readable on hover /
            to a screen reader when the suffix is visually cut off. */}
        <p
          className="pv-title flex min-w-0 items-baseline gap-[0.3em] font-heading text-base font-bold leading-snug text-white md:text-lg"
          title={`${config.title} ${headingSuffix}`.trim()}
        >
          {/* Never shrinks; capped at the row width so an over-long name on
              its own still ellipsises instead of overflowing the card. */}
          <span className="pv-title-name max-w-full shrink-0 truncate">
            {config.title}
          </span>
          {/* The only shrinkable half — absorbs all of the overflow itself. */}
          {!!headingSuffix && (
            <span className="pv-title-suffix min-w-0 shrink truncate">
              {headingSuffix}
            </span>
          )}
        </p>
        <p className="pv-subtitle mt-0.5 text-xs text-white/85 md:text-sm">
          {config.subtitle}
        </p>
      </div>
      <Btn
        type="button"
        // 2026-08-25 — NO forceClose here. The shell decides: PopupModalV2
        // ignores the flag and just closes, while RenderPopUp (../index.tsx)
        // uses its absence to raise its "Discard changes?" dialog when fields
        // are dirty. The thank-you Close buttons below still force, since there
        // is nothing left to discard at that point.
        //
        // OLD (preserved per repo rule "never delete old code"):
        //   onClick={() => closeForm?.(true)}
        onClick={() => closeForm?.()}
        aria-label="Close form"
        pressScale={0.9}
        className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
      >
        <X size={18} className="text-white" />
      </Btn>
    </div>
  );

  // ── Corporate-email step ───────────────────────────────────────────────────
  // Shown INSTEAD of the plain thank-you when the submit response came back with
  // showCorporateStep === true (the address the user gave is a personal/generic
  // one). It stays on screen until either a corporate address is accepted or the
  // user closes the popup — the request itself is already saved, so dismissing
  // it loses nothing.
  if (submitted && showCorporateStep) {
    return (
      <div className="pr-popup-v2 w-full overflow-hidden rounded-2xl bg-white shadow-2xl">
        {header}
        <div className="pv-thanks flex flex-col items-center gap-3 px-5 py-6 text-center md:px-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-2/10">
            <CheckCircle2 className="text-green-2" size={34} />
          </div>
          <h2 className="font-heading text-lg font-semibold text-black-1 md:text-xl">
            {CORPORATE_STEP_HEADING}
          </h2>

          {/* Case 2 — green confirmation ABOVE the input: the address WAS saved,
              it just isn't a corporate one. */}
          {!!updateEmailSuccess && (
            <p className="text-sm text-black-2">
              <span className="font-semibold text-green-2">Success!</span>{" "}
              {updateEmailSuccess}
            </p>
          )}

          <form onSubmit={handleUpdateEmail} className="w-full text-left">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label
                htmlFor="update-email"
                className={`${LABEL_CLASS} mb-0 shrink-0`}
              >
                {InputFields.businessEmail.label}
                <span className="text-red-500"> *</span>
              </label>
              <input
                type="email"
                id="update-email"
                name="UpdateEmail"
                placeholder={InputFields.businessEmail.placeholder}
                className={INPUT_CLASS}
                value={updateEmail}
                onChange={(event) => {
                  // Strips whitespace AND any character an email can never
                  // legitimately contain, same as the main Email field above.
                  setUpdateEmail(sanitizeEmailCharacters(event.target.value));
                  // Clear the alert as soon as they start correcting it, but keep
                  // the success line — that one describes the saved request, not
                  // this attempt.
                  if (updateEmailAlert) setUpdateEmailAlert("");
                }}
                maxLength={EMAIL_MAX_LENGTH}
              />
              <Btn
                type="submit"
                disabled={updatingEmail}
                pressScale={0.97}
                className={`shrink-0 cursor-pointer rounded-lg bg-blue-1 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 ${
                  updatingEmail
                    ? "pointer-events-none animate-pulse cursor-not-allowed"
                    : ""
                } disabled:opacity-55`}
              >
                {updatingEmail ? "Updating..." : "Update Email"}
              </Btn>
            </div>

            {/* Cases 1 & 2 — red alert BELOW the input. */}
            {!!updateEmailAlert && (
              <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                <span className="font-semibold">Alert!</span> {updateEmailAlert}
              </p>
            )}
          </form>

          <Btn
            type="button"
            onClick={() => closeForm?.(true)}
            pressScale={0.97}
            className="mt-1 cursor-pointer text-sm font-medium text-purple-1 underline-offset-2 hover:underline"
          >
            Close
          </Btn>
        </div>
      </div>
    );
  }

  // ── Plain thank-you view ───────────────────────────────────────────────────
  // Reached when the submitted address was already corporate
  // (showCorporateStep === false), or once a corporate address is accepted in
  // the step above (case 3).
  if (submitted) {
    return (
      <div className="pr-popup-v2 w-full overflow-hidden rounded-2xl bg-white shadow-2xl">
        {header}
        <div className="pv-thanks flex flex-col items-center gap-3 px-5 py-6 text-center md:px-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-2/10">
            <CheckCircle2 className="text-green-2" size={34} />
          </div>
          <h2 className="font-heading text-xl font-semibold text-black-1 md:text-2xl">
            Thank you!
          </h2>
          <p className="max-w-sm text-sm text-black-2">
            Your request has been submitted successfully. Our team will get back
            to you shortly.
          </p>

          <Btn
            type="button"
            onClick={() => closeForm?.(true)}
            pressScale={0.97}
            className="mt-1 cursor-pointer text-sm font-medium text-purple-1 underline-offset-2 hover:underline"
          >
            Close
          </Btn>
        </div>
      </div>
    );
  }

  // ── Form view ──────────────────────────────────────────────────────────────
  return (
    <div className="pr-popup-v2 w-full overflow-hidden rounded-2xl bg-white shadow-2xl">
      {header}

      <form
        // 2026-08-25 — `config.formId` wins when a preset needs to reproduce a
        // specific page form's id exactly (see PopupFormV2Config.formId).
        // OLD (preserved per repo rule "never delete old code") — the derived
        // id, still used by every preset that sets no override:
        //   id={`${config.formIdPrefix}-${resourceCategory ? ... : ""}-form-v2`}
        id={
          config.formId
            ? `${config.formId}-v2`
            : `${config.formIdPrefix}-${resourceCategory ? resourceCategory.split(" ").join("-").toLowerCase() : ""}-form-v2`
        }
        data-fw-form="true"
        className="pv-form flex flex-col gap-4 px-5 py-5 md:px-6 md:py-6"
        onSubmit={handleSubmit}
        noValidate
      >
        {/* Name — visible; firstName / lastName below are hidden FW mirrors. */}
        <div className="relative">
          <label htmlFor="v2-fullName" className={LABEL_CLASS}>
            Name<span className="text-red-500"> *</span>
          </label>
          <input
            type="text"
            id="v2-fullName"
            name="fullName"
            placeholder="Enter your full name"
            className={INPUT_CLASS}
            value={formData.fullName}
            onChange={handleChange}
            maxLength={NAME_MAX_LENGTH}
          />
          {validationErrors.fullName && (
            <span className="absolute left-0 top-full text-xs text-red-500">
              {validationErrors.fullName}
            </span>
          )}
        </div>
        {/* Hidden Freshworks-only mirrors — FW's DOM scrape at submit reads these. */}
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

        {/* Business Email */}
        <div className="relative">
          <label htmlFor="v2-email" className={LABEL_CLASS}>
            {InputFields.businessEmail.label}
            <span className="text-red-500"> *</span>
          </label>
          <input
            type="email"
            id="v2-email"
            name="Email"
            placeholder={InputFields.businessEmail.placeholder}
            className={INPUT_CLASS}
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
            <span className="absolute left-0 top-full text-xs text-red-500">
              {validationErrors.Email}
            </span>
          )}
        </div>

        {/* Phone Number — grey dial-code pill attached to the left of the input. */}
        <div className="relative">
          <label htmlFor="v2-mobile" className={LABEL_CLASS}>
            {InputFields.phnNumber.label}
            <span className="text-red-500"> *</span>
          </label>
          <div className="flex items-stretch">
            <CountryCodeSelect
              allCountryData={allCountryData}
              selectedCountryCode={selectedCountryCode}
              setSelectedCountryCode={setSelectedCountryCode}
              setSelectedCountryData={setSelectedCountryData}
            />
            <input
              type="text"
              inputMode="numeric"
              id="v2-mobile"
              name="MobileNumber"
              placeholder={InputFields.phnNumber.placeholder}
              className={`${INPUT_CLASS} rounded-l-none`}
              value={formData.MobileNumber}
              onChange={(event) => {
                // Letters/symbols are never valid in a phone number in any
                // country — filter them at the keystroke. No length cap:
                // national numbers vary by country and that's left to
                // whatever validation the form already does.
                event.target.value = sanitizePhoneDigits(event.target.value);
                handleChange(event);
              }}
            />
          </div>
          {validationErrors.MobileNumber && (
            <span className="absolute left-0 top-full text-xs text-red-500">
              {validationErrors.MobileNumber}
            </span>
          )}
        </div>

        {/* Company Name */}
        <div className="relative">
          <label htmlFor="v2-company" className={LABEL_CLASS}>
            {InputFields.companyName.label}
            <span className="text-red-500"> *</span>
          </label>
          <input
            type="text"
            id="v2-company"
            name="CompanyName"
            placeholder={InputFields.companyName.placeholder}
            className={INPUT_CLASS}
            value={formData.CompanyName}
            onChange={handleChange}
            maxLength={COMPANY_NAME_MAX_LENGTH}
          />
          {validationErrors.CompanyName && (
            <span className="absolute left-0 top-full text-xs text-red-500">
              {validationErrors.CompanyName}
            </span>
          )}
        </div>

        {/* Designation — optional (2026-11-05), Request Sample popups only. */}
        {config.showDesignation && (
          <div className="relative">
            <label htmlFor="v2-designation" className={LABEL_CLASS}>
              {InputFields.designation.label}
            </label>
            <input
              type="text"
              id="v2-designation"
              name="JobTitle"
              placeholder={InputFields.designation.placeholder}
              className={INPUT_CLASS}
              value={formData.JobTitle}
              onChange={handleChange}
              maxLength={COMPANY_NAME_MAX_LENGTH}
            />
          </div>
        )}

        {/* Country: hidden, auto-derived from the dial-code picker above. Kept as
            a plain hidden input (not CommonCountryInput) because this component
            owns the country state directly and needs no extra picker effects. */}
        <input type="hidden" name="Country" value={formData.Country} readOnly />

        {/* Any Additional Requirements — optional, matches EMR. */}
        <div className="relative">
          <label htmlFor="v2-request" className={LABEL_CLASS}>
            {InputFields.message.label}
          </label>
          <textarea
            id="v2-request"
            name={InputFields.message.name}
            data-field="SpecificRequest"
            rows={3}
            placeholder="Tell us what you'd like to know..."
            className={`${INPUT_CLASS} pv-textarea resize-none`}
            value={formData.SpecificRequest}
            onChange={handleChange}
          />
        </div>

        {/* Captcha — canvas pill, then the input, then the refresh button. */}
        <div className="relative">
          <label htmlFor="v2-captcha" className={LABEL_CLASS}>
            Captcha<span className="text-red-500"> *</span>
          </label>
          <div className="flex items-stretch gap-2">
            <span className="flex shrink-0 select-none items-center justify-center rounded-lg border border-gray-5 bg-gray-2">
              {spin ? (
                <span
                  style={{
                    width: CAPTCHA_CANVAS_WIDTH,
                    height: CAPTCHA_CANVAS_HEIGHT,
                  }}
                  className="flex items-center justify-center"
                >
                  <LoaderV6 dotBG="bg-gray-6" />
                </span>
              ) : (
                <canvas
                  ref={canvasRef}
                  width={CAPTCHA_CANVAS_WIDTH}
                  height={CAPTCHA_CANVAS_HEIGHT}
                  className="pv-captcha rounded-lg"
                  role="img"
                  aria-label="Captcha image"
                />
              )}
            </span>
            <input
              id="v2-captcha"
              type="text"
              name="captcha"
              placeholder="Enter the digits"
              className={INPUT_CLASS}
              value={formData.captcha}
              onChange={(event) => {
                // Cap what can ever be typed to the real captcha's
                // charset/length instead of letting an obviously-wrong value
                // sit in the field until submit rejects it.
                event.target.value = sanitizeCaptchaInput(event.target.value);
                handleChange(event);
              }}
              maxLength={CAPTCHA_LENGTH}
            />
            <Btn
              type="button"
              // a11y: icon-only button — needs a discernible name.
              aria-label="Refresh CAPTCHA"
              title="Refresh CAPTCHA"
              pressScale={0.9}
              className="flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gray-5 bg-white px-3 text-blue-1 transition hover:bg-gray-1"
              onClick={() => handleCaptchaRefresh(500, setCaptcha, setSpin)}
            >
              <RefreshCw size={18} className={spin ? "animate-spin" : ""} />
            </Btn>
          </div>
        </div>

        {/* Hidden CRM fields — same contract as the legacy ../PopupForm.tsx. */}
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
          // 2026-08-25 — `config.queryType` wins when a preset must reproduce
          // a page form's exact CRM value (see PopupFormV2Config.queryType).
          // OLD (preserved per repo rule "never delete old code") — the join,
          // still used by every preset that sets no override:
          //   value={`${config.queryTypePrefix} - ${resourceCategory || ""}`}
          // 2026-08-26 — hoisted to `resolvedQueryType` above so the API body
          // sends the identical string as `query_from_type`.
          value={resolvedQueryType}
        />
        {!!resourceName && (
          <input
            type="hidden"
            id="cf_report_name"
            name="cf_report_name"
            value={resourceName}
          />
        )}
        {!!resourceCategory && (
          <input
            type="hidden"
            id="cf_report_segment"
            name="cf_report_segment"
            value={resourceCategory}
          />
        )}

        {/*
          2026-08-26 — the button is back to the per-variant GRADIENT + a Send
          glyph, matching the pre-v2 popups (../PopupForm.tsx rendered exactly
          this pair). `bg-blue-1` stays as the fallback for any preset that does
          not declare a gradient, so nothing breaks if one is added later.

          OLD (preserved per repo rule "never delete old code"):
            className={`pv-submit mt-1 w-full ... bg-blue-1 ...`}
            {submitting ? "Submitting..." : config.submitText || "Submit"}
        */}
        <Btn
          type="submit"
          disabled={submitting}
          pressScale={0.97}
          style={
            config.submitGradient
              ? { background: config.submitGradient }
              : undefined
          }
          className={`pv-submit mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg py-3.5 text-base font-bold uppercase tracking-wide text-white transition hover:opacity-90 ${
            config.submitGradient ? "" : "bg-blue-1"
          } ${
            submitting
              ? "pointer-events-none animate-pulse cursor-not-allowed"
              : ""
          } disabled:opacity-55`}
        >
          {/* Hidden while submitting so the label can't wrap on narrow cards. */}
          {!submitting && <Send size={18} />}
          {submitting ? "Submitting..." : config.submitText || "Submit"}
        </Btn>

        {/* Trust line. Pass config.secureNote = "" to suppress. */}
        {config.secureNote !== "" && (
          <p className="pv-note flex items-center justify-center gap-1.5 text-xs text-blue-1">
            <Lock size={12} />
            {config.secureNote ||
              "Your data is secure and never sold or shared."}
          </p>
        )}
      </form>
    </div>
  );
}

export default PopupFormV2;
