"use client";

import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";
// import useOutsideClickV2 from "@/hooks/useOutsideClick";
import useScrollLock from "@/hooks/useScrollLock";
import { Option, SetState } from "@/types";
import { ChevronDown, Search, X } from "lucide-react";
import React, { useRef, useState } from "react";

export default function SearchRoleModal({
  open = true,
  onClose,
  selectedItems,
  // setSelectItems,
  setModalQuery,
  handleSelect,
  filterLabel,
  searchPlaceholder,
  menu,
}: {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
  selectedItems: Option[];
  setModalQuery: SetState<string>;
  // setSelectItems: SetState<Option[]>;
  handleSelect: (selected: Option[]) => void;
  filterLabel: string;
  searchPlaceholder: string;
  menu: Option[];
}) {
  const [search, setSearch] = useState("");
  const [checked, setChecked] = useState<Option[]>(selectedItems);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const isMenuValid = Array.isArray(menu) && menu.length > 0;

  const FilteredMenu = isMenuValid
    ? menu.filter((role) =>
        role.value.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  const toggleCheck = (role: Option) => {
    setChecked((curr) =>
      curr.some((cur) => cur.value.includes(role.value))
        ? curr.filter((r) => r.value !== role.value)
        : [...curr, role]
    );
  };

  useOutsideClickV2(modalRef, onClose);

  useScrollLock(open);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/20 bg-opacity-60 flex items-center justify-center px-2">
      <div
        ref={modalRef}
        className="bg-white rounded-lg w-full max-w-md md:max-w-lg shadow-lg"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
          <h2 className="font-bold text-black-1 text-lg">
            Search {filterLabel}
          </h2>
          <button
            aria-label="Close"
            className="text-purple-1 text-2xl rounded-full hover:scale-105"
            onClick={onClose}
          >
            {/* &times; */}
            <X size={20} />
          </button>
        </div>
        {/* Search Input */}
        <div className="px-6 pt-4">
          <div className="relative flex items-center px-2 border border-gray-5">
            <span className=" left-2 top-2 text-white opacity-60 pointer-events-none">
              <Search color={"var(--color-purple-1)"} />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setModalQuery(e.target.value);
              }}
              className="w-full rounded  text-black px-4 py-2 outline-none placeholder-black-2/60"
              placeholder={`Enter ${searchPlaceholder || ""} Here`}
            />
            <span className=" left-2 top-2 text-white opacity-60 pointer-events-none">
              <ChevronDown color="black" />
            </span>
          </div>
        </div>
        {/* Roles List */}
        <div className="px-6 pb-4">
          <ul className="border border-t-0 border-gray-4 max-h-64 overflow-y-auto px-2 scrollbar-hide">
            {FilteredMenu.map((role) => (
              <li
                key={role.value}
                className="flex items-center border-b border-gray-5 last:border-b-0 hover:bg-gray-1"
              >
                <label
                  // htmlFor={role.value}
                  className="w-full py-3 text-black-1 cursor-pointer select-none text-base"
                >
                  <input
                    type="checkbox"
                    id={role.value}
                    checked={checked.some(
                      (check) => check.value === role.value
                    )}
                    onChange={() => toggleCheck(role)}
                    className="mr-3 accent-blue-600 w-5 h-5"
                  />
                  {role.label}
                </label>
              </li>
            ))}
            {FilteredMenu.length === 0 && (
              <li className="text-gray-400 py-2 pl-1">No menu found.</li>
            )}
          </ul>
        </div>
        {/* Footer Buttons */}
        <div className="flex gap-3 px-6 pb-6">
          <button
            className="flex-1 py-2 rounded bg-gray-4 text-[#23326b] font-medium hover:bg-gray-5 transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="flex-1 py-2 rounded bg-purple-2 text-white font-medium hover:bg-purple-3 transition"
            onClick={() => {
              // Handle your submit logic
              // setSelectItems(checked);
              handleSelect(checked);
              onClose();
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

// const ROLES = [
//   {
//     id: 1,
//     label: "Consulting Manager",
//     value: "Consulting Manager",
//   },
//   {
//     id: 2,
//     label: "Research Analyst",
//     value: "Research Analyst",
//   },
//   {
//     id: 3,
//     label: "Senior Business Analyst",
//     value: "Senior Business Analyst",
//   },
//   {
//     id: 4,
//     label: "Senior Research Analyst",
//     value: "Senior Research Analyst",
//   },
//   {
//     id: 5,
//     label: "Team Lead - Pricing",
//     value: "Team Lead - Pricing",
//   },
//   {
//     id: 6,
//     label: "Team Lead- Procurement Market Intelligence",
//     value: "Team Lead- Procurement Market Intelligence",
//   },
// ];
