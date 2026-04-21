import React from "react";
import { FieldInputProps } from "../type";
import PhoneNumberInputV2 from "./input-types/PhoneNumberInput";
import CountryInputV2 from "./input-types/CountryInput";
import DropDownInput from "./input-types/DropDownInput";
import PriceTrendProductsInput from "./special-input-types/PriceTrendProductsInput";
import CaptchaInput from "./special-input-types/CaptchaInput";
import CaptchaInputV2 from "./special-input-types/CaptchaInputV2";
import UploadFileInput from "./input-types/UploadFileInput";
import SingleSelectIdInput from "./input-types/SingleSelectIdInput";

const FieldInputV2: React.FC<FieldInputProps> = (props) => {
  {
    const {
      id,
      name,
      value,
      type,
      dropdown,
      acceptedFiles = "",
      placeholder = "",
      required,
      pattern,
      error,
      onChange,
      className,
      parentClass,
      row = 4,
      // Passthrough props consumed only by the `single-select-id` input type.
      //   hideSelectOption — suppresses the "Select" reset row inside the dropdown
      //   neutralTheme     — switches the hover/selected palette from blue to neutral gray
      hideSelectOption,
      neutralTheme,
    } = props;
    const isTextArea = type === "textarea";
    const isPhoneInput = type === "phone";
    const isCountryInput = type === "country";
    const isDropDownInput = type === "dropdown";
    const isPriceTrendProducts = type === "price-trend-products";
    const isCaptcha = type === "captcha";
    const isCaptchaV2 = type === "captchaV2";
    const isUpload = type === "upload";
    const isSingleSelectId = type === "single-select-id";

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
    if (isDropDownInput) {
      return (
        <DropDownInput
          inputContainerclass={className}
          inputClass={"w-full"}
          placeholder={placeholder}
          id={id}
          name={name}
          value={value}
          dropdown={dropdown || []}
          onChange={handleChange}
          required={required}
          pattern={pattern}
          error={error}
        />
      );
    }
    if (isPriceTrendProducts) {
      return (
        <PriceTrendProductsInput
          inputContainerclass={className}
          inputClass={"w-full"}
          placeholder={placeholder}
          id={id}
          name={name}
          value={value}
          dropdown={dropdown}
          onChange={handleChange}
          required={required}
          pattern={pattern}
          error={error}
        />
      );
    }

    if (isCaptcha) {
      return (
        <CaptchaInput
          parentClass={parentClass}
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

    if (isCaptchaV2) {
      return (
        <CaptchaInputV2
          parentClass={parentClass}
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

    if (isUpload) {
      return (
        <UploadFileInput
          inputContainerclass={className}
          inputClass={"w-full"}
          placeholder={placeholder}
          acceptedFiles={acceptedFiles}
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
    if (isSingleSelectId) {
      return (
        <SingleSelectIdInput
          id={id}
          name={name}
          value={value}
          inputContainerclass={className}
          inputClass={"w-full"}
          placeholder={placeholder}
          dropdown={dropdown}
          onChange={handleChange}
          required={required}
          pattern={pattern}
          error={error}
          hideSelectOption={hideSelectOption}
          neutralTheme={neutralTheme}
        />
      );
    }

    return (
      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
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
