"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import Btn from "./Btn";
import CustomLoader from "./loader/LoaderV5";

export type SearchDropdownItem = {
  id: number | string;
  name: string;
  link?: string;
  description?: string;
};

type Props = {
  /** The existing search input + button markup, rendered unchanged. */
  children: ReactNode;
  searchTerm: string;
  /** Pass the fetched suggestions; leave undefined to keep the dropdown hidden. */
  results?: SearchDropdownItem[];
  loading?: boolean;
  minChars?: number;
  helperText?: string;
  noResultsText?: string;
  onItemClick?: (item: SearchDropdownItem) => void;
  /** Extra classes on the floating dropdown panel (e.g. to widen/narrow it per banner). */
  panelClassName?: string;
};

// see note 1
function SearchWithSuggestions({
  children,
  searchTerm,
  results,
  loading = false,
  minChars = 3,
  helperText,
  noResultsText = "No results found.",
  onItemClick,
  panelClassName,
}: Props) {
  const [focused, setFocused] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!focused) return;
    function onDocClick(ev: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(ev.target as Node)) {
        setFocused(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [focused]);

  const trimmedTerm = searchTerm.trim();
  const meetsThreshold = trimmedTerm.length >= minChars;
  const showDropdown = focused && results !== undefined;

  function handleActivate(item: SearchDropdownItem) {
    onItemClick?.(item);
    setFocused(false);
  }

  return (
    <div
      ref={wrapRef}
      className="relative"
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (!next || !wrapRef.current?.contains(next)) setFocused(false);
      }}
      // see note 2
      onClick={(e) => {
        if ((e.target as HTMLElement).tagName !== "INPUT") setFocused(false);
      }}
    >
      {children}
      {showDropdown ? (
        <div
          className={`absolute left-0 right-0 top-full mt-2 z-20 bg-white border border-gray-4 rounded-2xl shadow-[0_8px_24px_0_rgba(0,0,0,0.08)] overflow-hidden text-left ${
            panelClassName ?? ""
          }`}
        >
          {!meetsThreshold ? (
            <p className="px-4 py-3 text-sm text-black-2">
              {helperText ??
                `Please enter at least ${minChars} characters to start searching.`}
            </p>
          ) : loading ? (
            <div className="px-4 py-6 flex items-center justify-center">
              <CustomLoader />
            </div>
          ) : results && results.length > 0 ? (
            <ul className="max-h-72 overflow-auto divide-y divide-gray-4">
              {results.map((item) => (
                <li key={item.id}>
                  {item.link ? (
                    <Btn
                      href={item.link}
                      onClick={() => handleActivate(item)}
                      pressScale={0.98}
                      dim
                      className="block px-4 py-2.5 text-sm text-black-1 hover:bg-gray-1 hover:text-purple-1 transition"
                    >
                      {item.name}
                      {item.description ? (
                        <span className="block text-xs text-black-2 mt-0.5">
                          {item.description}
                        </span>
                      ) : null}
                    </Btn>
                  ) : (
                    <Btn
                      type="button"
                      onClick={() => handleActivate(item)}
                      pressScale={0.98}
                      dim
                      className="block w-full text-left px-4 py-2.5 text-sm text-black-1 hover:bg-gray-1 hover:text-purple-1 transition"
                    >
                      {item.name}
                      {item.description ? (
                        <span className="block text-xs text-black-2 mt-0.5">
                          {item.description}
                        </span>
                      ) : null}
                    </Btn>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-sm text-black-2">{noResultsText}</p>
          )}
        </div>
      ) : null}
    </div>
  );
}

export default SearchWithSuggestions;

/* NOTES

[1] This is a standalone extraction of the autocomplete-dropdown visuals and
focus/outside-click behaviour already live on the RD listing pages (reports,
resource-center, industrial-products-list) inside
`industrial-products-covered/BrowseByCategoryV2.tsx` (lines ~249-439 there) —
2026-09-09, built to bring the identical "type → white suggestions box
appears below the input" behaviour to the news-and-articles and blog listing
search bars, whose banners don't render the rest of BrowseByCategoryV2 (no
industry-pills card, no "Browse by Category" heading — just a search box on
a hero banner), so wrapping the whole component wasn't an option. Kept as its
own file rather than refactoring BrowseByCategoryV2 to consume it, since that
component has 3 live RD callers and touching it risked an unrelated
regression for zero benefit here.

Behaviourally identical to the BrowseByCategoryV2 dropdown: position-absolute
panel (CLS-safe, never shifts layout), visible only while the wrapping div
has focus (input, button, or a result row — React's onFocus/onBlur bubble),
closes on outside click or on activating a result, three content states
(below min-chars helper text, loading spinner, results list / no-results
message). Caller owns the input/button markup as `children` and fetches its
own `results` (independent debounced call, same pattern PCR's
`pcr/ProductSearch.tsx` already uses) — this component is purely
presentational + focus-state, it never fetches anything itself.

[2] Bug fix (2026-09-09) — clicking the "Search" button never closed the
dropdown. Both callers (blog + news banners) wrap a plain `<button>` that
calls its own `onBtnClick`/`onClick`, not a form submit, so there was no
event that told this component the primary search action had fired. The
outside-click listener didn't help either, since the button lives INSIDE
`wrapRef`. Result rows already close on activation (`handleActivate` calls
`setFocused(false)`); the search button had no equivalent. Fixed generically
at the wrapper: any click whose target isn't the `<input>` itself now closes
the dropdown — covers the search button and (redundantly, harmlessly) result
rows. Mirrors `BrowseByCategoryV2`'s `handleSubmit` closing the dropdown on
form submit, adapted for children that aren't a `<form>`.

*/
