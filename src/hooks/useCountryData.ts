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
          // Was a direct browser call to ipapi.co — blocked by CORS (ipapi's
          // free tier omits Access-Control-Allow-Origin for our origin). Now
          // routed through our same-origin /api/geo proxy (Vercel geo header →
          // ipapi server-to-server fallback). See src/app/api/geo/route.ts.
          // fetch("https://ipapi.co/json/", {
          //   headers: { Accept: "application/json" },
          // })
          fetch("/api/geo", {
            headers: { Accept: "application/json" },
          })
            .then((resp) => resp.json())
            .then((resp) => {
              const countryCode = (resp?.country || "us").toLowerCase();
              callback(countryCode);
              // Force intl-tel-input to actually SELECT the detected country.
              // This fires the `countrychange` event, which runs the listener
              // below → our React state (countryData + countryCode) gets set
              // to the visitor's country. Needed because with separateDialCode
              // + initialCountry:"auto", ITI parks on the globe placeholder and
              // never selects on its own (handleAutoCountry's globe guard skips
              // setCountry), so countrychange would otherwise never fire and the
              // dial code would stay stuck on the "+1" default for everyone.
              // `iti` is safe to use here — the async fetch().then() resolves
              // long after `const iti = ...` has been assigned.
              iti.setCountry(countryCode);
            })
            .catch(() => {
              // Network/parse failure → fall back to US (+1), same as before,
              // but still force-select so the listener fires and the code shows.
              callback("us");
              iti.setCountry("us");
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
