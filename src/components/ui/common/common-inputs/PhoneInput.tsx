import { AllCountryData, CountryData } from "@/hooks/useCountryData";
import { ChevronDown, ChevronUp, Phone } from "lucide-react";
import React, { useEffect, useRef } from "react";
import ImageComp from "../defaults/ImageComp";
import { isArrayValidAndNotEmpty, sanitizePhoneDigits } from "@/utils/helpers";
import useOutsideClick from "@/hooks/useOutsideClick";
import { SetState } from "@/types";

interface Props {
  id?: string;
  name: string;
  label?: string;
  type?: string;
  value: string;
  placeholder: string;
  searchPlaceholder?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  required: boolean;
  showSelectedCountryFlag: boolean;
  validationError?: string;
  containerClassName?: string;
  phoneInputContainerClassName?: string;
  phoneInputClassName?: string;
  searchInputClassName?: string;
  dropDownPopUpContainerClassName?: string;
  labelClassName?: string;
  selectedCountryCode: string;
  setSelectedCountryCode: SetState<string>;
  allCountryData: AllCountryData;
  selectedCountryData: CountryData | null;
  setSelectedCountryData: SetState<CountryData | null>;
}

function CommonPhoneInput(props: Props) {
  const {
    id = "mobile",
    name = "Mobile",
    label = "Mobile No.",
    type = "text",
    placeholder = "",
    searchPlaceholder = "Search for a country",
    value = "",
    onChange,
    required = true,
    // showSelectedCountryFlag = false,
    validationError = "",
    containerClassName = "",
    phoneInputContainerClassName = "",
    phoneInputClassName = "",
    searchInputClassName = "",
    dropDownPopUpContainerClassName = "absolute top-full z-10 bg-white border rounded-md shadow-md mt-1 w-full max-h-60 overflow-auto",
    labelClassName = "",
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    // selectedCountryData,
    setSelectedCountryData,
  } = props;

  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const mobileContainerRef = React.useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Focus the search box the moment the dropdown opens, mirroring the popup
  // form's dial-code picker (ref+effect, not `autoFocus` — avoids the
  // jsx-a11y warning and fires after the dropdown's own layout settles).
  useEffect(() => {
    if (isDropdownOpen) searchInputRef.current?.focus();
  }, [isDropdownOpen]);

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    // setIsDropdownOpen((prevState) => !prevState);
    setSearchQuery("");
  };

  useOutsideClick(mobileContainerRef, () => {
    setIsDropdownOpen(false);
    setSearchQuery("");
  });

  // Handle country selection
  const handleCountrySelect = (dialCodePlus: string, iso2: string) => {
    setSelectedCountryCode(dialCodePlus);
    const newCountry =
      allCountryData.find((country) => country.iso2 === iso2) || null;
    setSelectedCountryData(newCountry);
    setIsDropdownOpen(false);
  };

  // Filter countries based on the search query
  const filteredCountries = allCountryData.filter(
    (country) =>
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.dialCode.includes(searchQuery) ||
      country.dialCodePlus.includes(searchQuery),
  );
  return (
    <>
      <div
        ref={mobileContainerRef}
        className={"relative mobile " + containerClassName}
      >
        <label htmlFor={id} className={labelClassName}>
          <Phone className="text-purple-1" size={16} />
          <span>
            {label}
            <span className="text-red-500">*</span>
          </span>
        </label>
        <div className="flex gap-3 relative">
          {/* Custom Country Code Dropdown */}
          <div className={`flex relative ${phoneInputContainerClassName}`}>
            <button
              type="button"
              onClick={toggleDropdown}
              className="flex items-center gap-1 cursor-pointer"
            >
              {/* <ImageComp
                src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${selectedCountryData?.iso2.toLowerCase()}.svg`}
                alt={selectedCountryData?.name || ""}
                style={{
                  width: "40px",
                  height: "15px",
                  marginRight: "8px",
                }}
                customClassName={`w-5 ${
                  showSelectedCountryFlag ? "" : "hidden"
                }`}
              /> */}
              <span className="chevron-down w-5">
                {isDropdownOpen ? (
                  <ChevronUp className="w-full w-5 text-black" />
                ) : (
                  <ChevronDown className="w-full w-5 text-black" />
                )}
              </span>
              <span>{selectedCountryCode}</span>
            </button>
            {/* Mobile Number Input */}
            <input
              type={type}
              id={id}
              name={name}
              className={"w-full " + phoneInputClassName}
              placeholder={placeholder}
              value={value}
              onChange={(e) => {
                // Letters/symbols are never valid in a phone number in any
                // country — filter them at the keystroke. No length cap:
                // national numbers vary by country and that's left to
                // whatever validation the form already does.
                e.target.value = sanitizePhoneDigits(e.target.value);
                onChange(e);
              }}
              required={required}
            />
          </div>
          {isDropdownOpen && (
            <div className={dropDownPopUpContainerClassName}>
              {/* Search Input */}
              <div className="p-2 sticky top-0 bg-white">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className={searchInputClassName}
                />
              </div>
              {isArrayValidAndNotEmpty(filteredCountries) ? (
                filteredCountries.map((country, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() =>
                      handleCountrySelect(country.dialCodePlus, country.iso2)
                    }
                    className="flex w-full gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer"
                  >
                    <ImageComp
                      src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${country.iso2.toLowerCase()}.svg`}
                      alt={country.name || ""}
                      style={{
                        width: "20px",
                        height: "15px",
                        marginRight: "8px",
                      }}
                    />
                    <span className="truncate">{country.name}</span>
                    <span className="">{country.dialCodePlus}</span>
                  </button>
                ))
              ) : (
                <div className="flex gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer">
                  <span>No Country Code Found</span>
                </div>
              )}
            </div>
          )}
        </div>
        {validationError && (
          <span className="absolute truncate left-0 top-full text-red-500 text-xs">
            {validationError}
          </span>
        )}
      </div>
    </>
  );
}

export default CommonPhoneInput;
