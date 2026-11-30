"use client";

import { useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { InputChangeEvent, Option } from "@/types";
import { highLightMatch } from "@/utils/helpers";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";

type Props = {
  id: string;
  name: string;
  className?: string;
  dropdown: Option[];
  inputContainerclass?: string;
  inputClass?: string;
  placeholder?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    countryCode?: string
  ) => void;
  required?: boolean;
  pattern?: string;
  error?: string;
};

function DropDownInput(props: Props) {
  const {
    id,
    name,
    className = "",
    dropdown,
    inputContainerclass = "phone-input-wrapper",
    inputClass = "focus:outline-none ml-0",
    placeholder = "Enter phone number",
    value = "",
    onChange,
    required = false,
    pattern,
    error = "",
  } = props;

  const isDropDownMenuValid = Array.isArray(dropdown) && dropdown.length > 0;

  // Filter countries based on the search query
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownInputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  function handleDropDownChange(dropdown: Option) {
    onChange?.({
      target: {
        name,
        value: dropdown?.value || "",
      },
    } as InputChangeEvent);

    setIsDropdownOpen(false);
  }
  function handleInputChange(e: InputChangeEvent) {
    onChange?.(e);
    setIsDropdownOpen(true);
  }

  function handleMatch(label: string, query: string) {
    const { beforeMatch, match, afterMatch } = highLightMatch(
      label,
      query.trim()
    );
    return (
      <>
        {beforeMatch}
        <span className="bg-yellow-300">{match}</span>
        {afterMatch}
      </>
    );
  }

  useOutsideClickV2(dropdownRef, () => {
    setIsDropdownOpen(false);
  });

  return (
    <>
      <div ref={dropdownInputRef} className={`relative ${className || ""}`}>
        <div
          className={`flex focus-within:outline-1 ${
            inputContainerclass || "p-4"
          }`}
        >
          <input
            ref={inputRef}
            id={id}
            name={name}
            type="text"
            placeholder={placeholder}
            className={`focus:outline-none ${inputClass || ""}`}
            value={value}
            onChange={handleInputChange}
            required={required}
            pattern={pattern}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${name}-error` : undefined}
          />
          <button
            onClick={() => {
              setIsDropdownOpen(true);
            }}
          >
            {isDropdownOpen ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
        {isDropdownOpen && (
          <div
            ref={dropdownRef}
            className={`z-1 absolute bg-white country-dropdown w-full overflow-y-auto min-h-20 max-h-60 translate-y-1`}
            // onScroll={}
          >
            {/* Country List */}
            <ul className="bg-white divide-y divide-gray-4 px-2">
              {/* {filteredCountries.map((country, index) => ( */}
              {isDropDownMenuValid ? (
                <>
                  {dropdown.map((dropdown, index: number) => (
                    <li
                      key={index}
                      className="flex gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer"
                      tabIndex={0}
                      onClick={() => handleDropDownChange(dropdown)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleDropDownChange(dropdown);
                        }
                      }}
                    >
                      <span>{handleMatch(dropdown.label, value)}</span>
                    </li>
                  ))}
                  <li className="h-20">
                    <span className="loader"></span>
                  </li>
                </>
              ) : (
                <li className="flex gap-2 text-black-2 items-center p-2 hover:bg-gray-200 cursor-pointer">
                  <span>No Menu Found.</span>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default DropDownInput;
