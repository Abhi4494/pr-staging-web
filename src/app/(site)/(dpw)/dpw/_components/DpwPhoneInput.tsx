"use client";

/**
 * DpwPhoneInput — phone field with clickable country-dial-code prefix +
 * searchable country dropdown. Forked from the napes/get-in-touch
 * PhoneInput (src/components/ui/sections/get-in-touch/PhoneInput.tsx)
 * per the "reference the napes form" brief, restyled to the /dpw design
 * tokens (border #E2E0E6, focus purple #7951BD, rounded-lg).
 *
 * Reads country data + selected dial code from FormProviderV2 context
 * (requires isCountryDataNeeded={true} on the provider).
 */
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
 * The dpw-2026 page carries its own copy of this whole block in its forked
 * PhoneInput.tsx — if the campaign region changes, both need the edit.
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

interface DpwPhoneInputProps {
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

export default function DpwPhoneInput({
  name,
  value,
  placeholder,
  required,
  error,
  onChange,
}: DpwPhoneInputProps) {
  const { selectedCountryCode, setSelectedCountryCode, allCountryData } =
    useFormContextV2();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  /** Close dropdown when clicking outside. */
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
  //    That route resolved the country from Cloudflare's `cf-ipcountry`
  //    header, on the assumption that Cloudflare fronts www. IT DOES NOT —
  //    prod responses carry only `X-Powered-By: ARR/3.0`, with no `cf-ray` and
  //    no `server: cloudflare`, i.e. the domain is not proxied. The header was
  //    therefore never present, its ipapi fallback was rate-limited/UA-blocked,
  //    the route answered `resolved: false` to everyone, and this page showed
  //    +31 to EVERY visitor — including the reported "opening it in India".
  //
  //    `detectCountry()` runs the lookup in the BROWSER against CORS-open
  //    providers (ipinfo.io first — the approach EMR has always used), so the
  //    request carries the visitor's own IP and rate limits are charged per
  //    visitor rather than to one shared server IP. It still reports failure
  //    honestly (`country: null`), which is what keeps +31 meaningful as a
  //    last resort. The result is cached per tab and de-duplicated across
  //    mounts, so the two inputs on /dpw (inline form + auto-opening modal)
  //    share a single lookup.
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
        // country === null means every source failed — "" tells step 2 to stay
        // on +31 rather than guessing a country.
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
    const match = allCountryData?.find(
      (c) => c.iso2?.toLowerCase() === geoIso,
    );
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

  /** Filter countries by name / dial code / iso2. */
  const filtered =
    allCountryData?.filter((c) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.iso2.toLowerCase().includes(q)
      );
    }) ?? [];

  /** Select a country from the dropdown. */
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
      {/* Row: dial-code button + number input. min-w-0 keeps grid columns intact. */}
      <div className="flex min-w-0 gap-2">
        <Btn
          type="button"
          onClick={() => setOpen(!open)}
          pressScale={0.98}
          className="w-[56px] shrink-0 cursor-pointer rounded-lg border-[1.5px] border-[#7951BD]/20 bg-[#EDE7F8] text-[13px] font-semibold text-[#7951BD] transition-all hover:opacity-80"
        >
          {/* OLD: {selectedCountryCode || "+1"} — the shared context value,
              which starts at "+1" and flips again when the shared lookup
              resolves. Reads from pageDial now (see the note above). */}
          {pageDial}
        </Btn>

        <input
          id={name}
          name={name}
          type="tel"
          value={value}
          placeholder={placeholder}
          required={required}
          autoComplete="tel"
          onChange={handleChange}
          className={`min-w-0 flex-1 rounded-lg border border-[#E2E0E6] bg-white px-3.5 py-2.5 text-sm text-[#1B1338] outline-none transition placeholder:text-[#A8A3B3] focus:border-[#7951BD] focus:ring-2 focus:ring-[#7951BD]/20 ${
            error ? "!border-red-500" : ""
          }`}
        />
      </div>

      {/* Country dropdown — spans the full field width. */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 flex max-h-[240px] flex-col overflow-hidden rounded-lg border border-[#E2E0E6] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
          <div className="border-b border-[#E2E0E6] p-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country..."
              autoFocus
              className="w-full rounded-md border border-[#E2E0E6] bg-[#F6F4F1] px-2.5 py-1.5 text-[13px] text-[#1B1338] outline-none placeholder:text-[#A8A3B3] focus:border-[#7951BD]"
            />
          </div>

          <div className="flex-1 overflow-y-auto">
            {filtered.length > 0 ? (
              filtered.map((country) => (
                <Btn
                  key={country.iso2}
                  type="button"
                  onClick={() =>
                    selectCountry(country.dialCodePlus || `+${country.dialCode}`)
                  }
                  pressScale={0.98}
                  dim
                  className="flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-[13px] transition-colors hover:bg-[#EDE7F8]"
                >
                  <span className="min-w-[40px] font-semibold text-[#7951BD]">
                    {country.dialCodePlus || `+${country.dialCode}`}
                  </span>
                  <span className="truncate text-[#4A4458]">{country.name}</span>
                </Btn>
              ))
            ) : (
              <div className="px-3 py-2.5 text-[13px] text-[#A8A3B3]">
                No countries found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
