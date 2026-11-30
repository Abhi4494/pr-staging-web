"use client";

// import Icon from "@/components/svgs";
import ImageComp from "@/components/ui/common/defaults/ImageComp";
import React, { useEffect, useRef, useState } from "react";
import useOutsideClick from "@/hooks/useOutsideClick";
import { useFormContextV2 } from "../FormProviderv2";
import { ChevronDown, ChevronUp } from "lucide-react";
import { sanitizePhoneDigits } from "@/utils/helpers";
// import { cout } from "@/utils/helpers";

type Props = {
  id: string;
  name: string;
  className?: string;
  inputContainerclass?: string;
  inputClass?: string;
  placeholder?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    countryCode?: string
  ) => void;
  required?: boolean;
  pattern?: string;
  error?: string;
};

const PhoneNumberInputV2: React.FC<Props> = ({
  id,
  name,
  className = "",
  inputContainerclass = "phone-input-wrapper",
  inputClass = "focus:outline-none ml-2",
  placeholder = "Enter phone number",
  value = "",
  onChange,
  required = false,
  pattern,
  error = "",
}) => {
  const {
    allCountryData: countryData,
    selectedCountryData,
    setSelectedCountryData,
    // `selectedCountryCode` is the SAME value `handleSubmit` prepends to the
    // phone number (`effectiveCountryCode = selectedCountryCode || ...`). It
    // defaults to "+1" in useCountryData and updates on country selection.
    // We display IT (not `selectedCountryData?.dialCodePlus`) so the dial code
    // shown to the user is always exactly what gets submitted — see fix below.
    selectedCountryCode,
    setSelectedCountryCode,
  } = useFormContextV2();
  //   const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const phoneInputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  // 2026-09-02 feedback — mirror the popup form's dial-code picker: the search
  // box must take focus the moment the dropdown opens, so the user can type a
  // country straight away instead of having to click into the field first.
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Focus AFTER the open render commits (the input only exists while isDropdownOpen).
  // A ref+effect rather than the `autoFocus` attribute: autoFocus is flagged by
  // jsx-a11y and also fires before the dropdown's own layout settles.
  useEffect(() => {
    if (isDropdownOpen) searchInputRef.current?.focus();
  }, [isDropdownOpen]);

  const handleCountryChange = (iso2: string) => {
    const newCountry =
      countryData.find((country) => country.iso2 === iso2) || null;
    setSelectedCountryData(newCountry); // Update the selected country data in the hook
    if (newCountry?.dialCodePlus) {
      setSelectedCountryCode(newCountry.dialCodePlus);
    }
    setIsDropdownOpen(false); // Close the dropdown after selection
  };

  const handlePhoneNumberChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    countryCode = ""
  ) => {
    // Letters/symbols are never valid in a phone number in any country —
    // filter them at the keystroke instead of only rejecting on submit.
    // Deliberately no length cap here: national numbers vary in length by
    // country, and that's left to whatever validation the form already does.
    e.target.value = sanitizePhoneDigits(e.target.value);
    onChange?.(e, countryCode);
  };

  // Filter countries based on the search query
  const filteredCountries = countryData.filter(
    (country) =>
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.dialCode.includes(searchQuery) ||
      country.dialCodePlus.includes(searchQuery)
  );

  useOutsideClick(phoneInputRef, () => setIsDropdownOpen(false));

  return (
    <>
      <div ref={phoneInputRef} className={`relative ${className || ""}`}>
        <div
          className={`phone-input-wrapper flex focus-within:outline-1 ${
            inputContainerclass || "p-4"
          }`}
        >
          {/* Flag and Country Code Display */}
          <div
            className="country-selector flex items-center cursor-pointer mr-2 gap-2"
            tabIndex={0}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setIsDropdownOpen(!isDropdownOpen);
                // inputRef.current?.focus();
                // cout(inputRef.current);
                setTimeout(() => {
                  dropdownRef.current?.focus(); // Focus input after the dropdown toggle
                }, 10);
              }
            }}
          >
            {/* <ImageComp
              src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${selectedCountryData?.iso2.toLowerCase()}.svg`}
              alt={selectedCountryData?.name || ""}
              style={{ width: "40px", height: "15px", marginRight: "8px" }}
            /> */}
            <span className="chevron-down">
              {isDropdownOpen ? (
                // <Icon name={"dropdownUp"} />
                <ChevronUp/>
              ) : (
                // <Icon name={"dropdown"} />
                <ChevronDown/>
              )}
            </span>
          </div>
          {/* BUGFIX 2026-06-02: was `selectedCountryData?.dialCodePlus`, which
              stays null until a `countrychange` event fires — and geo-IP
              `initialCountry:"auto"` never fires it, so the span rendered EMPTY
              while submit still prepended the "+1" default from
              `selectedCountryCode`. Users couldn't see the code, so they never
              corrected it and their number went out wrongly prefixed with +1.
              Now we render `selectedCountryCode` (the exact value submit uses),
              so the dial code is always visible + changeable via the dropdown.
              Mirrors how common-inputs/PhoneInput + get-in-touch/PhoneInput
              already display it. Old line:
              <span>{selectedCountryData?.dialCodePlus}</span> */}
          <span>{selectedCountryCode || selectedCountryData?.dialCodePlus}</span>

          {/* Phone Number Input */}
          <input
            ref={inputRef}
            id={id}
            name={name}
            type="text"
            placeholder={placeholder}
            className={`focus:outline-none ml-2 ${inputClass || ""}`}
            value={value}
            onChange={(e) =>
              // Pass the same code shown in the span / used at submit time.
              handlePhoneNumberChange(
                e,
                selectedCountryCode || selectedCountryData?.dialCodePlus
              )
            }
            required={required}
            pattern={pattern}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${name}-error` : undefined}
          />
        </div>
        {/* Country Dropdown */}
        {isDropdownOpen && (
          <div
            ref={dropdownRef}
            className={`z-1 absolute bg-white text-black country-dropdown w-full overflow-y-auto max-h-60`}
          >
            {/* Search Input */}
            <div className="p-2 sticky top-0 bg-white">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a country"
                className="w-full pl-2 p-1 border border-gray-300 rounded-md"
              />
            </div>

            {/* Country List */}
            <ul className=" bg-white divide-y divide-gray-4">
              {filteredCountries.map((country) => (
                <li
                  key={country.iso2}
                  className="flex gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer"
                  tabIndex={0}
                  onClick={() => handleCountryChange(country.iso2)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleCountryChange(country.iso2);
                      // cout(inputRef.current);
                      setTimeout(() => {
                        inputRef.current?.focus(); // Focus input after the dropdown toggle
                      }, 10);
                    }
                  }}
                >
                  <ImageComp
                    src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${country.iso2.toLowerCase()}.svg`}
                    alt={country.name}
                    style={{
                      width: "20px",
                      height: "15px",
                      marginRight: "8px",
                    }}
                  />
                  <span>{country.name}</span>
                  <span>{country.dialCodePlus}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default PhoneNumberInputV2;

// setPhoneNumber(e.target.value); // Update phone number input
// const value = e.target.value;
// // Check if the entered value contains only numeric characters (0-9)
// const validPhoneNumber = value.replace(/[^0-9]/g, ""); // Remove any non-numeric characters
