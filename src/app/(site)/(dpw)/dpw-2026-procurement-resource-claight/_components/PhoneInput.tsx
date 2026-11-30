/**
 * Custom phone input for the DPW landing page.
 *
 * Page-local FORK of @/components/ui/sections/get-in-touch/PhoneInput.tsx
 * (2026-08-19). Byte-identical to the original at fork time; forked only so
 * the DPW page owns its whole component tree and can diverge from napes.
 *
 * - Left: clickable purple prefix box showing country dial code (e.g. "+1")
 *   Clicking opens a dropdown of all countries spanning the full width
 *   of both the prefix box and the number input.
 * - Right: standard text input for the phone number
 *
 * Uses useFormContextV2 to access country data from FormProviderV2.
 */
"use client";

import { useState, useRef, useEffect } from "react";
import { useFormContextV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import useOutsideClick from "@/hooks/useOutsideClick";
import Btn from "@/components/ui/common/Btn";
import { sanitizePhoneDigits } from "@/utils/helpers";

/**
 * DPW default dial code — the Netherlands / Amsterdam (2026-08-19, user:
 * "please use +31 of netherlands/amsterdam as default code but do find the geo
 * location as well").
 *
 * A FALLBACK, never an override: real geo detection runs on mount (see below)
 * and wins whenever it resolves, so someone scanning the QR in India still gets
 * +91. +31 is what shows before the lookup answers and what stays when it
 * can't answer at all.
 *
 * The /dpw page carries its own copy of this whole block in DpwPhoneInput.tsx —
 * if the campaign region changes, both need the edit.
 */
const DEFAULT_DIAL_CODE = "+31";

/**
 * WHY THIS COMPONENT DOES ITS OWN GEO LOOKUP (2026-08-19)
 *
 * FormProviderV2 → useCountryData already detects the visitor's country: it
 * boots intl-tel-input with `initialCountry: "auto"`, which calls /api/geo and
 * force-selects whatever comes back, writing the dial code into
 * `selectedCountryCode`. That machinery is shared with every form on the site
 * and is deliberately left untouched — but this page can't rely on it, for two
 * reasons:
 *
 *   1. It is hardcoded to US. "+1" is the seeded value AND the fallback on
 *      every failure path, and only the shared hook can change that — which is
 *      out of scope here.
 *
 *   2. ipapi.co is currently 403-ing us. Measured 2026-08-19: /api/geo returns
 *      its `{ country: "us" }` error placeholder to every visitor, which is
 *      indistinguishable from a genuine US detection. Detection is effectively
 *      dead site-wide right now, so the shared hook lands on "+1" for
 *      everyone — this was the observed "+31 → +1" flip.
 *
 * So the page owns its dial code locally (`pageDial`) and resolves it through
 * /api/dpw-geo, which reads Cloudflare's `cf-ipcountry` header first — free,
 * instant, un-rate-limitable, and actually working — and reports failure
 * honestly instead of substituting a country. `pageDial` is then pushed into
 * FormProviderV2 so the submitted payload matches what's on screen, and pushed
 * again if the shared hook later overwrites it with its own "+1".
 */

interface PhoneInputProps {
  name: string;
  value: string;
  placeholder: string;
  required?: boolean;
  error?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    countryCode?: string
  ) => void;
}

export default function PhoneInput({
  name,
  value,
  placeholder,
  required,
  error,
  onChange,
}: PhoneInputProps) {
  const {
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
  } = useFormContextV2();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  /** Close dropdown when clicking outside */
  useOutsideClick(wrapperRef, () => setOpen(false));

  /* ------------------------------------------- +31 default (2026-08-19) */

  /**
   * The dial code this page is actually using. Owned locally and initialised to
   * +31, so the prefix box never renders the shared hook's "+1" — not even for
   * a single frame — and never flickers when that hook writes its own value.
   * Everything on screen and everything submitted reads from here.
   */
  const [pageDial, setPageDial] = useState(DEFAULT_DIAL_CODE);

  /**
   * Detected country: null = lookup still running, "" = it ran and could not
   * resolve (stay on +31), otherwise a lowercase ISO2.
   */
  const [geoIso, setGeoIso] = useState<string | null>(null);

  /**
   * Has the visitor chosen a country by hand? Once they have, geo must never
   * overwrite it. A ref, not state — read inside effects, and it must not
   * trigger a render of its own.
   */
  const userPickedRef = useRef(false);

  // 1) Ask where the visitor is.
  //
  //    2026-08-25 — WHY THIS NO LONGER CALLS /api/dpw-geo:
  //    That route read Cloudflare's `cf-ipcountry` header, assuming Cloudflare
  //    fronts www. It does not — prod responses carry only `X-Powered-By:
  //    ARR/3.0`, no `cf-ray`, no `server: cloudflare`. The header never
  //    arrived, its ipapi fallback was rate-limited/UA-blocked, so the route
  //    answered `resolved: false` to everyone and this page showed +31 to
  //    EVERY visitor regardless of location.
  //
  //    `detectCountry()` runs the lookup in the BROWSER against CORS-open
  //    providers (ipinfo.io first), so it carries the visitor's own IP and its
  //    rate limits are per-visitor. It still reports failure honestly
  //    (`country: null`), which keeps +31 meaningful as a true last resort.
  //    Sibling copy of this block lives in dpw/_components/DpwPhoneInput.tsx.
  //
  //    OLD (preserved per repo "never delete old code" rule):
  //      fetch("/api/dpw-geo", { headers: { Accept: "application/json" } })
  //        .then((resp) => resp.ok ? resp.json() : Promise.reject(...))
  //        .then((resp) => {
  //          setGeoIso(resp?.resolved && typeof resp.country === "string"
  //            ? resp.country.toLowerCase() : "");
  //        })
  //        .catch(() => setGeoIso(""));
  useEffect(() => {
    let cancelled = false;

    import("@/utils/detectCountry")
      .then(({ detectCountry }) => detectCountry())
      .then((resp) => {
        if (cancelled) return;
        // null = every source failed → "" keeps step 2 on +31.
        setGeoIso(resp.country ?? "");
      })
      .catch(() => {
        if (!cancelled) setGeoIso("");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // 2) Detected country → dial code. `allCountryData` arrives asynchronously
  //    (the shared hook dynamic-imports intl-tel-input to build it), so this
  //    re-runs when it lands; until then there is nothing to map against and
  //    the +31 default simply stays.
  useEffect(() => {
    if (userPickedRef.current) return;
    if (!geoIso) return; // null = pending, "" = unresolved → keep +31
    const match = allCountryData?.find((c) => c.iso2?.toLowerCase() === geoIso);
    if (!match) return; // country list not loaded yet, or unknown code
    setPageDial(match.dialCodePlus || `+${match.dialCode}`);
  }, [geoIso, allCountryData]);

  // 3) Push our value into FormProviderV2 — `selectedCountryCode` is what
  //    handleSubmit prefixes the phone number with, so the payload has to match
  //    what's displayed. This also repairs the value whenever the shared
  //    useCountryData writes its own "+1" into the context after its lookup
  //    resolves; `pageDial` is the source of truth either way, including after
  //    a manual pick.
  useEffect(() => {
    if (selectedCountryCode !== pageDial) setSelectedCountryCode(pageDial);
  }, [pageDial, selectedCountryCode, setSelectedCountryCode]);

  /** Filter countries by search query (name or dial code) */
  const filtered = allCountryData?.filter((c) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.dialCode.includes(q) ||
      c.iso2.toLowerCase().includes(q)
    );
  }) ?? [];

  /** When a country is selected from the dropdown */
  const selectCountry = (dialCodePlus: string) => {
    // Explicit choice — locks geo out for the rest of the session.
    userPickedRef.current = true;
    setPageDial(dialCodePlus);
    setSelectedCountryCode(dialCodePlus);
    setOpen(false);
    setSearch("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Letters/symbols are never valid in a phone number in any country —
    // filter them at the keystroke. No length cap: national numbers vary by
    // country and that's left to whatever validation the form already does.
    e.target.value = sanitizePhoneDigits(e.target.value);
    // OLD: onChange(e, selectedCountryCode || "+1");
    onChange(e, pageDial);
  };

  return (
    <div className="relative min-w-0" ref={wrapperRef}>
      {/* Row: prefix box + input — min-w-0 prevents flex children from overflowing grid column */}
      <div className="flex gap-[8px] min-w-0">
        {/* Clickable country code prefix */}
        <Btn
          type="button"
          onClick={() => setOpen(!open)}
          pressScale={0.98}
          className="flex-shrink-0 w-[56px] rounded-[9px] flex items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80"
          style={{
            background: "#ede3ff",
            border: "1.5px solid rgba(120,71,220,0.2)",
            color: "#7847DC",
          }}
        >
          {/* OLD: {selectedCountryCode || "+1"} — the shared context value,
              which starts at "+1" and flips again when the shared lookup
              resolves. Reads from pageDial now (see the note above). */}
          {pageDial}
        </Btn>

        {/* Phone number input */}
        <input
          id={name}
          name={name}
          type="tel"
          value={value}
          placeholder={placeholder}
          required={required}
          onChange={handleChange}
          className={`flex-1 min-w-0 bg-[#f9f9f9] border-[1.5px] border-[#e5e5e5] rounded-[9px] py-[11px] px-[13px] text-[14px] text-black placeholder:text-[#9a9a9a] outline-none transition-all focus:border-[#7847DC] focus:bg-white focus:shadow-[0_0_0_3px_rgba(120,71,220,0.1)] ${
            error ? "!border-red-500" : ""
          }`}
        />
      </div>

      {/* Dropdown — spans full width of prefix + input */}
      {open && (
        <div className="absolute top-full left-0 right-0 mt-[4px] z-50 bg-white border border-[#e5e5e5] rounded-[9px] shadow-[0_4px_20px_rgba(0,0,0,0.12)] max-h-[240px] flex flex-col overflow-hidden">
          {/* Search input */}
          <div className="p-[8px] border-b border-[#e5e5e5]">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country..."
              autoFocus
              className="w-full bg-[#f9f9f9] border border-[#e5e5e5] rounded-[6px] py-[7px] px-[10px] text-[13px] text-black placeholder:text-[#9a9a9a] outline-none focus:border-[#7847DC]"
            />
          </div>

          {/* Country list */}
          <div className="overflow-y-auto flex-1">
            {filtered.length > 0 ? (
              filtered.map((country) => (
                <Btn
                  key={country.iso2}
                  type="button"
                  onClick={() => selectCountry(country.dialCodePlus || `+${country.dialCode}`)}
                  pressScale={0.98}
                  dim
                  className="w-full flex items-center gap-[10px] px-[12px] py-[8px] text-left text-[13px] hover:bg-[#f0ebfa] transition-colors cursor-pointer"
                >
                  <span className="text-[#7847DC] font-semibold min-w-[40px]">
                    {country.dialCodePlus || `+${country.dialCode}`}
                  </span>
                  <span className="text-[#333] truncate">{country.name}</span>
                </Btn>
              ))
            ) : (
              <div className="px-[12px] py-[10px] text-[13px] text-[#999]">
                No countries found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
