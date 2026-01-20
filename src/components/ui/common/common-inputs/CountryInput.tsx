import { AllCountryData, CountryData } from "@/hooks/useCountryData";
import useOutsideClick from "@/hooks/useOutsideClick";
import { SetState } from "@/types";
import { ChevronDown, ChevronUp, Globe } from "lucide-react";
import React from "react";
import ImageComp from "../defaults/ImageComp";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";

interface Props {
  id?: string;
  name: string;
  label?: string;
  type?: string;
  value: string;
  placeholder?: string;
  searchPlaceholder?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  required: boolean;
  validationError?: string;
  containerClassName?: string;
  countryInputContainerClassName?: string;
  countryInputClassName?: string;
  searchInputClassName?: string;
  dropDownPopUpContainerClassName?: string;
  labelClassName?: string;
  selectedCountryCode: string;
  setSelectedCountryCode: SetState<string>;
  allCountryData: AllCountryData;
  selectedCountryData: CountryData | null;
  setSelectedCountryData: SetState<CountryData | null>;
}

function CommonCountryInput(props: Props) {
  const {
    id = "country",
    name = "Country",
    label = "Country Name",
    type = "text",
    placeholder = "Enter country name..",
    // searchPlaceholder = "Search for a country",
    value = "",
    onChange,
    required = true,
    validationError = "",
    containerClassName = "",
    countryInputContainerClassName = "",
    countryInputClassName = "",
    // searchInputClassName = "w-full pl-2 p-1 border border-gray-300 rounded-md",
    dropDownPopUpContainerClassName = "absolute top-full z-10 bg-white border rounded-md shadow-md mt-1 w-full max-h-60 overflow-auto",
    labelClassName = "",
    // selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    selectedCountryData,
    setSelectedCountryData,
  } = props;

  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const countryContainerRef = React.useRef<HTMLDivElement | null>(null);

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    // setIsDropdownOpen((prevState) => !prevState);
    setSearchQuery("");
  };

  useOutsideClick(countryContainerRef, () => {
    setIsDropdownOpen(false);
    setSearchQuery("");
  });

  //   const handleFilterCountries = (query: string) => {
  //     if (query === "") {
  //       return countryData;
  //     }
  //     return countryData.filter(
  //       (country) =>
  //         country.name.toLowerCase().includes(query.toLowerCase()) ||
  //         country.dialCode.includes(query) ||
  //         country.dialCodePlus.includes(query)
  //     );
  //   };

  // Handle country selection
  const handleCountrySelect = (dialCodePlus: string, iso2: string) => {
    setSelectedCountryCode(dialCodePlus);
    const newCountry =
      allCountryData.find((country) => country.iso2 === iso2) || null;
    setSelectedCountryData(newCountry);
    setIsDropdownOpen(false);
    onChange?.({
      target: { name, value: newCountry?.name || "" },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  //Handle Country input
  function handleCountryInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setIsDropdownOpen(true);
    onChange(e);
    const { value } = e.target;
    setSearchQuery(value);
  }

  // Filter countries based on the search query
  const filteredCountries = allCountryData.filter(
    (country) =>
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.dialCode.includes(searchQuery) ||
      country.dialCodePlus.includes(searchQuery)
  );

  React.useEffect(() => {
    onChange({
      target: { name, value: selectedCountryData?.name || "" },
    } as React.ChangeEvent<HTMLInputElement>);
  }, [selectedCountryData, name, onChange]);

  return (
    <>
      <div
        ref={countryContainerRef}
        className={"relative country " + containerClassName}
      >
        <label htmlFor={id} className={labelClassName}>
          <Globe className="text-purple-1" size={16} />
          {label}
        </label>
        <div className="flex gap-3 relative">
          {/* Custom Country Code Dropdown */}
          <div
            className={`relative flex gap-3 ${countryInputContainerClassName}`}
          >
            <button
              type="button"
              onClick={toggleDropdown}
              className="flex items-center gap-1 cursor-pointer"
            >
              <ImageComp
                src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${selectedCountryData?.iso2.toLowerCase()}.svg`}
                alt={selectedCountryData?.name || ""}
                style={{
                  width: "40px",
                  height: "15px",
                  marginRight: "8px",
                }}
                customClassName="w-5"
              />
              <span className="chevron-down w-5">
                {isDropdownOpen ? (
                  <ChevronUp className="w-full w-5 text-black" />
                ) : (
                  <ChevronDown className="w-full w-5 text-black" />
                )}
              </span>
            </button>
            <input
              type={type}
              id={id}
              name={name}
              className={"w-full " + countryInputClassName}
              placeholder={placeholder}
              value={value}
              onChange={(e) => {
                handleCountryInputChange(e);
              }}
              required={required}
            />
          </div>
          {isDropdownOpen && (
            <div className={dropDownPopUpContainerClassName}>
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
                    <span className="hidden">{country.dialCodePlus}</span>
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
          <span className="absolute left-0 top-full text-red-500 text-xs">
            {validationError}
          </span>
        )}
      </div>
    </>
  );
}

export default CommonCountryInput;
