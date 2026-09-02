import { OBJECT, Option } from "@/types";

export type Field = {
  name: string;
  label: string;
  /**
   * Backend API body key for this field's value at submit time.
   *
   * Made optional 2026-05-29 to support DOM-only fields that exist purely
   * for an external scrape (e.g. Freshworks reading the `cf_name` hidden
   * input from the form DOM) but should NOT reach the backend API. Fields
   * without an `apiField` are excluded from the body in FormProviderV2's
   * apiBody reduce — see the matching `if (!field.apiField) return acc;`
   * guard there. For every "normal" field this stays a required-in-practice
   * string; the optional marker only opens the door for FW-mirror entries.
   */
  apiField?: string;
  type: string;
  captcha?: string;
  dropdown?: Option[];
  acceptedFiles?: string;
  loading?: boolean;
  value: string;
  placeholder?: string;
  required?: boolean;
  pattern?: string; // For pattern validation (e.g., for email, password)
  customValidator?: (value: string ) => string | null; // Custom validation function
  /**
   * Native HTML `maxLength` for this field's `<input>`. The browser enforces
   * this on typing/paste directly, so no JS-side truncation is needed
   * alongside it. See NAME_MAX_LENGTH / EMAIL_MAX_LENGTH /
   * COMPANY_NAME_MAX_LENGTH in utils/helpers.ts for the standard values.
   */
  maxLength?: number;
  row?: number;
  countryCodeRequired?: boolean;
  parentClass?: string;
  /** `single-select-id` only — hides the "Select" reset row in the dropdown. */
  hideSelectOption?: boolean;
  /** `single-select-id` only — swaps hover/selected colors to neutral gray (vs default blue). */
  neutralTheme?: boolean;
  /**
   * Optional callback to *derive* this field's value from the rest of formData,
   * re-run on every handleChange (and once on init for any pre-filled values).
   *
   * Use case: a field whose value is computed from another field — e.g. hidden
   * `first_name` / `last_name` fields whose values are split out of a visible
   * `full_name` input ("Deep prakash pandey" → first: "Deep prakash", last:
   * "pandey"). The user types only in the source field; the derived hidden
   * fields are filled in lockstep so they reach the API and Freshworks DOM
   * snapshot with the right values at submit time.
   *
   * The derive function receives the LATEST formData (with the just-changed
   * field already merged in) and returns the new value for THIS field. Should
   * be pure — no side effects, idempotent. Derived fields should normally also
   * set `showField: false` since they exist for plumbing, not user input.
   */
  derive?: (formData: Record<string, string>) => string;
  /**
   * Controls whether the field's container is visible. Defaults to `true`.
   *
   * Set to `false` to hide the wrapping container (display: none) while
   * KEEPING the underlying field component mounted — so any internal logic
   * (effects, context subscriptions, programmatic value updates) keeps
   * running invisibly. Used for fields that need to ride along to the API
   * but should not be seen — e.g. a `type: "country"` field whose value is
   * auto-synced from the phone input's flag dropdown via CountryInputV2's
   * own useEffect, where we want the sync but not the picker UI.
   *
   * Hidden fields (showField === false) are also skipped by every validator
   * (required, customValidator, pattern) — a hidden field's error message
   * could never be seen and shouldn't block submission.
   *
   * Contrast with `type: "hidden"`, which is a stricter primitive that
   * doesn't mount any component at all (just emits <input type="hidden" />)
   * and is also skipped by all validators.
   */
  showField?: boolean;
  style?: {
    containerClass?: string;
    inputClass?: string;
    labelClass?: string;
    errorClass?: string;
    colSpan?: number;
    placeholderClass?: string;
    showClearButton?: boolean;
  };
};

export type FieldInputProps = {
  id: string;
  name: string;
  value: string;
  captcha?: string;
  type: string;
  acceptedFiles?: string;
  dropdown?: Option[];
  loading?: boolean;
  placeholder?: string;
  required?: boolean;
  pattern?: string;
  maxLength?: number;
  error?: string;
  parentClass?: string;
  /** Mirrors `Field.hideSelectOption` — forwarded through FormV2 → fieldInputV2. */
  hideSelectOption?: boolean;
  /** Mirrors `Field.neutralTheme` — forwarded through FormV2 → fieldInputV2. */
  neutralTheme?: boolean;
  /**
   * Mirrors `Field.showField` — forwarded through FormV2 → fieldInputV2 →
   * individual input components. The container hide (display: none) happens
   * in FormV2; this passthrough lets the inner input component ALSO swap
   * its underlying `<input>` to `type="hidden"`, killing browser autofill
   * and tab-focusability on the inner element even if the container hide
   * ever gets bypassed. Currently honored by CountryInputV2; other input
   * components can opt in as the need arises.
   */
  showField?: boolean;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    countryCode?: string
  ) => void;
  className?: string;
  row?: number;
};

export interface FormProps {
  fields: Field[];
  buttonText: string;
  apiEndpoint: string;
  // onSubmit?:  (body: OBJECT) => void; // Callback for success
  onSubmit?: (body: OBJECT) => Promise<unknown>; // Callback for success
  isCountryCodeNeeded?: boolean;
  style?: {
    gridCols?: number;
    gap?: number;
    submitErrorClass?: string;
    SubmitbuttonClass?: string;
  };
}
