import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { InputChangeEvent, Option } from "@/types";
import { highLightMatch } from "@/utils/helpers";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";

/**
 * SingleSelectIdInput — readonly click-to-open select dropdown.
 *
 * Used for closed lists of 1..N choices where the selected VALUE is an id (numeric).
 * The input itself is `readOnly` — users cannot type; they can only open the list and pick.
 *
 * Supports two optional props forwarded from the field config:
 *   - `hideSelectOption` — hides the top "Select" reset row
 *   - `neutralTheme`     — swaps blue hover/selected colors for neutral gray
 */
type Props = {
  id: string;
  name: string;
  className?: string;
  dropdown?: Option[];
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
  /** Hides the top "Select" reset row. Use when the field is always required and can never be empty. */
  hideSelectOption?: boolean;
  /** Switches hover/selected colors from default blue to neutral gray (matches country/phone dropdowns). */
  neutralTheme?: boolean;
};

function SingleSelectIdInput(props: Props) {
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
    hideSelectOption = false,
    neutralTheme = false,
  } = props;

  // Dropdown color tokens — default is the original blue theme (unchanged behavior).
  // `neutralTheme: true` opts into the gray hover/selected palette used by country / phone
  // dropdowns so the UI reads consistently across the site.
  const hoverClass = neutralTheme
    ? "hover:bg-gray-200"
    : "hover:bg-blue-600 hover:text-white";
  const selectedClass = neutralTheme
    ? "bg-gray-100"
    : "bg-blue-700 text-white";

  const isDropDownMenuValid = Array.isArray(dropdown) && dropdown.length > 0;
  const defaultValue =
    value !== ""
      ? dropdown?.find((option) => option.id === Number(value))
      : null;

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownInputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [displayValue, setDisplayValue] = useState(
    defaultValue?.label || "Select"
  );
  const [selectedValue, setSelectedValue] = useState<number | null>(
    // value !== "" ? Number(value) : null
    Number(defaultValue?.id)
  );

  // Toggle dropdown visibility
  function toggleDropdown() {
    setIsDropdownOpen((prev) => !prev);
  }

  // Select an option from the dropdown
  function handleDropDownChange(dropdown: Option) {
    onChange?.({
      target: {
        name,
        value: dropdown?.id || "",
      },
    } as InputChangeEvent);
    setSelectedValue(dropdown?.id);
    setDisplayValue(dropdown.label);
    setIsDropdownOpen(false); // Close the dropdown after selecting
  }

  function handleInputChange(e: InputChangeEvent) {
    setDisplayValue(e.target.value);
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

  useOutsideClickV2(dropdownInputRef, () => {
    setIsDropdownOpen(false);
  });

  // Handle value change for selected option
  useEffect(() => {
    if (value && dropdown) {
      const option = dropdown.find((opt) => opt.id === Number(value)) || null;
      if (option && option.id !== selectedValue) {
        setSelectedValue(option.id);
        setDisplayValue(option.label);
      }
    }
  }, [value, dropdown]);

  return (
    <>
      <div ref={dropdownInputRef} className={`relative ${className || ""}`}>
        <button
          type="button"
          className={`flex focus-within:outline-1 ${
            inputContainerclass || "p-4"
          }`}
          onClick={toggleDropdown}
        >
          <input
            ref={inputRef}
            id={id}
            name={name}
            type="text"
            placeholder={placeholder}
            className={`focus:outline-none cursor-pointer ${inputClass || ""} ${
              displayValue === "Select" ? "text-[#8e8e8e]" : ""
            }`}
            value={displayValue}
            onChange={handleInputChange}
            tabIndex={-1} // Prevent focus on the input itself
            readOnly
            required={required}
            pattern={pattern}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${name}-error` : undefined}
          />
          <span>{isDropdownOpen ? <ChevronUp /> : <ChevronDown />}</span>
        </button>

        {/* Dropdown menu */}
        {isDropdownOpen && (
          <div
            ref={dropdownRef}
            className={`z-2 absolute bg-white ${
              inputClass || ""
            } border-t-0 rounded-md shadow-lg country-dropdown w-full overflow-y-auto min-h-20 max-h-60 translate-y-1`}
          >
            <ul className="bg-white divide-y divide-gray-4">
              {/* "Select" reset row — clears the selection. Suppressed when `hideSelectOption` is true
                  (typical for always-required fields where empty is not a valid state). */}
              {!hideSelectOption && (
                <li
                  className={`flex gap-2 items-center px-4 py-2 text-[#8e8e8e] ${hoverClass} cursor-pointer ${
                    dropdown?.every((option) => option.id !== selectedValue)
                      ? selectedClass
                      : ""
                  }`}
                  tabIndex={0}
                  onClick={() => {
                    setSelectedValue(null);
                    setDisplayValue("Select");
                    setIsDropdownOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setSelectedValue(null);
                      setDisplayValue("Select");
                      setIsDropdownOpen(false);
                    }
                  }}
                >
                  <span>Select</span>
                </li>
              )}
              {isDropDownMenuValid ? (
                dropdown.map((dropdown, index: number) => (
                  <li
                    key={index}
                    className={`flex gap-2 items-center px-4 py-2 ${hoverClass} cursor-pointer ${
                      selectedValue === dropdown.id ? selectedClass : ""
                    }`}
                    tabIndex={0}
                    onClick={() => handleDropDownChange(dropdown)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleDropDownChange(dropdown);
                      }
                    }}
                  >
                    <span>
                      {false
                        ? handleMatch(dropdown.label, value)
                        : dropdown.label}
                    </span>
                  </li>
                ))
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

export default SingleSelectIdInput;
