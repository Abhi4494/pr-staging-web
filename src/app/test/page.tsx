"use client";

import ImageComp from "@/components/ui/common/defaults/ImageComp";
import useCounntryData from "@/hooks/useCountryData";
import React, { useState } from "react";
// import useCountryData from "./useCountryData"; // Adjust the path if necessary

const PhoneNumberInput = () => {
  const {
    allCountryData: countryData,
    selectedCountryData,
    setSelectedCountryData,
  } = useCounntryData();
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleCountryChange = (iso2: string) => {
    const newCountry =
      countryData.find((country) => country.iso2 === iso2) || null;
    setSelectedCountryData(newCountry); // Update the selected country data in the hook
    setIsDropdownOpen(false); // Close the dropdown after selection
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value); // Update phone number input
  };

  return (
    <>
      <div className="relative m-4">
        <div className="phone-input-wrapper flex focus-within:outline-1 p-4">
          {/* Flag and Country Code Display */}
          <div
            className="country-selector flex items-center cursor-pointer mr-2"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <ImageComp
              src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${selectedCountryData?.iso2.toLowerCase()}.svg`}
              alt={selectedCountryData?.name || ""}
              style={{ width: "20px", height: "15px", marginRight: "8px" }}
            />
            <span className="chevron-down">{isDropdownOpen ? "▲" : "▼"}</span>
          </div>
          <span>{selectedCountryData?.dialCodePlus}</span>

          {/* Phone Number Input */}
          <input
            type="text"
            value={phoneNumber}
            onChange={handlePhoneNumberChange}
            placeholder="Enter phone number"
            required
            className="focus:outline-none ml-2"
          />
        </div>
        {/* Country Dropdown */}
        {isDropdownOpen && (
          <ul className="absolute bg-white country-dropdown h-60 overflow-auto divide-y divide-y-gray-1">
            {countryData.map((country) => (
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
                <span>{country.dialCodePlus}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default PhoneNumberInput;
