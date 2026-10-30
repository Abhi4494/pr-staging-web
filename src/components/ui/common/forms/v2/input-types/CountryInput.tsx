"use client";

import { useEffect, useRef, useState } from "react";
// import Icon from "@/components/svgs";
import { AllCountryData } from "@/hooks/useCountryData";
import useOutsideClick from "@/hooks/useOutsideClick";
import { useFormContextV2 } from "../FormProviderv2";
import ImageComp from "../../../defaults/ImageComp";
import { ChevronDown, ChevronUp } from "lucide-react";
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
  /**
   * Mirrors `Field.showField`. When `false`, the wrapping container in
   * FormV2 already hides the component via `display: none` — but we ALSO
   * swap the inner <input>'s type from "text" to "hidden" so browsers
   * skip autofill against it and it stays out of the tab order, even if
   * the container hide were ever bypassed. The picker chrome (flag,
   * dropdown, search) still renders into the React tree so this
   * component's useEffect can keep mirroring `selectedCountryData` into
   * formData — the user just never sees or interacts with any of it.
   */
  showField?: boolean;
};

function CountryInputV2(props: Props) {
  const {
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
    showField,
  } = props;

  const {
    allCountryData: countryData,
    selectedCountryData,
    setSelectedCountryData,
    setSelectedCountryCode,
  } = useFormContextV2();
  // Filter countries based on the search query

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // const [searchQuery, setSearchQuery] = useState<string>("");
  const [localCountryDataState, setLocalCountryDataState] =
    useState(selectedCountryData);
  const [filteredCountries, setFilteredCountries] = useState<AllCountryData>([
    ...countryData,
  ]);
  const countryInputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const handleCountryChange = (iso2: string) => {
    const newCountry =
      countryData.find((country) => country.iso2 === iso2) || null;
    setLocalCountryDataState(newCountry);
    setSelectedCountryData(newCountry); // Update the selected country data in the hook
    if (newCountry?.dialCodePlus) {
      setSelectedCountryCode(newCountry.dialCodePlus);
    }
    onChange?.({
      target: { name, value: newCountry?.name || "" },
    } as React.ChangeEvent<HTMLInputElement>);
    setIsDropdownOpen(false);
  };

  const handleFilterCountries = (query: string) => {
    if (query === "") {
      return countryData;
    }
    return countryData.filter(
      (country) =>
        country.name.toLowerCase().includes(query.toLowerCase()) ||
        country.dialCode.includes(query) ||
        country.dialCodePlus.includes(query)
    );
  };

  function handleCountryInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { value } = e.target;
    const filteredCountries = handleFilterCountries(value);
    onChange?.(e);
    setIsDropdownOpen(true);
    setFilteredCountries(filteredCountries);
    if (filteredCountries.length === 0) {
      setLocalCountryDataState({
        iso2: "",
        name: "",
        dialCode: "",
        dialCodePlus: "",
      });
    } else if (filteredCountries.length > 0) {
      if (value === "") {
        setLocalCountryDataState(selectedCountryData);
      } else {
        setLocalCountryDataState(filteredCountries[0]);
      }
    } else {
      setLocalCountryDataState(selectedCountryData);
    }
  }

  useEffect(() => {
    setLocalCountryDataState(selectedCountryData);
    setFilteredCountries([...countryData]);
    onChange?.({
      target: { name, value: selectedCountryData?.name || "" },
    } as React.ChangeEvent<HTMLInputElement>);
  }, [selectedCountryData, countryData]);

  useOutsideClick(countryInputRef, () => {
    if (
      dropdownRef.current?.contains(document.activeElement) ||
      inputRef.current?.contains(document.activeElement)
    ) {
      // Don't close dropdown if focus is inside input or dropdown
      // cout("inside");
      return;
    }
    // Close dropdown when clicking outside
    // cout("outside");
    if (value === "") {
      setLocalCountryDataState(selectedCountryData);
      onChange?.({
        target: { name, value: selectedCountryData?.name || "" },
      } as React.ChangeEvent<HTMLInputElement>);
    }
    setIsDropdownOpen(false);
  });

  return (
    <>
      <div ref={countryInputRef} className={`relative ${className || ""}`}>
        <div
          className={`flex focus-within:outline-1 ${
            inputContainerclass || "p-4"
          }`}
        >
          {/* Flag and Country Code Display */}
          <div
            className="country-selector flex items-center cursor-pointer mr-2 gap-2"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <ImageComp
              src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${localCountryDataState?.iso2.toLowerCase()}.svg`}
              alt={localCountryDataState?.name || ""}
              style={{ width: "20px", height: "15px", marginRight: "8px" }}
            />
            <span className="chevron-down">
              {isDropdownOpen ? (
                // <Icon name={"dropdownUp"} />
                <ChevronUp />
              ) : (
                // <Icon name={"dropdown"} />
                <ChevronDown />
              )}
            </span>
          </div>
          <input
            ref={inputRef}
            id={id}
            name={name}
            // type="hidden" when the field is opted out of visibility via
            // `showField: false` — kills browser autofill on the inner input
            // and keeps it out of the tab order. Otherwise stays a normal
            // text input so the picker chrome works for users who CAN see it.
            type={showField === false ? "hidden" : "text"}
            // W3C: type="hidden" must not carry placeholder / aria-* attrs.
            placeholder={showField === false ? undefined : placeholder}
            className={`focus:outline-none ml-2 ${inputClass || ""}`}
            // value={selectedCountryData?.name}
            value={value}
            onChange={handleCountryInputChange}
            required={required}
            pattern={pattern}
            aria-invalid={
              showField === false ? undefined : error ? "true" : "false"
            }
            aria-describedby={
              showField !== false && error ? `${name}-error` : undefined
            }
          />
        </div>
        {isDropdownOpen && (
          <div
            ref={dropdownRef}
            className={`z-1 absolute bg-white text-black country-dropdown w-full overflow-y-auto min-h-20 max-h-60 translate-y-1`}
          >
            {/* Country List */}
            <ul className="bg-white divide-y divide-gray-4">
              {filteredCountries.map((country) => (
                <li
                  key={country.iso2}
                  className="flex gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer"
                  tabIndex={0}
                  onClick={() => handleCountryChange(country.iso2)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleCountryChange(country.iso2);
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
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default CountryInputV2;

// {/* Search Input */}
// <div className="p-2 sticky top-0 bg-white">
//   <input
//     type="text"
//     value={searchQuery}
//     onChange={(e) => setSearchQuery(e.target.value)}
//     placeholder="Search for a country"
//     className="w-full pl-2 p-1 border border-gray-300 rounded-md"
//   />
// </div>

//   const filteredCountries = countryData.filter(
//     (country) =>
//       country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       country.dialCode.includes(searchQuery) ||
//       country.dialCodePlus.includes(searchQuery)
//   );
