import { useEffect, useState } from "react";
import intlTelInput from "intl-tel-input";
import "intl-tel-input/build/css/intlTelInput.css";

export interface CountryData {
  iso2: string; // ISO 2-letter country code (e.g., 'us')
  dialCode: string; // Country dial code (e.g., '+1')
  dialCodePlus: string; // Country dial code with '+' sign (e.g., '+1')
  name: string; // Full country name (e.g., 'United States')
}

export type AllCountryData = CountryData[];

const useCountryData = (isNeeded = true) => {
  const [inputRef, setInputRef] = useState<HTMLInputElement | null>(null); // Manage ref internally
  const [allCountryData, setAllCountryData] = useState<AllCountryData>([]); // New state to store all country data
  const [countryData, setCountryData] = useState<CountryData | null>(null); // New state to store all country data
  const [countryCode, setCountryCode] = useState<string>("+1");

  useEffect(() => {
    if (!isNeeded) return;
    // Dynamically create the ref when component is mounted
    const inputElement = document.createElement("input");
    setInputRef(inputElement); // Store the reference to input element

    if (inputElement) {
      const iti = intlTelInput(inputElement, {
        initialCountry: "auto",
        geoIpLookup: function (callback) {
          fetch("https://ipapi.co/json/", {
            headers: { Accept: "application/json" },
          })
            .then((resp) => resp.json())
            .then((resp) => {
              const countryCode = resp?.country || "us";
              callback(countryCode);
            })
            .catch(() => {
              callback("us");
            });
        },
        separateDialCode: true,
        nationalMode: false,
      });

      // Retrieve all country data and store it in state
      const allCountryData = intlTelInput.getCountryData();
      setAllCountryData(allCountryData); // Save country data to state

      inputElement.addEventListener("countrychange", function () {
        const selectedCountryData = iti.getSelectedCountryData();
        const mappedCountryData: CountryData = {
          iso2: selectedCountryData.iso2,
          dialCode: selectedCountryData.dialCode,
          dialCodePlus:
            selectedCountryData.dialCodePlus ??
            `+${selectedCountryData.dialCode}`,
          name: selectedCountryData.name,
        };
        setCountryData(mappedCountryData);
        setCountryCode(mappedCountryData.dialCodePlus); // Add '+' sign
      });

      // Cleanup: Destroy the intlTelInput instance when the component unmounts
      return () => {
        if (inputElement) {
          iti.destroy();
        }
      };
    }
  }, []);

  return {
    inputRef,
    selectedCountryCode: countryCode,
    setSelectedCountryCode: setCountryCode,
    allCountryData,
    setAllCountryData,
    selectedCountryData: countryData,
    setSelectedCountryData: setCountryData,
  };
};

export default useCountryData;
