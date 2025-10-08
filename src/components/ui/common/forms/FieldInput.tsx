// import usePhoneInput from "@/hooks/usePhoneInput";
import React from "react";

type FieldInputProps = {
  id: string;
  name: string;
  value: string;
  type: string;
  required?: boolean;
  pattern?: string;
  error?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    countryCode?: string
  ) => void;
  className?: string;
  row?: number;
  isPhoneInput?: boolean; // New prop to handle phone input
  ref: React.RefObject<HTMLInputElement | null> | null;
};

const FieldInput: React.FC<FieldInputProps> = ({
  id,
  name,
  value,
  type,
  required,
  pattern,
  error,
  onChange,
  className,
  row = 4,
  // isPhoneInput = false, // Check if it's a phone input field
  ref = null,
}) => {
  const isTextArea = type === "textarea";

  // If it's a phone input, use the custom hook
  // const { inputRef, countryCode } = usePhoneInput(isPhoneInput);

  // Handle the change for both input and textarea
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    onChange?.(e); // Pass the event up to the parent component
  };

  return isTextArea ? (
    <textarea
      id={id}
      name={name}
      value={value}
      onChange={handleChange}
      required={required}
      //   pattern={pattern}
      aria-invalid={error ? "true" : "false"}
      aria-describedby={error ? `${name}-error` : undefined}
      rows={row} // Adjust the rows as needed
      className={className}
    />
  ) : (
    <input
      ref={ref}
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={handleChange}
      required={required}
      pattern={pattern}
      aria-invalid={error ? "true" : "false"}
      aria-describedby={error ? `${name}-error` : undefined}
      className={className}
    />
  );
};

export default FieldInput;
