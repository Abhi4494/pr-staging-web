"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { InputChangeEvent, Option } from "@/types";
import {
  handleScrollHelper,
  highLightMatch,
  sortDataByMatch,
} from "@/utils/helpers";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";
import { useFetchPriceTrendProducts } from "@/hooks/price-trends/usePriceTrendProduct";
import CustomLoader from "../../../loader/LoaderV5";

type Props = {
  id: string;
  name: string;
  className?: string;
  dropdown?: Option[];
  loading?: boolean;
  inputContainerclass?: string;
  inputClass?: string;
  placeholder?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    countryCode?: string,
  ) => void;
  required?: boolean;
  pattern?: string;
  error?: string;
};

function PriceTrendProductsInput(props: Props) {
  const {
    id,
    name,
    className = "",
    inputContainerclass = "phone-input-wrapper",
    inputClass = "focus:outline-none ml-0",
    placeholder = "Search product",
    value = "",
    onChange,
    required = false,
    pattern,
    error = "",
    dropdown,
  } = props;

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const priceTrendProductRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [totalPages, setTotalPages] = useState(0);
  const [query, setQuery] = useState(""); // To store the query
  const [displayValue, setDisplayValue] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");

  // --- prevent duplicate calls even if React state lags ---
  const isFetchingRef = useRef(false);

  const { data } = useFetchPriceTrendProducts({
    page,
    pageSize,
    setLoading,
    setTotalPages,
    query: query,
  });

  const isProductsValid = Array.isArray(data) && data.length > 0;
  const canLoadMore = page < totalPages;

  // ---- LOAD MORE with ref guard ----
  const loadMoreProducts = useCallback(() => {
    // don't load if already fetching or no more pages
    if (isFetchingRef.current || !canLoadMore) return;

    isFetchingRef.current = true;
    setLoading(true);

    // delay to simulate async (and allow effect to fetch)
    setPage((prev) => prev + 1);
  }, [canLoadMore, setLoading]);

  // when loading completes, reset the lock
  if (!loading && isFetchingRef.current) {
    isFetchingRef.current = false;
  }

  const handleScroll = useCallback(() => {
    handleScrollHelper(
      dropdownRef,
      () => {
        requestAnimationFrame(() => {
          loadMoreProducts();
        });
      },
      0.9,
    );
  }, [loadMoreProducts]);

  const handleInputChange = (e: InputChangeEvent) => {
    setDisplayValue(e.target.value); // show product name
    setQuery(e.target.value); // Update query state
    setIsDropdownOpen(true);
    setPage(1);
    setLoading(true);
  };

  const handleDropDownChange = (dropdown: Option) => {
    setDisplayValue(dropdown.label);
    setSelectedProduct(dropdown.value);
    onChange?.({
      target: { name, value: dropdown?.id || "" },
    } as InputChangeEvent);
    setIsDropdownOpen(false);
  };

  useOutsideClickV2(priceTrendProductRef, () => {
    setIsDropdownOpen(false);
  });

  useEffect(() => {
    if (value === "") setDisplayValue("");
  }, [value]);

  // 2026-12-16: preselect. A caller that already knows the product (e.g. /priceindex/subscription?purl=...) sets the field value to
  // the product id and passes that one product as `dropdown`; show its name here. No-op for every other form (dropdown unused before).
  useEffect(() => {
    if (!value || displayValue) return;
    const pre = dropdown?.find((o) => String(o.id) === String(value));
    if (pre) {
      setDisplayValue(pre.label);
      setSelectedProduct(pre.value);
    }
  }, [value, dropdown, displayValue]);

  // This function is triggered when the element loses focus (blur)
  const handleBlur = (event: React.FocusEvent<HTMLInputElement, Element>) => {
    if (
      priceTrendProductRef.current &&
      !priceTrendProductRef.current.contains(event.relatedTarget)
    ) {
      setIsDropdownOpen(false); // Close or hide the element when focus is lost
    }
  };

  // Sort the data using the helper function
  const sortedData = sortDataByMatch(data, query); // Call the helper function

  function handleMatch(label: string, query: string) {
    const { beforeMatch, match, afterMatch } = highLightMatch(
      label,
      query.trim(),
    );
    return (
      <>
        {beforeMatch}
        <span className="bg-yellow-300">{match}</span>
        {afterMatch}
      </>
    );
  }

  return (
    <div
      ref={priceTrendProductRef}
      className={`relative ${className || ""} group`}
    >
      <div
        className={`flex focus-within:outline-1 ${
          inputContainerclass || "p-4"
        } border-b`}
        onClick={() => {
          if (inputRef && inputRef.current) {
            inputRef.current.focus();
          }
        }}
      >
        {!!selectedProduct && (
          <input
            type="hidden"
            name="cf_report_name"
            id="cf_report_name"
            value={selectedProduct}
          />
        )}
        {
          <input
            type="hidden"
            name="cf_report_segment"
            id="cf_report_segment"
            value="Price Trend Product"
          />
        }
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          placeholder={placeholder}
          className={`focus:outline-none ${inputClass || ""}`}
          value={displayValue}
          onChange={handleInputChange}
          required={required}
          pattern={pattern}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${name}-error` : undefined}
          onFocus={() => setIsDropdownOpen(true)}
          onBlur={handleBlur}
        />
        <div>{isDropdownOpen ? <ChevronUp /> : <ChevronDown />}</div>
      </div>

      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          className="z-1 absolute bg-white w-full overflow-y-auto max-h-60 translate-y-1 border border-t-0 border-gray-4 hidden group-focus-within:block"
          onScroll={handleScroll}
        >
          <ul className="bg-white divide-y divide-gray-4 px-2">
            {isProductsValid ? (
              <>
                {sortedData.map((dropdown: Option, index: number) => (
                  <li
                    key={index}
                    className="flex gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer"
                    tabIndex={0}
                    onClick={() => handleDropDownChange(dropdown)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleDropDownChange(dropdown);
                    }}
                  >
                    <span>
                      {handleMatch(dropdown.label, displayValue.trim())}
                    </span>
                  </li>
                ))}

                {loading && (
                  <li className="py-4 text-center text-gray-500 flex justify-center items-center">
                    <CustomLoader width="30px" height="30px" />
                  </li>
                )}
              </>
            ) : (
              <li className="p-2 text-black-2 hover:bg-gray-200 cursor-pointer">
                No products found.
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default PriceTrendProductsInput;

// function handleMatch(label: string, query: string) {
//   const { beforeMatch, match, afterMatch } = highLightMatch(
//     label,
//     query.trim()
//   );
//   return (
//     <>
//       {beforeMatch}
//       <span className="bg-yellow-300">{match}</span>
//       {afterMatch}
//     </>
//   );
// }
