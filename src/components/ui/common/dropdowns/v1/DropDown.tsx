import { ChevronDown, ChevronUp } from "lucide-react";
import React, { useState, useRef } from "react";
import Btn from "../../Btn";

type DropdownProps = {
  options?: {
    id: number | string;
    label: string;
    value: string;
  }[];
  onSelect?: (option: string) => void; // Function to call when an option is selected
  label?: string; // Optional label for the dropdown button
};

const CustomDropdown: React.FC<DropdownProps> = ({
  options,
  onSelect,
  label = "Select an option",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(label);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    onSelect?.(option); // Call the onSelect callback
    setIsOpen(false); // Close the dropdown after selection
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsOpen(false); // Close dropdown on Escape key press
    }
  };

  return (
    <div
      className="relative inline-block"
      onKeyDown={handleKeyDown}
      ref={dropdownRef}
    >
      <Btn
        onClick={toggleDropdown}
        aria-haspopup="listbox"
        aria-expanded={isOpen ? "true" : "false"}
        pressScale={0.98}
        className=" flex gap-2 justify-between px-4 py-2 border border-gray-4 rounded-lg bg-gray-1 text-black-1"
      >
        {selectedOption}
        {isOpen ? <ChevronUp /> : <ChevronDown />}
      </Btn>
      {options && options.length > 0 ? (
        <div>
          {isOpen && (
            <ul
              role="listbox"
              className={` absolute left-0 mt-2 w-full bg-white border border-gray-2 rounded-xl shadow-[4px_8px_12px_4px_rgba(238, 238, 238, 0.57)] max-h-60 overflow-y-auto z-10`}
              aria-labelledby="dropdown-button"
            >
              {options?.map((option, index) => {
                const { label, value } = option;
                return (
                  <li
                    key={index}
                    role="option"
                    aria-selected={selectedOption === value}
                    onClick={() => handleOptionClick(value)}
                    className={`${
                      selectedOption === value
                        ? "bg-gray-1 text-purple-1"
                        : " text-black-1"
                    } px-4 py-2 cursor-pointer hover:bg-gray-200 focus:bg-gray-300`}
                  >
                    {label}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : (
        isOpen && (
          <div className="absolute left-0 mt-2 w-full text-base truncate text-red-500 bg-white border border-gray-300 rounded-md shadow-lg p-2 z-10">
            No Options Available
          </div>
        )
      )}
    </div>
  );
};

export default CustomDropdown;
