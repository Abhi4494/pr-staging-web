// context/FormContext.tsx
import useCountryData, {
  AllCountryData,
  CountryData,
} from "@/hooks/useCountryData";
import { OBJECT, SetState } from "@/types";
import React, { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "../type";
import {
  generateCaptchaToken,
  handleNotify,
  removeKey,
  sanitizeEmailCharacters,
  sanitizeNameInput,
  sanitizePhoneDigits,
} from "@/utils/helpers";
import { useLangCode } from "@/providers/LangCodeProvider";

// Default destination after a successful submit. Every multi-field form that
// goes through FormProviderV2 (contact-us, request-sample, subscribe, etc.)
// inherits this redirect. Purchase/checkout forms and 1–2 field forms (e.g. the
// newsletter) are self-contained and don't use this provider, so they're
// naturally excluded.
const THANK_YOU_ROUTE = "/thank-you";

type FormProviderProps = {
  // getFormFields?: SetState<Field[]>;
  additionalData?: Record<string, unknown>;
  getFormData?: SetState<Record<string, string>>;
  testing?: boolean;
  isFieldsForceUpdate?: boolean;
  children: React.ReactNode;
  isCountryDataNeeded?: boolean;
  fields: Field[];
  buttonText: string;
  apiEndpoint: string;
  clearAfterSubmit?: boolean;
  // Where to send the user after a successful submit. Defaults to the thank-you
  // page; pass redirectTo={null} to opt a specific form out of the redirect.
  redirectTo?: string | null;
  onSubmit?: (body: OBJECT, ...args: unknown[]) => Promise<unknown>; // Callback for success
  style?: {
    defaultGridClass?: string;
    gridCols?: number;
    gap?: number;
    submitErrorClass?: string;
    SubmitbuttonClass?: string;
  };
};

interface FormContextType extends Partial<FormProviderProps> {
  formData: Record<string, string>;
  validationErrors: Record<string, string>;
  setFormData: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    code?: string,
  ) => void;
  handleSubmit: (e: React.FormEvent) => void;
  validate: () => boolean;
  loading?: boolean;
  setLoading?: React.Dispatch<React.SetStateAction<boolean>>;
  showClearButton?: boolean;
  clearForm?: () => void;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  selectedCountryCode: string;
  setSelectedCountryCode: React.Dispatch<React.SetStateAction<string>>;
  allCountryData: AllCountryData;
  setAllCountryData: React.Dispatch<React.SetStateAction<AllCountryData>>;
  selectedCountryData: CountryData | null;
  setSelectedCountryData: React.Dispatch<
    React.SetStateAction<CountryData | null>
  >;
  captcha: string;
  handleCaptchaRefresh: (
    delay?: number,
    fn?: SetState<boolean> | undefined,
  ) => void;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProviderV2: React.FC<FormProviderProps> = ({
  getFormData,
  testing = false,
  isFieldsForceUpdate = false,
  children,
  isCountryDataNeeded,
  fields: apiFields,
  buttonText,
  apiEndpoint,
  onSubmit,
  clearAfterSubmit = true,
  redirectTo = THANK_YOU_ROUTE,
  style = { gridCols: 1, gap: 4, submitErrorClass: "", SubmitbuttonClass: "" },
  additionalData,
}) => {
  const router = useRouter();
  // 2026-10-13: lang code from the localized route tree's context ("" on EN) — replaces the pathname parsing (resolveLanguageCode).
  const queryLanguage = useLangCode();
  const {
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    setAllCountryData,
    selectedCountryData,
    setSelectedCountryData,
  } = useCountryData(isCountryDataNeeded);

  const defaultCaptchaField: Field = {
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
    parentClass: `captcha-default`,
    style: {
      inputClass: `border-0`,
      containerClass: `col-span-full`,
    },
  };

  // console.log(apiFields, "api");
  const captchaTypes = ["captcha", "captchaV2"];
  const hasCaptchaField = apiFields.some((f) => captchaTypes.includes(f.type));
  const fields: Field[] = hasCaptchaField
    ? apiFields
    : [...apiFields, defaultCaptchaField];

  const [formData, setFormData] = useState<Record<string, string>>(() => {
    const initial = fields.reduce(
      (acc, field) => ({ ...acc, [field.name]: field.value }),
      {} as Record<string, string>,
    );
    // Run `derive` callbacks once on init so that any pre-filled source fields
    // immediately populate their dependents (e.g. a pre-filled `full_name`
    // would seed `first_name` / `last_name`). For the common empty-init case
    // this is a no-op — derive("") returns "" anyway.
    fields.forEach((field) => {
      if (field.derive) {
        initial[field.name] = field.derive(initial);
      }
    });
    return initial;
  });

  const captchaToken = generateCaptchaToken();
  const [captcha, setCaptcha] = useState<string>(captchaToken);
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  const [error, setError] = useState<string | null>(null);
  const [showClearButton, setShowClearButton] = useState(false);

  const handleCaptchaRefresh = (
    delay: number = 500,
    fn?: SetState<boolean>,
  ) => {
    const captcha = generateCaptchaToken();
    fn?.(true);
    setTimeout(() => {
      setCaptcha(captcha);
      fn?.(false);
    }, delay);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const fieldType = fields.find((f) => f.name === name)?.type;
    setValidationErrors((prev) => removeKey(prev, name));
    // Filter obviously-invalid characters at the keystroke, per field type —
    // a person's name never contains a digit, an email never contains a
    // space or symbols outside its charset, a phone number never contains a
    // letter. maxLength (native HTML attribute, set per-field in each form's
    // config) handles length; this only handles character class.
    const nextValue =
      fieldType === "phone"
        ? sanitizePhoneDigits(value)
        : fieldType === "name"
          ? sanitizeNameInput(value)
          : fieldType === "email"
            ? sanitizeEmailCharacters(value)
            : value;
    setFormData((prev) => {
      const updated = { ...prev, [name]: nextValue };
      // After the user-driven change is merged, walk every field with a
      // `derive` callback and recompute its value from the latest formData.
      // This keeps dependent fields (e.g. hidden first_name / last_name
      // derived from a visible full_name) in lockstep as the user types, so
      // they hit the API + Freshworks DOM snapshot with the right values at
      // submit time. Derive functions must be pure / idempotent — running
      // them on every change is by design.
      fields.forEach((field) => {
        if (field.derive) {
          updated[field.name] = field.derive(updated);
        }
      });
      return updated;
    });
  };

  const validate = (): boolean => {
    // Perform validation logic here
    const errors: Record<string, string> = {};
    // Add your validation logic (similar to the one in the parent component)
    fields.forEach((field) => {
      // Skip validation entirely for invisible fields. Two cases:
      // (a) `type: "hidden"` — bare hidden primitive; the user can't see it,
      //     so error messages would be silent failures.
      // (b) `showField: false` — field is mounted (e.g. for auto-sync side
      //     effects) but its container is display: none; same reasoning.
      // Any `required` / `customValidator` / `pattern` declared on these
      // fields is treated as a no-op so authors can leave existing validator
      // wiring in place when they hide a field via `showField: false`.
      if (field.type === "hidden" || field.showField === false) return;

      const value = String(formData[field.name]);

      // // Check if required field is filled
      if (field.required && !value.trim()) {
        errors[field.name] = `${field.label} is required`;
      }
      // Check for custom validation function
      if (field.customValidator) {
        const error = field.customValidator(value);
        if (error) {
          errors[field.name] = error;
        }
      }
      // Check for pattern match (e.g., email, password regex)
      if (field.pattern && value && !new RegExp(field.pattern).test(value)) {
        errors[field.name] = `${field.label} is not valid`;
      }
    });

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };
  // Handle form clearing
  const handleClearForm = () => {
    setFormData(
      fields.reduce(
        (acc, field) => ({ ...acc, [field.name]: field.value }),
        {},
      ),
    );
    setShowClearButton(false); // Hide the "Clear Form" button after clearing
    setError(null);
    setValidationErrors({});
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Run validation before submitting
    if (!validate()) {
      return;
    }

    const effectiveCountryCode =
      selectedCountryCode || selectedCountryData?.dialCodePlus || "";

    if (!effectiveCountryCode) {
      handleNotify({
        type: "error",
        message: "Country Not Selected!!! Try Again.",
      });
      handleCaptchaRefresh();
      return;
    }

    if (captcha !== formData["captchaInput"] && !testing) {
      handleNotify({
        type: "error",
        message: "Invalid Captcha!!! Try Again.",
      });
      handleCaptchaRefresh();
      return;
    }

    const apiBody = fields.reduce((acc, field) => {
      // Skip captcha field
      if (field.type === "captcha") return acc;

      // 2026-05-29 — Skip fields without an `apiField`. These are
      // DOM-only fields that exist purely so an external scrape (e.g.
      // Freshworks reading the `cf_name` hidden input) can pick them up,
      // but they should NOT reach the backend API body. Without this guard
      // an apiField-less entry would write to `body["undefined"]` (the
      // string), polluting the request. See the cf_name field on the
      // SubscribeForm / PriceTrendForm / RequestSample forms for the
      // first consumer of this pattern.
      if (!field.apiField) return acc;

      if (field.countryCodeRequired && field.type === "phone") {
        return {
          ...acc,
          [field.apiField]: effectiveCountryCode + " " + formData[field.name],
        };
      } else {
        return { ...acc, [field.apiField]: formData[field.name] };
      }
    }, {});

    // ─────────────────────────────────────────────────────────────────────
    // 2026-08-26 — mirror `cf_query_type` into the BACKEND payload.
    //
    // Until now `additionalData.queryType` only reached Freshworks, via the
    // hidden `cf_query_type` input FormV2 renders (see ./FormV2.tsx). The
    // backend had no way to tell a "Contact Us" lead from a "Request Sample -
    // Manufacturing Report" one, so the same value is now sent alongside the
    // ordinary form data under the key `query_from_type` (key named by the
    // user).
    //
    // Injected HERE, centrally, rather than at each call site because every
    // `onSubmit` handler forwards the body it is handed verbatim — so one
    // insertion covers all 14 forms that pass a `queryType`: the eight
    // contact-us forms (contact-us, homepage, about-us, blog-detail,
    // industries, complexity-reduction, price-trends, schedule-demo) and the
    // RD forms (MCR request-sample, PCR report + PCR product request-sample,
    // and the price-trend forms / subscribe modals).
    //
    // Guarded on a non-empty value so forms that pass NO `queryType`
    // (careers, newsletter, …) keep their payload byte-identical — this must
    // not silently add a key to leads that never carried one.
    // `additionalData` is a `Record<string, unknown>`, so the type is checked
    // rather than asserted — a non-string `queryType` would otherwise throw on
    // `.trim()` and take the whole submit down.
    const queryFromType =
      typeof additionalData?.queryType === "string"
        ? additionalData.queryType.trim()
        : "";
    const apiBodyWithQueryType = queryFromType
      ? { ...apiBody, query_from_type: queryFromType }
      : apiBody;

    // 2026-10-12 — SEO team ask (Ritesh Jha): the admin inquiries list can't
    // tell a localized-page lead (/es/..., /ja/...) apart from an EN one.
    // Sent as its OWN key — NOT appended to query_from_type — so the two stay
    // independently filterable in the admin table (user spec). See
    // resolveQueryLanguage for how the language is derived from the URL; it
    // covers every localized route family with no per-page wiring, so this
    // applies sitewide to every form that goes through FormProviderV2.
    // 2026-10-13: now the language CODE under `language_code` (backend spec); was resolveQueryLanguage(pathname) -> `query_language` display name.
    // Gated by context, not endpoint: only the localized route tree provides a code; EN gets "" -> key omitted.
    const apiBodyWithQueryLanguage = queryLanguage
      ? { ...apiBodyWithQueryType, language_code: queryLanguage }
      : apiBodyWithQueryType;

    setLoading(true);
    setError(null);

    try {
      if (onSubmit) {
        // OLD (preserved per repo rule "never delete old code"):
        //   await onSubmit(apiBody);
        //   await onSubmit(apiBodyWithQueryType);
        await onSubmit(apiBodyWithQueryLanguage);
        // On success, redirect to the thank-you page (default behaviour). When a
        // redirect target is set we're navigating away, so the in-page success
        // toast + form clear below are skipped — the thank-you page is the
        // confirmation. Forms that opt out (redirectTo={null}) keep the old
        // toast + clear flow.
        if (redirectTo) {
          router.push(redirectTo);
          return;
        }
        handleNotify({
          type: "success",
          message: "Form submitted successfully!",
        });
        if (clearAfterSubmit) handleClearForm();
      }
    } catch (err) {
      handleNotify({
        type: "error",
        message:
          // Check if err is an object and has 'response' property (e.g., AxiosError)
          typeof err === "object" && err !== null && "response" in err
            ? // @ts-expect-error: response may exist on some error types (like AxiosError)
              err?.response?.data?.error ||
              (err as unknown as { message: string })?.message ||
              "An error occurred"
            : err instanceof Error
              ? err.message
              : "An error occurred",
      });
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
      setShowClearButton(true); // Show the "Clear Form" button
      handleCaptchaRefresh();
    }
  };

  React.useEffect(() => {
    if (!getFormData) return;
    getFormData(formData);
  }, [formData]);

  React.useEffect(() => {
    if (!isFieldsForceUpdate) return;
    const updatedFormData = fields.reduce(
      (acc, field) => ({ ...acc, [field.name]: field.value }),
      {},
    );
    setFormData(updatedFormData);
  }, [fields]);

  return (
    <FormContext.Provider
      value={{
        fields,
        buttonText,
        apiEndpoint,
        handleSubmit,
        style,
        formData,
        loading,
        setLoading,
        showClearButton,
        clearForm: handleClearForm,
        validationErrors,
        setFormData,
        handleChange,
        validate,
        error,
        setError,
        selectedCountryCode,
        setSelectedCountryCode,
        allCountryData,
        setAllCountryData,
        selectedCountryData,
        setSelectedCountryData,
        captcha,
        handleCaptchaRefresh,
        additionalData,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

export const useFormContextV2 = (): FormContextType => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};
