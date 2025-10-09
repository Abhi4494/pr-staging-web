import React from "react";
import { FieldInputProps } from "../type";
import PhoneNumberInputV2 from "./input-types/PhoneNumberInput";
import CountryInputV2 from "./input-types/CountryInput";

const FieldInputV2: React.FC<FieldInputProps> = (props) => {
  {
    const {
      id,
      name,
      value,
      type,
      placeholder = "",
      required,
      pattern,
      error,
      onChange,
      className,
      row = 4,
    } = props;
    const isTextArea = type === "textarea";
    const isPhoneInput = type === "phone";
    const isCountryInput = type === "country";

    // Handle the change for both input and textarea
    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      countryCode: string = ""
    ) => {
      onChange?.(e, countryCode); // Pass the event up to the parent component
    };

    if (isTextArea) {
      return (
        <textarea
          id={id}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={handleChange}
          required={required}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${name}-error` : undefined}
          rows={row} // Adjust the rows as needed
          className={className}
        />
      );
    }
    if (isPhoneInput) {
      return (
        <PhoneNumberInputV2
          inputContainerclass={className}
          inputClass={"w-full"}
          placeholder={placeholder}
          id={id}
          name={name}
          value={value}
          onChange={handleChange}
          required={required}
          pattern={pattern}
          error={error}
        />
      );
    }
    if (isCountryInput) {
      return (
        <CountryInputV2
          inputContainerclass={className}
          inputClass={"w-full"}
          placeholder={placeholder}
          id={id}
          name={name}
          value={value}
          onChange={handleChange}
          required={required}
          pattern={pattern}
          error={error}
        />
      );
    }

    return (
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        required={required}
        pattern={pattern}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${name}-error` : undefined}
        className={className}
      />
    );
  }
};
export default FieldInputV2;
