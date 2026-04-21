import { OBJECT, Option } from "@/types";

export type Field = {
  name: string;
  label: string;
  apiField: string;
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
  row?: number;
  countryCodeRequired?: boolean;
  parentClass?: string;
  /** `single-select-id` only — hides the "Select" reset row in the dropdown. */
  hideSelectOption?: boolean;
  /** `single-select-id` only — swaps hover/selected colors to neutral gray (vs default blue). */
  neutralTheme?: boolean;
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
  error?: string;
  parentClass?: string;
  /** Mirrors `Field.hideSelectOption` — forwarded through FormV2 → fieldInputV2. */
  hideSelectOption?: boolean;
  /** Mirrors `Field.neutralTheme` — forwarded through FormV2 → fieldInputV2. */
  neutralTheme?: boolean;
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
