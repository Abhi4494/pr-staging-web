import { useEffect, useState } from "react";
// 2026-06-30 (perf/lcp-lab-experiments — JS bundle action #1): intl-tel-input
// (the ~42 KB-decoded phone/country picker) + its CSS used to be STATICALLY
// imported at the top of this hook module. Because this hook is pulled in by
// FormProviderv2 / PopupForm / the checkout forms, that static import dragged
// intl-tel-input into the initial JS bundle of EVERY route those components
// touch — even before any phone field is shown — which is exactly what PSI
// flags under "Reduce unused JavaScript". The library is only ever used INSIDE
// the useEffect below (client-only, post-mount), so we now dynamic-import it
// there: the chunk is fetched on demand when a form actually mounts, not at
// page load. Only the TYPE is imported statically (`import type` is erased at
// build → 0 runtime bytes). Mirror change lives in usePhoneInput.ts.
// OLD (preserved per repo "never delete old code" rule):
//   import intlTelInput from "intl-tel-input";
//   import "intl-tel-input/build/css/intlTelInput.css";
import type { Iti } from "intl-tel-input";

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

    // 2026-06-30 (JS action #1): the intl-tel-input instance + its listener are
    // now created ASYNCHRONOUSLY (after the on-demand import resolves), so they
    // live in outer-scope vars and the cleanup guards against an unmount that
    // happens WHILE the chunk is still loading (`cancelled` flag).
    // OLD (synchronous — `const iti = intlTelInput(...)` ran inline because the
    // library was statically imported; preserved per repo rule):
    //   if (inputElement) {
    //     const iti = intlTelInput(inputElement, { ...same options... });
    //     ...listener + getCountryData...
    //     return () => { if (inputElement) iti.destroy(); };
    //   }
    let iti: Iti | null = null;
    let cancelled = false;
    let onCountryChange: (() => void) | null = null;

    void (async () => {
      // Load the picker JS + CSS on demand. Promise.all so the stylesheet and
      // script arrive together; both are code-split out of the initial bundle
      // and only fetched now that a form using this hook has actually mounted.
      const [{ default: intlTelInput }] = await Promise.all([
        import("intl-tel-input"),
        import("intl-tel-input/build/css/intlTelInput.css"),
      ]);
      // Component unmounted (or isNeeded flipped) while the chunk was in flight
      // → bail before creating an instance we'd otherwise leak.
      if (cancelled) return;

      iti = intlTelInput(inputElement, {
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
              // `iti` is safe to use here — this fetch().then() resolves long
              // after `iti = intlTelInput(...)` has been assigned synchronously
              // above. Optional-chained because TS widens `iti` back to
              // `Iti | null` inside this deferred closure (2026-06-30).
              iti?.setCountry(countryCode);
            })
            .catch(() => {
              // Network/parse failure → fall back to US (+1), same as before,
              // but still force-select so the listener fires and the code shows.
              callback("us");
              iti?.setCountry("us");
            });
        },
        separateDialCode: true,
        nationalMode: false,
      });

      // Retrieve all country data and store it in state
      const allCountryData = intlTelInput.getCountryData();
      setAllCountryData(allCountryData); // Save country data to state

      // Named (was an inline anonymous listener) so the useEffect cleanup below
      // can detach it. Guards on `iti` because this fires from a closure where
      // TS widens `iti` back to `Iti | null`.
      onCountryChange = function () {
        if (!iti) return;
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
      };
      inputElement.addEventListener("countrychange", onCountryChange);
    })();

    // Cleanup — this is the useEffect's return (NOT inside the async IIFE
    // above): cancel an in-flight load, detach the listener, and destroy the
    // instance when the component unmounts.
    // OLD (synchronous version returned the cleanup from inside the `if` block):
    //   return () => { if (inputElement) iti.destroy(); };
    return () => {
      cancelled = true;
      if (onCountryChange) {
        inputElement.removeEventListener("countrychange", onCountryChange);
      }
      if (iti) iti.destroy();
    };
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
