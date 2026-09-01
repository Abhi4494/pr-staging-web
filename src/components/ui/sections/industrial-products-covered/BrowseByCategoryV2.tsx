"use client";

// ============================================================================
// BrowseByCategoryV2
// ----------------------------------------------------------------------------
// New combined "Browse by Category" component built from the 2026-05-04 Figma.
// Replaces the old `BrowseIndustry` component on the listing pages while
// keeping the same controlled-component contract (industryList +
// onIndustrySelect) so existing PageContainers can swap it in with minimal
// wiring changes. Search row is *optional*: callers that already render a
// dedicated SearchSection can omit `onSearchChange` to hide the input.
//
// Design reference (Figma):
//   - White card, rounded-2xl, gray-4 border, padded
//   - "Browse by Category" heading in purple-1 (Lora, via global h2 styling)
//   - Description in black-2
//   - Search row: rounded-full input with magnifying-glass icon + purple-1
//     "Search" pill button (mirrors the StickySearchSection language)
//   - "Can't find your product? Contact Us →" line
//   - Divider above filter region
//   - "OR FILTER BY INDUSTRY" small uppercase label
//   - Industry pills: rounded-full, white bg w/ gray-4 border (inactive) or
//     purple-1 fill + white text (active); purple bullet between name + count
//   - Optional trailing "All Products" pill that clears the active industry
//
// CWV / a11y notes:
//   - Industry list uses a `min-h` to reserve layout space during load (CLS)
//   - Pills are real <button>s with aria-pressed for screen-reader state
//   - Search row is a real <form> so Enter submits without JS plumbing
//   - All styling is Tailwind only — no new CSS file (keeps bundle flat)
// ============================================================================

import { CSSProperties, FormEvent, useRef, useState, useEffect } from "react";
import { ArrowRight, Search as SearchIcon } from "lucide-react";
import ImageComp from "../../common/defaults/ImageComp";
import CustomLoader from "../../common/loader/LoaderV5";
import Btn from "../../common/Btn";
// Reuse the Industry type from the legacy component to keep call sites
// type-compatible (PageContainers already import `Industry` from there).
import { Industry } from "./BrowseIndustry";

/**
 * Lightweight shape for the autocomplete dropdown. Each item shows `name` as
 * the primary label and, if `link` is present, becomes a Next <Link> so the
 * router doesn't kick a full reload. Callers can also pass `onSearchResultClick`
 * for non-navigational actions (analytics, scroll-to, etc.).
 */
export type SearchResultItem = {
  id: number | string;
  name: string;
  link?: string;
  description?: string;
};

/**
 * Shared pill className for the "All Products" + each industry pill. Pulled
 * out so both buttons render identically — earlier the trailing "All Products"
 * pill used a slightly different border-radius / font-size, breaking visual
 * parity with the industry pills next to it.
 */
function pillClasses(isActive: boolean): string {
  return `inline-flex items-center gap-2 rounded-[10px] border-2 px-4 py-2 transition ${
    isActive
      ? "bg-purple-1 border-purple-1 text-white"
      : "bg-white border-gray-4 text-black-1 hover:border-purple-1"
  }`;
}

/**
 * Round a "120+ products" / "232+" / "232" style count string to the nearest
 * multiple of 5 and re-attach the `+` suffix if the original had one. Used to
 * smooth out exact API counts so pills read "230+" instead of "232+", per
 * product request 2026-05-04.
 *
 * Algorithm: standard "nearest" rounding via `Math.round(n / 5) * 5`. So
 * 232 → 230, 233 → 235, 234 → 235, 237 → 235, 238 → 240.
 *
 * Returns the input verbatim when no numeric part is present, so a malformed
 * value like "TBD" or "" passes through unchanged instead of becoming "0+".
 */
function roundCountToNearestFive(raw: string | undefined | null): string {
  if (!raw) return "";
  // Pull the first run of digits — handles "120", "120+", "120+ products".
  const match = raw.match(/(\d+)/);
  if (!match) return raw;
  const n = parseInt(match[1], 10);
  if (!Number.isFinite(n)) return raw;
  const rounded = Math.round(n / 5) * 5;
  // Preserve the "+" suffix iff the original carried one (it's the marketing
  // signal that "this is a floor, not an exact figure").
  const hasPlus = raw.includes("+");
  return `${rounded}${hasPlus ? "+" : ""}`;
}

/**
 * Sum the numeric parts of each industry's productCount string. Used to
 * auto-derive the "All Products" pill count when the caller doesn't pass an
 * explicit `allProductsCount` prop — keeps the pill self-consistent with the
 * industries shown next to it (the totals always add up).
 *
 * Industries with un-parseable counts contribute 0. The "+" suffix is added
 * by the caller (because the per-industry counts already use "+", the sum is
 * itself a floor, not an exact figure).
 */
function sumIndustryProductCounts(list: Industry[]): number {
  return list.reduce((sum, ind) => {
    const m = (ind.productCount ?? "").match(/(\d+)/);
    return sum + (m ? parseInt(m[1], 10) : 0);
  }, 0);
}

type Props = {
  // ---- industry pills (required) ------------------------------------------
  /** List of industries to render as filter pills. */
  industryList: Industry[];
  /** Called with (id, name, nextActive) — same signature as the old component. */
  onIndustrySelect: (id: number, name: string, value: boolean) => void;
  /** Show a centered loader inside the pills row instead of the empty grid. */
  isIndustryLoading?: boolean;

  // ---- search row (optional; pass onSearchChange to enable) ---------------
  /** Controlled search value. Required when `onSearchChange` is provided. */
  searchTerm?: string;
  /** Pass to enable the search input row. Omit to hide the entire row. */
  onSearchChange?: (value: string) => void;
  /** Optional submit handler (Enter key or "Search" button click). */
  onSearchSubmit?: () => void;
  /** Placeholder text inside the search input. */
  searchPlaceholder?: string;

  // ---- autocomplete dropdown (optional) -----------------------------------
  /**
   * Items to render in the floating dropdown under the search input. Pass the
   * already-filtered list (the page-level fetch is the source of truth). The
   * dropdown is only shown while the input is focused AND the helper-text
   * threshold is met.
   */
  searchResults?: SearchResultItem[];
  /** Show a loader inside the dropdown instead of results/no-results state. */
  isSearchResultsLoading?: boolean;
  /**
   * Minimum characters before search "starts". Below this, the dropdown shows
   * a helper instruction and the consumer is expected to skip the API call.
   * Defaults to 3.
   */
  searchMinChars?: number;
  /** Helper line shown in the dropdown while below the min-chars threshold. */
  searchHelperText?: string;
  /** Message when threshold is met but `searchResults` is empty. */
  noResultsText?: string;
  /** Called when a dropdown row is activated (in addition to navigation if `link` is set). */
  onSearchResultClick?: (item: SearchResultItem) => void;
  /**
   * Optional cap on rows rendered inside the dropdown. Omit to render the
   * full list (the dropdown's own `max-h-72 overflow-auto` keeps it visually
   * bounded — users scroll inside the dropdown). Pass a number to clamp.
   */
  maxResultsShown?: number;

  // ---- copy (all optional, sensible defaults) -----------------------------
  title?: string;
  description?: string;
  filterLabel?: string;
  contactLabel?: string;
  contactHref?: string;
  /** Override the line preceding the contact link. */
  contactPrefix?: string;

  // ---- "All Products" trailing pill ---------------------------------------
  showAllProductsPill?: boolean;
  allProductsCount?: string;
  /**
   * Label for the trailing pill. Defaults to "All Products" so PCR and
   * price-trend surfaces can omit the prop. Other surfaces override:
   *   - MCR reports listing → "All Reports"
   *   - Resource-center listing pages → caller-defined ("All Articles",
   *     "All Resources", etc., depending on the listing's content type)
   * The Figma copy treats this as the single source of truth for the pill —
   * none of the other strings (description / search placeholder) auto-derive
   * from it, so callers needing fully-rebranded copy override those props
   * separately.
   */
  allProductsLabel?: string;
  /** Called when the "All Products" pill is clicked (typically clears industry). */
  onAllProductsSelect?: () => void;

  // ---- layout -------------------------------------------------------------
  className?: string;
  containerClassName?: string;
  /** Optional inline style on the outer <section> (used for legacy gradients). */
  style?: CSSProperties;

  /** Show industry icon thumbnails inside pills. Figma uses pure-text pills. */
  showIndustryIcons?: boolean;
};

function BrowseByCategoryV2({
  industryList,
  onIndustrySelect,
  isIndustryLoading = false,
  searchTerm,
  onSearchChange,
  onSearchSubmit,
  searchPlaceholder = "Search by product name (e.g. Acetone, Benzene, Toluene...)",
  searchResults,
  isSearchResultsLoading = false,
  searchMinChars = 3,
  searchHelperText,
  noResultsText = "No products matched your search.",
  onSearchResultClick,
  maxResultsShown,
  title = "Browse by Category",
  description = "Search for an Industrial Product or filter by industry to view available offerings.",
  filterLabel = "OR FILTER BY INDUSTRY",
  contactLabel = "Contact Us",
  contactHref = "/contact-us",
  contactPrefix = "Can't find your product?",
  showAllProductsPill = true,
  allProductsCount,
  // Default matches the legacy hardcoded literal that lived inline at the
  // pill <span> below — keeping the default here means the 3 product /
  // price-trend surfaces don't need any wiring change to keep their
  // current copy. Only MCR (and future resource-center) callers override.
  allProductsLabel = "All Products",
  onAllProductsSelect,
  className,
  containerClassName,
  style,
  showIndustryIcons = false,
}: Props) {
  // Hide the entire search row unless the caller explicitly wires a change
  // handler — lets the 3 listing pages that already have a SearchSection opt
  // out without prop-drilling a boolean flag.
  const showSearch = onSearchChange !== undefined;

  // True when at least one industry is active. Drives the highlight state of
  // the trailing "All Products" pill (purple when nothing is selected).
  const anyActive = industryList.some((i) => i.isActive);

  // "All Products" count: prefer the explicit prop, else derive from the
  // industry list so the pill always carries a number. Sum is rounded to the
  // nearest 5 by the renderer (`roundCountToNearestFive`) for visual smoothing.
  const derivedAllCount = (() => {
    if (allProductsCount) return allProductsCount;
    const total = sumIndustryProductCounts(industryList);
    return total > 0 ? `${total}+` : "";
  })();

  // ---- dropdown visibility state ---------------------------------------
  // Track focus within the search row so the dropdown can hide when the user
  // clicks elsewhere. Using a single boolean + onFocus/onBlur on the wrapper
  // avoids the focus-trap dance of mousedown-vs-blur ordering.
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  // Hide the dropdown on outside-click. Cheaper than per-element blur logic
  // and survives keyboard navigation between input → result rows.
  useEffect(() => {
    if (!searchFocused) return;
    function onDocClick(ev: MouseEvent) {
      const node = searchWrapRef.current;
      if (node && !node.contains(ev.target as Node)) setSearchFocused(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [searchFocused]);

  const trimmedTerm = (searchTerm ?? "").trim();
  const meetsThreshold = trimmedTerm.length >= searchMinChars;

  // Default helper text mentions the threshold so users know why the list
  // is empty for short queries. Caller can override with `searchHelperText`.
  const helperLine =
    searchHelperText ??
    `Please enter at least ${searchMinChars} characters to start searching.`;

  // Dropdown is opt-in: only renders when the caller actually provides a
  // `searchResults` array. Pages that don't want autocomplete simply omit
  // the prop and the dropdown stays hidden.
  const dropdownEnabled = searchResults !== undefined;
  // Visibility is driven *only* by focus state. Earlier we OR'd in
  // `trimmedTerm.length > 0` so a typed query kept the dropdown open even
  // after focus moved away — that meant clicking outside or tabbing out did
  // nothing once the user had typed. Tying it to `searchFocused` alone fixes
  // both the outside-click-after-typing and tab-out cases.
  const showDropdown = showSearch && dropdownEnabled && searchFocused;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSearchSubmit?.();
    // Submit acts as "go to full list" — close the dropdown so the scroll
    // target is unobscured.
    setSearchFocused(false);
  }

  function handleResultActivate(item: SearchResultItem) {
    onSearchResultClick?.(item);
    setSearchFocused(false);
  }

  return (
    <section className={`stn-pad-x ${className ?? ""}`} style={style}>
      <div
        className={`bg-white border border-[#E8EBF5] rounded-2xl px-5 py-3 md:px-8 ${
          containerClassName ?? ""
        }`}
      >
        {/* ---- heading + description ----------------------------------- */}
        <div className="space-y-1.5">
          {/* <h2 className="text-purple-1 text-[25px] md:text-[28px] leading-tight">
            {title}
          </h2> */}
          <h3 className="text-purple-1 text-[25px] md:text-[28px] leading-tight">
            {title}
          </h3>
          {description ? (
            <p className="text-gray-6 text-sm md:text-base">{description}</p>
          ) : null}
        </div>

        {/* ---- search row + contact link (optional) -------------------- */}
        {showSearch ? (
          <div className="mt-5 md:mt-6 space-y-3">
            {/* Wrap form + dropdown in a relative container so the dropdown
                can be position-absolute (CLS-safe — does not push layout).
                onFocus/onBlur on the wrapper use React's focus events which
                bubble (focusin/focusout under the hood), so they fire when
                focus moves to/from any descendant — input, Search button, or
                a result row. The onBlur `relatedTarget` check distinguishes
                "focus moved to another element inside the wrapper" (keep
                open — e.g. tabbing input → button) from "focus moved out"
                (close — e.g. tabbing past the button or clicking outside). */}
            <div
              ref={searchWrapRef}
              className="relative"
              onFocus={() => setSearchFocused(true)}
              onBlur={(e) => {
                const next = e.relatedTarget as Node | null;
                if (!next || !searchWrapRef.current?.contains(next)) {
                  setSearchFocused(false);
                }
              }}
            >
              <form
                onSubmit={handleSubmit}
                className="flex flex-col md:flex-row gap-3 md:items-center"
              >
                {/* Pill-shaped input with icon. <label> gives the icon+input a
                    shared focus-within ring without an extra div wrapper. */}
                <label className="flex-1 flex items-center gap-2 bg-[#F6F3FF] border border-[#E8EBF5] rounded-xl px-4 py-2.5 md:py-3 focus-within:outline-2 focus-within:outline-purple-1">
                  <SearchIcon
                    className="w-4 h-4 text-purple-1 shrink-0"
                    aria-hidden
                  />
                  <input
                    type="search"
                    value={searchTerm ?? ""}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    placeholder={searchPlaceholder}
                    className="w-full bg-transparent text-sm md:text-base text-black-1 placeholder:text-black-3-1 focus:outline-none"
                    aria-label={searchPlaceholder}
                  />
                </label>
                <Btn
                  type="submit"
                  pressScale={0.97}
                  className="bg-purple-1 text-white font-medium text-sm md:text-base rounded-xl px-7 md:px-10 py-2.5 md:py-3 border border-transparent hover:bg-white hover:text-purple-1 hover:border-purple-1 transition"
                >
                  Search
                </Btn>
              </form>

              {/* Autocomplete dropdown. Position-absolute so it never shifts
                  the page (CLS = 0). Visible only when the search row has
                  focus or the user has typed something. The contents have
                  three modes: under-threshold helper, loader, and result list
                  (with an empty-state message when applicable). */}
              {showDropdown ? (
                <div className="absolute left-0 right-0 top-full mt-2 z-20 bg-white border border-gray-4 rounded-2xl shadow-[0_8px_24px_0_rgba(0,0,0,0.08)] overflow-hidden">
                  {!meetsThreshold ? (
                    <p className="px-4 py-3 text-sm text-black-2">
                      {helperLine}
                    </p>
                  ) : isSearchResultsLoading ? (
                    <div className="px-4 py-6 flex items-center justify-center">
                      <CustomLoader />
                    </div>
                  ) : searchResults && searchResults.length > 0 ? (
                    <ul className="max-h-72 overflow-auto divide-y divide-gray-4">
                      {/* If `maxResultsShown` is omitted, render the full list
                          — the container's max-h + overflow-auto keeps the
                          UI bounded by letting users scroll inside it. */}
                      {(maxResultsShown !== undefined
                        ? searchResults.slice(0, maxResultsShown)
                        : searchResults
                      ).map((item) => (
                        <li key={item.id}>
                          {item.link ? (
                            <Btn
                              href={item.link}
                              onClick={() => handleResultActivate(item)}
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
                              onClick={() => handleResultActivate(item)}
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
                    <p className="px-4 py-3 text-sm text-black-2">
                      {noResultsText}
                    </p>
                  )}
                </div>
              ) : null}
            </div>

            {contactLabel ? (
              <p className="text-sm text-gray-6">
                {contactPrefix}{" "}
                <Btn
                  href={contactHref}
                  pressScale={0.98}
                  className="text-purple-1 font-semibold inline-flex items-center gap-1 hover:underline"
                >
                  {contactLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden />
                </Btn>
              </p>
            ) : null}
          </div>
        ) : null}

        {/* ---- filter label + inline divider --------------------------- */}
        {/* Label and divider sit on the same row per the close-up Figma:
            label on the left, a thin horizontal rule fills the remaining
            width to the right. `flex-1` on the rule lets it stretch; the
            label has `whitespace-nowrap` so it doesn't break the layout on
            narrow viewports. Using a <span> with `h-px bg-gray-4` instead
            of <hr> avoids the default <hr> margin that would offset it. */}
        {filterLabel ? (
          <div className="mt-5 md:mt-6 flex items-center gap-4">
            <p className="text-[11px] font-bold tracking-wide text-black-1 uppercase whitespace-nowrap">
              {filterLabel}
            </p>
            <span aria-hidden className="flex-1 h-px bg-gray-4" />
          </div>
        ) : null}

        {/* ---- industry pills ------------------------------------------ */}
        {/* min-h reserves vertical space so the loader → grid transition does
            not shift the layout (CLS-friendly). 80px ~ 2 rows on mobile. */}
        <div className="mt-3 flex flex-wrap gap-2 md:gap-3 min-h-[80px]">
          {isIndustryLoading ? (
            <div className="w-full flex items-center justify-center py-4">
              <CustomLoader />
            </div>
          ) : (
            <>
              {/* "All Products" pill renders FIRST so it acts as the leading
                  / default state (matches the 2026-05-04 product request).
                  Uses the shared `pillClasses` helper so it's pixel-identical
                  to the industry pills next to it. */}
              {showAllProductsPill && industryList.length > 0 ? (
                <Btn
                  type="button"
                  onClick={() => onAllProductsSelect?.()}
                  aria-pressed={!anyActive}
                  pressScale={0.97}
                  className={pillClasses(!anyActive)}
                >
                  <span className="text-[13px] font-medium whitespace-nowrap">
                    {/* Was hardcoded "All Products"; now driven by the
                        `allProductsLabel` prop (default still "All Products")
                        so the MCR reports listing renders "All Reports" and
                        resource-center listings render whatever fits their
                        content type. */}
                    {allProductsLabel}
                  </span>
                  {derivedAllCount ? (
                    <>
                      <span
                        aria-hidden
                        className={
                          !anyActive ? "text-white/60" : "text-purple-1"
                        }
                      >
                        •
                      </span>
                      <span
                        className={`${!anyActive ? "text-white/85" : "text-gray-6"} text-xs`}
                      >
                        {/* Round to nearest 5 for visual smoothing — see
                            roundCountToNearestFive doc above. */}
                        {roundCountToNearestFive(derivedAllCount)}
                      </span>
                    </>
                  ) : null}
                </Btn>
              ) : null}

              {industryList.map(
                ({ id, name, productCount, icon, alt, isActive }) => {
                  // The API helper formats counts as "120+ products". Strip
                  // the trailing "products" so the pill matches the Figma
                  // ("Agriculture • 120+"), keep the "+" suffix, then round
                  // the numeric part to the nearest 5 (e.g. 232+ → 230+).
                  const stripped = (productCount ?? "")
                    .replace(/\s*products?\s*/i, "")
                    .trim();
                  const count = roundCountToNearestFive(stripped);

                  return (
                    <Btn
                      type="button"
                      key={id ?? name}
                      onClick={() => onIndustrySelect(id, name, !isActive)}
                      aria-pressed={!!isActive}
                      pressScale={0.97}
                      className={pillClasses(!!isActive)}
                    >
                      {/* Icon thumbnail (off by default — figma uses text-only pills) */}
                      {showIndustryIcons && typeof icon === "string" ? (
                        <ImageComp
                          defaultClassName=""
                          customClassName="w-5 h-5 object-contain"
                          src={icon}
                          width={20}
                          height={20}
                          alt={alt ?? name ?? "industry"}
                        />
                      ) : null}
                      {/* Was unconditional `whitespace-nowrap` — gated to `md:`
                          on 2026-05-05 after a 320px-viewport bug report. Long
                          industry labels like "Operating Costs, Logistics and
                          Utilities" rendered on one line are wider than the
                          smallest mobile viewport, which pushes
                          `document.scrollWidth` past viewport and crops every
                          section below the pill row on the right. Allowing the
                          label to wrap below `md` keeps the pill bounded on
                          320px while preserving the original single-line look
                          from md+ upward where there's room. The pill row
                          already uses `flex-wrap` + `min-h-[80px]` on the
                          parent, so a multi-line label inside one pill is a
                          CLS-safe layout (no shift on load). */}
                      <span className="text-[13px] font-medium sm:whitespace-nowrap">
                        {name}
                      </span>
                      {count ? (
                        <>
                          {/* Bullet separator: white-ish on active, purple on inactive */}
                          <span
                            aria-hidden
                            className={
                              isActive ? "text-white/60" : "text-purple-1"
                            }
                          >
                            •
                          </span>
                          <span
                            className={`${isActive ? "text-white/85" : "text-gray-6"} text-xs`}
                          >
                            {count}
                          </span>
                        </>
                      ) : null}
                    </Btn>
                  );
                },
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default BrowseByCategoryV2;
export type { Props as BrowseByCategoryV2Props };
