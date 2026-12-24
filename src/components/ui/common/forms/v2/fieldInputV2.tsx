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
import MultiSelectInput from "./input-types/MultiSelectInput";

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
      maxLength,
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
      // Passthrough for the `showField: false` pattern — currently honored
      // by CountryInputV2 to swap its inner <input> to type="hidden".
      showField,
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
    // `hidden` — submit-but-don't-show field type. Use for values the user
    // shouldn't see or interact with but that must reach the API (e.g. a
    // country code derived from the phone field, a system-set ProductId, a
    // tracking source). Replaces the older `type: "text" + containerClass:
    // "hidden"` hack which left a visible-text input in the DOM with autofill
    // / validation surface. The browser default `display: none` on hidden
    // inputs means they take no grid cell when emitted inside FormV2's
    // grid wrapper. Caveats: do NOT pair with `required: true` or
    // `customValidator` — validation errors on a hidden field can't be seen.
    const isHidden = type === "hidden";

    // Handle the change for both input and textarea
    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      countryCode: string = ""
    ) => {
      onChange?.(e, countryCode); // Pass the event up to the parent component
    };

    if (isHidden) {
      // Bare hidden input — no label, no ARIA error wiring (a hidden field
      // can't show errors to the user anyway). `<input type="hidden">`
      // never fires events, so we don't wire `onChange`; `readOnly`
      // silences React's "controlled input without onChange" warning since
      // the value is set programmatically (via setFormData from elsewhere)
      // rather than by user typing.
      return (
        <input
          type="hidden"
          id={id}
          name={name}
          value={value ?? ""}
          readOnly
        />
      );
    }
    // `multi-select` — tick-box dropdown; options in `dropdown`, value = ticked values joined with ", " (see MultiSelectInput).
    if (type === "multi-select") {
      return (
        <MultiSelectInput
          id={id}
          name={name}
          value={value}
          dropdown={dropdown}
          placeholder={placeholder}
          onChange={handleChange}
          error={error}
        />
      );
    }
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
          showField={showField}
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

    // `type: "name"` isn't a real HTML input type (a person's-name field
    // distinct from the shared Company-Name/Message "text" fields, added so
    // FormProviderV2's handleChange can filter digits/symbols out of it
    // without also filtering fields that legitimately need them) — render it
    // as plain text on the DOM element while keeping the field-config type
    // distinct for that filtering.
    const htmlType = type === "name" ? "text" : type;
    return (
      <input
        id={id ?? name}
        name={name}
        // `showField: false` → swap inner type to "hidden" so the browser
        // skips autofill against it and it stays out of the tab order, even
        // if the container's `display: none` hide were ever bypassed.
        // Matches the same defense-in-depth pattern in CountryInputV2.
        type={showField === false ? "hidden" : htmlType}
        value={value ?? ""}
        // W3C: type="hidden" must not carry placeholder / aria-* attrs.
        placeholder={showField === false ? undefined : placeholder}
        onChange={handleChange}
        required={required}
        pattern={pattern}
        maxLength={maxLength}
        aria-invalid={
          showField === false ? undefined : error ? "true" : "false"
        }
        aria-describedby={
          showField !== false && error ? `${name}-error` : undefined
        }
        className={className}
      />
    );
  }
};

export default FieldInputV2;
