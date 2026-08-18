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
import { useState, useRef } from "react";
import { useFormContextV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import useOutsideClick from "@/hooks/useOutsideClick";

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
    setSelectedCountryCode(dialCodePlus);
    setOpen(false);
    setSearch("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e, selectedCountryCode || "+1");
  };

  return (
    <div className="relative min-w-0" ref={wrapperRef}>
      {/* Row: dial-code button + number input. min-w-0 keeps grid columns intact. */}
      <div className="flex min-w-0 gap-2">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-[56px] shrink-0 cursor-pointer rounded-lg border-[1.5px] border-[#7951BD]/20 bg-[#EDE7F8] text-[13px] font-semibold text-[#7951BD] transition-all hover:opacity-80"
        >
          {selectedCountryCode || "+1"}
        </button>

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
                <button
                  key={country.iso2}
                  type="button"
                  onClick={() =>
                    selectCountry(country.dialCodePlus || `+${country.dialCode}`)
                  }
                  className="flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-[13px] transition-colors hover:bg-[#EDE7F8]"
                >
                  <span className="min-w-[40px] font-semibold text-[#7951BD]">
                    {country.dialCodePlus || `+${country.dialCode}`}
                  </span>
                  <span className="truncate text-[#4A4458]">{country.name}</span>
                </button>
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
