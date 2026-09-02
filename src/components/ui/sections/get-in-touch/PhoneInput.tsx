/**
 * Custom phone input for the Get in Touch page.
 *
 * - Left: clickable purple prefix box showing country dial code (e.g. "+1")
 *   Clicking opens a dropdown of all countries spanning the full width
 *   of both the prefix box and the number input.
 * - Right: standard text input for the phone number
 *
 * Uses useFormContextV2 to access country data from FormProviderV2.
 */
"use client";

import { useState, useRef } from "react";
import { useFormContextV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import useOutsideClick from "@/hooks/useOutsideClick";
import Btn from "../../common/Btn";
import { sanitizePhoneDigits } from "@/utils/helpers";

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
    setSelectedCountryCode(dialCodePlus);
    setOpen(false);
    setSearch("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Letters/symbols are never valid in a phone number in any country —
    // filter them at the keystroke. No length cap: national numbers vary by
    // country and that's left to whatever validation the form already does.
    e.target.value = sanitizePhoneDigits(e.target.value);
    onChange(e, selectedCountryCode || "+1");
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
          {selectedCountryCode || "+1"}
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
