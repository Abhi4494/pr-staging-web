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

/**
 * intl-tel-input types `setCountry`/`geoIpLookup` against a literal union of
 * every ISO2 code rather than plain `string`. Detection returns a runtime
 * string, so it needs one cast at the boundary — derived from the library's own
 * signature so it stays correct if they change the union.
 * (Previously this was implicit: `resp.json()` produced `any`, which silently
 * satisfied the union. Now that detectCountry() is properly typed, the cast has
 * to be explicit — 2026-08-25.)
 */
type Iso2 = Parameters<Iti["setCountry"]>[0];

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
          // ---------------------------------------------------------------
          // 2026-08-25 — DETECTION NOW RUNS IN THE BROWSER, NOT VIA OUR SERVER
          // ---------------------------------------------------------------
          // History of this line:
          //   1. Direct browser call to ipapi.co — believed CORS-blocked.
          //   2. Same-origin /api/geo proxy → ipapi server-to-server. This is
          //      what shipped, and it returned "us" to EVERY visitor: ipapi
          //      rate-limits by CALLING IP (one server egress serving the whole
          //      site → instant 429) and rejects the server runtime's default
          //      User-Agent outright. The `{country:"us"}` error placeholder is
          //      indistinguishable from a real US detection, so it failed
          //      silently and every phone field sat on +1.
          //   3. NOW: `detectCountry()` (src/utils/detectCountry.ts) — the
          //      approach our sibling site EMR has always used. The BROWSER
          //      asks ipinfo.io directly (CORS-open), so the request carries
          //      the visitor's own IP and any rate limit is charged to the
          //      visitor, not to one shared server IP. Two more CORS-open
          //      providers then /api/geo follow as fallbacks, so a single
          //      provider being down or ad-blocked still can't force a default.
          //      Result is cached per tab and de-duplicated across forms.
          // OLD (preserved per repo "never delete old code" rule):
          //   fetch("https://ipapi.co/json/", { headers: {...} })
          //   fetch("/api/geo", { headers: { Accept: "application/json" } })
          //     .then((resp) => resp.json())
          //     .then((resp) => {
          //       const countryCode =
          //         typeof resp?.country === "string" && resp.country
          //           ? resp.country.toLowerCase() : "us";
          //       ...
          import("@/utils/detectCountry")
          .then(({ detectCountry }) => detectCountry())
          .then((resp) => {
            // `country: null` means every source failed — only THEN do we fall
            // back to US. The default is the last step, never a substitute for
            // detection.
            const countryCode = (resp.country ?? "us") as Iso2;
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
            // 2026-11-25: this resolves asynchronously; if the form unmounted meanwhile, intl-tel-input has already torn down its
            // selected-country node and setCountry throws "Cannot set properties of null (setting 'textContent')". Harmless -> swallow.
            try { iti?.setCountry(countryCode); } catch {}
          })
          .catch(() => {
            // Network/parse failure → fall back to US (+1), same as before,
            // but still force-select so the listener fires and the code shows.
            callback("us");
            try { iti?.setCountry("us"); } catch {} // see the note above (unmounted before the lookup resolved)
            // 2026-08-25: removed `console.log(countryCode, "debug 2")` —
            // `countryCode` is scoped to the `.then` above, so that line threw
            // a ReferenceError inside the very handler meant to recover from a
            // failure (killing the fallback it was added to observe).
            // OLD (preserved per repo "never delete old code" rule):
            //   console.log(countryCode, "debug 2");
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

      // ------------------------------------------------------------------
      // 2026-08-25 — AUTHORITATIVE COUNTRY SYNC (fixes "+1 in popup forms")
      // ------------------------------------------------------------------
      // `geoIpLookup` above CANNOT be relied on to run. intl-tel-input caches
      // the auto-detected country in a MODULE-LEVEL static the first time any
      // instance resolves it, and every instance created afterwards reuses that
      // cache and NEVER calls `geoIpLookup` again. Our force-`setCountry` lived
      // only inside that callback, so only the FIRST phone field on a page ever
      // got selected — and with `separateDialCode` + `initialCountry: "auto"`,
      // ITI's own `handleAutoCountry` skips `setCountry` (its globe-placeholder
      // guard), so later instances never fired `countrychange` and their React
      // state sat on the "+1" seed. That is exactly the reported symptom: the
      // inline form on /resource-center/[slug] showed +91 while the popup
      // opened on the same page showed +1.
      //
      // So every instance now resolves the country itself, right after its
      // listener is attached. `detectCountry()` is cached per tab and
      // de-duplicated in flight, so this costs ZERO extra network requests —
      // instance two onwards reads the same answer instance one fetched.
      const { detectCountry } = await import("@/utils/detectCountry");
      const detected = await detectCountry();
      if (cancelled || !iti) return;
      // null = every source failed → US is the last step, never a substitute
      // for detection.
      const iso = (detected.country ?? "us") as Iso2;
      iti.setCountry(iso);
      // Sync state explicitly rather than trusting the event: `setCountry`
      // only fires `countrychange` when the country actually CHANGES, so an
      // instance that ITI had already parked on the right country would
      // otherwise never update its dial code.
      onCountryChange();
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
