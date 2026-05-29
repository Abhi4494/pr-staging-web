// context/FormContext.tsx
import useCountryData, {
  AllCountryData,
  CountryData,
} from "@/hooks/useCountryData";
import { OBJECT } from "@/types";
import React, { createContext, useContext, useState } from "react";
import { Field } from "../type";

type FormProviderProps = {
  children: React.ReactNode;
  isCountryDataNeeded?: boolean;
  fields: Field[];
  buttonText: string;
  apiEndpoint: string;
  // onSubmit?:  (body: OBJECT) => void; // Callback for success
  onSubmit?: (body: OBJECT) => Promise<unknown>; // Callback for success
  style?: {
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
    code?: string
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
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider: React.FC<FormProviderProps> = ({
  children,
  isCountryDataNeeded,
  fields,
  buttonText,
  apiEndpoint,
  onSubmit,
  style = { gridCols: 1, gap: 4, submitErrorClass: "", SubmitbuttonClass: "" },
}) => {
  const {
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    setAllCountryData,
    selectedCountryData,
    setSelectedCountryData,
  } = useCountryData(isCountryDataNeeded);
  const [formData, setFormData] = useState<Record<string, string>>(
    fields.reduce(
      (acc, field) => ({ ...acc, [field.name]: field.value }),
      {} as Record<string, string>
    )
  );
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  const [error, setError] = useState<string | null>(null);
  const [showClearButton, setShowClearButton] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    // code: string = ""
  ) => {
    const { name, value, type } = e.target;
    if (type === "phone") {
      // For phone input, ensure only numeric characters are allowed
      const validPhoneNumber = value.replace(/[^0-9]/g, ""); // Remove any non-numeric characters
      setFormData((prev) => ({ ...prev, [name]: validPhoneNumber }));
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    // Perform validation logic here
    const errors: Record<string, string> = {};
    // Add your validation logic (similar to the one in the parent component)
    fields.forEach((field) => {
      const value = formData[field.name];

      // Check if required field is filled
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

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Run validation before submitting
    if (!validate()) {
      return;
    }

    const apiBody = fields.reduce((acc, field) => {
      // 2026-05-29 — Skip fields without an `apiField`. Matches the same
      // guard added to FormProviderV2 on the same date — required after
      // making `Field.apiField` optional in src/components/ui/common/forms/
      // type.ts to support DOM-only fields (cf_name FW mirrors etc.).
      // This file is in v1.depreciated/ and not in active use, but tsc
      // still type-checks it.
      if (!field.apiField) return acc;
      if (field.countryCodeRequired && field.type === "phone") {
        return {
          ...acc,
          [field.apiField]: selectedCountryCode + " " + formData[field.name],
        };
      } else {
        return { ...acc, [field.apiField]: formData[field.name] };
      }
    }, {});

    setLoading(true);
    setError(null);

    try {
      if (onSubmit) {
        await onSubmit(apiBody);
        alert("Form submitted successfully!");
      }
      //   setIsSubmitted(true); // Set form submission status
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
      setShowClearButton(true); // Show the "Clear Form" button
    }
  };

  // Handle form clearing
  const handleClearForm = () => {
    setFormData(
      fields.reduce((acc, field) => ({ ...acc, [field.name]: field.value }), {})
    );
    setShowClearButton(false); // Hide the "Clear Form" button after clearing
    setError(null);
    setValidationErrors({});
  };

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
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = (): FormContextType => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};

// type Field = {
//   name: string;
//   label: string;
//   apiField: string;
//   type: string;
//   value: string;
//   placeholder?: string;
//   required?: boolean;
//   pattern?: string; // For pattern validation (e.g., for email, password)
//   customValidator?: (value: string) => string | null; // Custom validation function
//   row?: number;
//   countryCodeRequired?: boolean;
//   style?: {
//     containerClass?: string;
//     inputClass?: string;
//     labelClass?: string;
//     errorClass?: string;
//     colSpan?: number;
//     placeholderClass?: string;
//     showClearButton?: boolean;
//   };
// };
