import { useEffect, useRef, useState } from "react";
// 2026-06-30 (perf/lcp-lab-experiments — JS bundle action #1): intl-tel-input
// (~42 KB decoded) + its CSS were STATICALLY imported here, so every component
// that uses this hook dragged the picker into its initial JS bundle even before
// any phone field was shown (PSI "Reduce unused JavaScript"). The library is
// only ever touched inside the client-only useEffect below, so we now
// dynamic-import it there — fetched on demand when the form mounts. Only the
// TYPE is imported statically (`import type` erases at build → 0 runtime bytes).
// Mirror change lives in useCountryData.ts.
// OLD (preserved per repo "never delete old code" rule):
//   import intlTelInput from "intl-tel-input"; // Import the intl-tel-input library
//   import "intl-tel-input/build/css/intlTelInput.css"; // Import the CSS for the library
import type { Iti } from "intl-tel-input";

/**
 * intl-tel-input types `setCountry`/`geoIpLookup` against a literal union of
 * every ISO2 code rather than plain `string`; detection returns a runtime
 * string, so it needs one cast at the boundary. Derived from the library's own
 * signature so it tracks any change to that union. Mirrors useCountryData.ts.
 */
type Iso2 = Parameters<Iti["setCountry"]>[0];

// interface UsePhoneInputReturn {
//   inputRef: React.RefObject<HTMLInputElement>;
//   countryCode: string;
//   setCountryCode: React.Dispatch<React.SetStateAction<string>>;
// }

const usePhoneInput = (isNeeded = true) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [countryCode, setCountryCode] = useState<string>("");

  useEffect(() => {
    if (!isNeeded) return; // If phone input is not needed, skip initialization
    const inputEl = inputRef.current;
    // Check if inputRef is available
    if (!inputEl) return;

    // 2026-06-30 (JS action #1): instance + listeners are created ASYNCHRONOUSLY
    // now (after the on-demand import resolves), so they live in outer-scope
    // vars and the cleanup guards against an unmount that lands mid-load
    // (`cancelled` flag).
    // OLD (synchronous — `const iti = intlTelInput(...)` ran inline because the
    // library was statically imported; preserved per repo rule):
    //   const iti = intlTelInput(inputEl, { ...same options... });
    //   setCountryCode(iti.getSelectedCountryData().dialCodePlus);
    //   inputEl.addEventListener("countrychange", () => { ... });
    //   inputEl.addEventListener("input", handleInput);
    //   return () => { if (inputEl) iti.destroy(); };
    let iti: Iti | null = null;
    let cancelled = false;
    let onCountryChange: (() => void) | null = null;
    let handleInput: (() => void) | null = null;

    void (async () => {
      // Load the picker JS + CSS on demand (code-split out of the initial
      // bundle; only fetched now that a form using this hook has mounted).
      const [{ default: intlTelInput }] = await Promise.all([
        import("intl-tel-input"),
        import("intl-tel-input/build/css/intlTelInput.css"),
      ]);
      if (cancelled) return; // unmounted while the chunk was in flight → bail

      // Initialize the intlTelInput plugin
      iti = intlTelInput(inputEl, {
        initialCountry: "auto",
        geoIpLookup: function (callback) {
          // 2026-08-25: same switch as useCountryData.ts — see the long note
          // there and in src/utils/detectCountry.ts. Short version: the
          // /api/geo server proxy returned "us" to every visitor (ipapi
          // rate-limits by calling IP and rejects the server runtime's
          // User-Agent), so detection now runs in the BROWSER against
          // CORS-open providers, carrying the visitor's own IP.
          // OLD (preserved per repo "never delete old code" rule):
          //   fetch("https://ipapi.co/json/", { headers: {...} })
          //   fetch("/api/geo", { headers: { Accept: "application/json" } })
          //     .then((resp) => resp.json())
          //     .then((resp) => { callback(resp?.country || "us"); })
          //     .catch(() => { callback("us"); });
          import("@/utils/detectCountry")
            .then(({ detectCountry }) => detectCountry())
            .then((resp) => {
              // null = every source failed → US is the LAST step, not a guess
              // dressed up as an answer.
              const countryCode = (resp.country ?? "us") as Iso2;
              callback(countryCode);
              // Force the selection so `countrychange` fires and setCountryCode
              // below actually updates. With separateDialCode +
              // initialCountry:"auto", ITI parks on the globe placeholder and
              // never selects on its own, which left the dial code stuck on the
              // seeded default even when detection succeeded. Mirrors what
              // useCountryData has done since 2026-06-30.
              iti?.setCountry(countryCode);
            })
            .catch(() => {
              callback("us");
              iti?.setCountry("us");
            });
        },
        separateDialCode: true, // Ensure the dial code is separated
        nationalMode: false, // Ensures the country code is always present
        // utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js", // Uncomment if you want the utils script
      });

      // Set the initial country code based on the selected country
      setCountryCode(iti.getSelectedCountryData().dialCodePlus);

      // Event listener to track country code changes. Named so the cleanup can
      // detach it; guards on `iti` (closure widens it back to `Iti | null`).
      onCountryChange = function () {
        if (!iti) return;
        const selectedCountryData = iti.getSelectedCountryData();
        setCountryCode(selectedCountryData.dialCodePlus); // Add '+' sign
      };
      inputEl.addEventListener("countrychange", onCountryChange);

      const allCountryData = intlTelInput.getCountryData();

      handleInput = () => {
        // const value = inputEl.value;
        // iti.setNumber("1232");
        if (false) console.log(allCountryData, "input value");
        // // Sync the value manually with the component state (this ensures React control)
        // if (inputEl) {
        //   inputEl.value = iti.getNumber(); // Ensure the formatted number is displayed
        // }
      };
      inputEl.addEventListener("input", handleInput);

      // 2026-08-25 — authoritative country sync; see the long note in
      // useCountryData.ts. Short version: intl-tel-input caches the auto
      // country in a module-level static, so `geoIpLookup` only ever runs for
      // the FIRST instance on a page and every later phone field (popups,
      // second forms) stayed on the "+1" seed. Each instance now resolves the
      // country itself — `detectCountry()` is cached per tab, so this adds no
      // network requests — and syncs state explicitly, because `setCountry`
      // only fires `countrychange` when the country actually changes.
      const { detectCountry } = await import("@/utils/detectCountry");
      const detected = await detectCountry();
      if (cancelled || !iti) return;
      iti.setCountry((detected.country ?? "us") as Iso2);
      onCountryChange();
    })();

    // Cleanup — this is the useEffect's return (NOT inside the async IIFE):
    // cancel an in-flight load, detach both listeners, destroy the instance.
    return () => {
      cancelled = true;
      if (onCountryChange) {
        inputEl.removeEventListener("countrychange", onCountryChange);
      }
      if (handleInput) {
        inputEl.removeEventListener("input", handleInput);
      }
      if (iti) iti.destroy();
    };
  }, []);
  if (isNeeded) {
    return { inputRef, countryCode, setCountryCode };
  } else {
    return { inputRef: null, countryCode: "", setCountryCode: () => {} };
  }
};

export default usePhoneInput;

//   // Handle input changes for syncing with React state
