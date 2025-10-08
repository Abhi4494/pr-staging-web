import { useEffect, useRef, useState } from "react";
import Icon from "@/components/svgs";
import { AllCountryData } from "@/hooks/useCountryData";
import useOutsideClick from "@/hooks/useOutsideClick";
import { useFormContextV2 } from "../FormProviderv2";
import ImageComp from "../../../defaults/ImageComp";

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
  } = props;

  const {
    allCountryData: countryData,
    selectedCountryData,
    setSelectedCountryData,
  } = useFormContextV2();
  // Filter countries based on the search query

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [localCountryDataState, setLocalCountryDataState] =
    useState(selectedCountryData);
  const [filteredCountries, setFilteredCountries] = useState<AllCountryData>([
    ...countryData,
  ]);

  const countryInputRef = useRef<HTMLDivElement | null>(null);

  const handleCountryChange = (iso2: string) => {
    const newCountry =
      countryData.find((country) => country.iso2 === iso2) || null;
    setLocalCountryDataState(newCountry);
    setSelectedCountryData(newCountry); // Update the selected country data in the hook
    setIsDropdownOpen(false); // Close the dropdown after selection
    onChange?.({
      target: { name, value: newCountry?.name || "" },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  const handleFilterCountries = (query: string) => {
    if (query === "") {
      return countryData;
    }
    return countryData.filter(
      (country) =>
        country.name.toLowerCase().includes(query.toLowerCase()) ||
        country.dialCode.includes(searchQuery) ||
        country.dialCodePlus.includes(searchQuery)
    );
  };

  function handleCountryInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { value } = e.target;
    const filteredCountries = handleFilterCountries(value);
    onChange?.(e);
    setSearchQuery(value);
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
      if (value === "") setLocalCountryDataState(selectedCountryData);
      else setLocalCountryDataState(filteredCountries[0]);
    } else {
      setLocalCountryDataState(selectedCountryData);
    }
  }

  //   console.log(localCountryDataState, "vc");

  useEffect(() => {
    setLocalCountryDataState(selectedCountryData);
    onChange?.({
      target: { name, value: selectedCountryData?.name || "" },
    } as React.ChangeEvent<HTMLInputElement>);
  }, [selectedCountryData]);

  useOutsideClick(countryInputRef, () => {
    setLocalCountryDataState(selectedCountryData);
    onChange?.({
      target: { name, value: selectedCountryData?.name || "" },
    } as React.ChangeEvent<HTMLInputElement>);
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
                <Icon name={"dropdownUp"} />
              ) : (
                <Icon name={"dropdown"} />
              )}
            </span>
          </div>
          <input
            id={id}
            name={name}
            type="text"
            placeholder={placeholder}
            className={`focus:outline-none ml-2 ${inputClass || ""}`}
            // value={selectedCountryData?.name}
            value={value}
            onChange={handleCountryInputChange}
            required={required}
            pattern={pattern}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${name}-error` : undefined}
          />
        </div>
        {isDropdownOpen && (
          <div
            className={`z-1 absolute bg-white country-dropdown w-full overflow-y-auto max-h-60 translate-y-1`}
          >
            {/* Country List */}
            <ul className=" bg-white divide-y divide-gray-4">
              {filteredCountries.map((country) => (
                <li
                  key={country.iso2}
                  className="flex gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer"
                  onClick={() => handleCountryChange(country.iso2)}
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
