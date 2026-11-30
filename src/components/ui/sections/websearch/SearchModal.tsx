"use client";
import { ChevronUp, Search, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import { fetchWebSearch } from "@/lib/websearch/api";
import {
  ApiData,
  CostReportItem,
  IndustryReportItem,
  NewsArticleItem,
  PCRMergedSearchItem,
  PriceTrendItem,
  // ReportItem, // only used by the commented-out flat-`Reports` mapping kept for revert
  WebSearch,
} from "@/interfaces";
import { useDebounce } from "@/hooks/useDebounce";
import CustomLoader from "../../common/loader/LoaderV5";
import Button from "../../common/Button";
import Btn from "../../common/Btn";
import { useStaticPageData } from "@/hooks/useStaticPageData";
import useAuth from "@/hooks/useAuth";
// import Loader from "../../common/Loader";  // Assuming you have a Loader component

const anchorTitles = [
  {
    id: 1,
    // label: "PCR Products",
    label: "Production Cost Products",
    url: "/products/industrial-products-covered",
    show: false,
  },
  {
    id: 2,
    // label: "PCR Reports",
    label: "Production Cost Reports",
    url: "/cost-analysis",
    show: true,
  },
  {
    id: 3,
    // label: "MCR Reports",
    label: "Manufacturing Plant Project Reports",
    url: "/reports",
    show: true,
  },
  {
    id: 4,
    label: "Price Trends",
    url: "/resource-center",
    show: true,
  },
  {
    id: 5,
    label: "News & Articles",
    url: "/news-and-articles",
    show: true,
  },
  {
    id: 6,
    label: "Newsletter",
    url: "#",
    show: false,
  },
  {
    id: 7,
    label: "Digital Tool",
    url: "/digital-solutions",
    show: true,
  },
];

function AnchorGroup() {
  return (
    <div className="col-span-full mx-auto">
      <h2 className="mob-sm:hidden text-center mb-4 text-lg md:text-3xl md:leading-10">
        Explore Our Diverse Range Of Offerings
      </h2>
      <div className="anchor-group flex flex-wrap justify-center mx-auto gap-4 lg:gap-6">
        {anchorTitles.map((anchor, index) => {
          return (
            <Btn
              key={index}
              href={anchor.url}
              pressScale={0.97}
              className={`search-links text-center p-2 border border-black/40 hover:text-white hover:bg-blue-1 rounded-3xl ${
                anchor.show ? "" : "hidden"
              }`}
            >
              {anchor.label}
            </Btn>
          );
        })}
      </div>
    </div>
  );
}

// Number of results to display per category
// Commented out: the per-category display cap was removed (see the disabled
// `.slice(0, RESULTS_PER_CATEGORY)` below) so the modal now renders every
// result the websearch API returns. Kept here for an easy revert.
// const RESULTS_PER_CATEGORY = 10;
// Minimum characters required before triggering search
const MIN_SEARCH_CHARS = 3;

// Escape characters that have special meaning inside a RegExp so the user's
// raw query (e.g. "ferro-silicon (75%)") is matched literally, not as a pattern.
const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Splits `text` on every (case-insensitive) occurrence of any word in the
 * search query and wraps the matched fragments in a themed <mark>. Returns the
 * original string untouched when there is nothing to highlight.
 */
const highlightMatch = (text: string, query: string): React.ReactNode => {
  const trimmed = query.trim();
  if (!text || !trimmed) return text;

  // Match the full query first, then individual words, so multi-word queries
  // light up both the exact phrase and its parts. Longest-first ordering keeps
  // the phrase match from being pre-empted by a shorter word match.
  const terms = Array.from(
    new Set(
      [trimmed, ...trimmed.split(/\s+/)]
        .map((t) => t.trim())
        .filter(Boolean),
    ),
  ).sort((a, b) => b.length - a.length);

  if (terms.length === 0) return text;

  const pattern = `(${terms.map(escapeRegExp).join("|")})`;
  // `splitRegex` keeps the matched fragments (capture group); `testRegex` is a
  // separate non-global instance so its lastIndex never advances mid-loop.
  const splitRegex = new RegExp(pattern, "gi");
  const testRegex = new RegExp(`^${pattern}$`, "i");
  const parts = text.split(splitRegex);

  return parts.map((part, index) =>
    testRegex.test(part) ? (
      // Light-purple (--light-purple) wash with darker-purple text — on theme
      // and legible against the purple-1 link colour the name is rendered in.
      <mark
        key={index}
        className="bg-purple-lg/40 text-purple-2 font-semibold rounded-[3px] px-0.5"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
};

export default function SearchModal({ isOpen }: { isOpen: boolean }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<
    WebSearch["result"] | null
  >(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const controllerRef = useRef<AbortController | null>(null);
  // Ref to the search <input>. Used purely so we can programmatically focus
  // the field on mount — the user lands on /websearch *to* search, so making
  // them click into the box first is a wasted interaction.
  const inputRef = useRef<HTMLInputElement>(null);

  const isUserLoggedIn = useAuth();

  // Autofocus the search input the moment the modal becomes visible. We do
  // this via ref + useEffect rather than the native `autoFocus` prop because:
  //   1) `autoFocus` is a React-only convenience and can be unreliable when
  //      the input is mounted inside a conditionally-rendered modal/section.
  //   2) Calling `.focus()` explicitly here lets us re-trigger focus if
  //      `isOpen` ever flips from false → true in the future (today it is
  //      hard-coded to `true` in WebSearchContainer, but this future-proofs
  //      the behaviour if the modal is ever toggled).
  // No CLS impact — focusing an already-rendered input does not change
  // layout, only the active element / caret position.
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const onClose = () => {
    if (window.history.length > 1) {
      window.history.back(); // Go to the previous page in history
    } else {
      window.location.href = "/"; // Redirect to the homepage (or a default page) if no previous page
    }
  };
  useEffect(() => {
    if (isOpen) {
      document.body.style.position = "relative";
      if (
        searchTerm === "" ||
        searchResults === null ||
        searchResults.every((result) => result.data.length === 0)
      ) {
        document.body.style.overflowY = "hidden";
      } else {
        document.body.style.overflowY = "auto";
      }
    } else {
      document.body.style.position = "";
      document.body.style.overflowY = "";
    }

    return () => {
      document.body.style.position = ""; // Cleanup when the component unmounts
      document.body.style.overflowY = "";
    };
  }, [isOpen, searchTerm, searchResults]);

  const debounceResults = useDebounce(async (value: string) => {
    if (!loading) setLoading(true);
    setErrorMsg(""); // Reset error message before fetching
    const apiBody = {
      search_text: value.trim(),
    };
    const apiParams = {};
    const controller = new AbortController();
    const signal = controller.signal;

    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    controllerRef.current = controller;

    try {
      const response = await fetchWebSearch(apiBody, apiParams, signal);
      if (response && response.statusCode === 200 && response.data) {
        setErrorMsg("");
        const results: ApiData = response.data;
        const {
          cost_report: costReport = [],
          // `Reports` (flat PCR-report list) is no longer rendered — the
          // Production Cost Reports section now derives its rows from the
          // nesting inside `cost_report` (websearch API update 2026-08). The
          // destructure is kept (API still sends the key) for an easy revert.
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          Reports: reports = [],
          PriceTrends: priceTrend = [],
          IndustryReports: indReports = [],
          NewsArticlesList: newsArticles = [],
        } = results;

        const resultArray: WebSearch["result"] = [
          {
            id: 1,
            // title: "PCR Products",
            title: "Production Cost Products",
            data: (costReport ?? []).map((data: CostReportItem) => ({
              ...data,
              id: data.ProductID,
              name: data.Name,
            })),
            prefix: "production-cost-report-store",
          },
          {
            id: 2,
            // title: "PCR Reports",
            title: "Production Cost Reports",
            // websearch API update (2026-08): `cost_report` products now embed
            // their related PCR reports in `pcr_report_list` (same nesting the
            // /products/industrial-products-covered route consumes). This
            // section now renders from that nesting instead of the flat
            // `Reports` key (which the API still returns for back-compat):
            //   - product WITH nested reports  → render each report, linking
            //     to /cost-analysis/<report-url> (same as before)
            //   - product WITHOUT any report   → render the product itself as
            //     `Name + HeadingForProductionCost`, linking to
            //     /production-cost-report-store/<product-url>
            // Because the two row kinds link under different prefixes, every
            // row is stamped with its own `prefix`, which overrides the
            // section-level `prefix` in the <Link> below.
            // Old behaviour (flat `Reports` key) kept for an easy revert:
            // data: (reports ?? []).map((data: ReportItem) => ({
            //   ...data,
            //   id: data.PCReportID,
            //   name: data.Name,
            // })),
            // Runtime guards (types describe the contract, not what the API
            // can actually send): Array.isArray re-checks `cost_report` isn't
            // a malformed non-array, and .filter(Boolean) drops null/undefined
            // entries inside it so `product.pcr_report_list` below can never
            // throw on a null row.
            data: (Array.isArray(costReport) ? costReport : [])
              .filter(Boolean)
              .flatMap((product: CostReportItem): PCRMergedSearchItem[] => {
                // `pcr_report_list` can be null OR an empty array when the
                // product has no published PCR report — treat both (and any
                // malformed non-array value) the same via Array.isArray.
                const nestedReports = Array.isArray(product.pcr_report_list)
                  ? product.pcr_report_list
                  : [];
                if (nestedReports.length > 0) {
                  return nestedReports.filter(Boolean).map((report) => ({
                    ...report,
                    id: report.PCReportID,
                    name: report.Name,
                    prefix: "cost-analysis",
                  }));
                }
                return [
                  {
                    ...product,
                    id: product.ProductID,
                    // Product row label = `Name + Heading` (space-joined),
                    // falling back to `Name` alone when the heading is
                    // missing/empty so there is no dangling separator —
                    // mirrors the Price Trends `Name + Heading` pattern.
                    // Both sides checked so a missing `Name` can never
                    // stringify into a literal "undefined ..." label.
                    name:
                      product.Name && product.HeadingForProductionCost
                        ? `${product.Name} ${product.HeadingForProductionCost}`
                        : product.Name,
                    prefix: "production-cost-report-store",
                  },
                ];
              }),
            prefix: "cost-analysis",
          },
          {
            id: 3,
            // title: "MCR",
            title: "Manufacturing Plant Project Reports",
            data: (indReports ?? []).map((data: IndustryReportItem) => ({
              ...data,
              id: data.ReportId,
              name: data.Title,
            })),
            prefix: "reports",
          },
          {
            id: 4,
            title: "Price Trends",
            data: (priceTrend ?? []).map((data: PriceTrendItem) => ({
              ...data,
              id: data.ProductID,
              // websearch API update: the displayed label is now `Name + Heading`
              // (space-joined). When `Heading` is missing/empty we fall back to
              // `Name` alone so there is no dangling separator.
              // name: data.Name,  // ← old behaviour: name only (pre API update)
              name: data.Heading
                ? `${data.Name} ${data.Heading}`
                : data.Name,
              Url: isUserLoggedIn
                ? data.Url
                : data.Url.includes("-price-trends")
                  ? data.Url
                  : data.Url + "-price-trends",
            })),
            prefix: isUserLoggedIn
              ? "price-trend-dashboard"
              : "resource-center",
          },
          {
            id: 5,
            title: "News Letters",
            // data: (newsArticles ?? []).map((data: NewsArticleItem) => ({
            //   ...data,
            //   name: data.Title,
            // })),
            data: [],
            prefix: "#",
          },
          {
            id: 6,
            title: "News & Articles",
            data: (newsArticles ?? []).map((data: NewsArticleItem) => ({
              ...data,
              id: data.ArticleID,
              name: data.Title,
            })),
            prefix: "news-and-articles",
          },
        ];

        setSearchResults(resultArray);
      } else {
        setErrorMsg("No results found or failed to fetch data.");
      }
    } catch (err) {
      if (
        typeof err === "object" &&
        err !== null &&
        "name" in err &&
        (err as { name?: string }).name !== "AbortError"
      ) {
        console.error("Error fetching search results:", err);
        setErrorMsg("An error occurred while fetching the data.");
      }
    } finally {
      setLoading(false);
    }
  }, 300);

  // const removedResults = ["PCR Products", "News Letters"];
  const removedResults = ["Production Cost Products", "News Letters"];
  const grid = Math.abs(Number(searchResults?.length) - removedResults.length);

  const apiBody = {
    slug: "websearch",
  };

  const defaultH1Text = "Procurement Resource Search Tools";
  const defaultBreadCrumb = "";

  const { h1Text } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    // Old positioning (kept for revert): absolute overlay — dated from when this
    // modal sat on top of chrome-ful pages and had to cover the header/footer.
    // /websearch's route group (site)/(websearch) renders NO header/footer, so
    // the overlay covered nothing while taking the results out of normal flow:
    // <body>'s in-flow height ended ~1 viewport down, which broke the site-wide
    // `sticky bottom-0` cookie strip (it clamps inside body's in-flow box and
    // was left stranded mid-page once results overflowed past it).
    // <section className="absolute h-full top-0 left-0 w-full z-9999 bg-white flex stn-pad-x">
    // New: normal-flow full-width section; min-h-screen preserves the
    // full-viewport white surface, and in-flow results now give <body> its real
    // height so the sticky cookie strip pins to the viewport bottom correctly.
    <section className="relative min-h-screen w-full z-9999 bg-white flex stn-pad-x">
      <div className="w-full mt-10">
        <Btn
          className="absolute top-4 right-5 text-gray-400 hover:text-gray-800 text-6xl font-medium scale-120"
          onClick={onClose}
          aria-label="Close"
          pressScale={0.9}
        >
          <X size={25} />
        </Btn>
        <div className="flex flex-col items-center mb-6">
          <h1 className="text-[25px] md:text-3xl lg:text-5xl text-center mb-2">
            {h1Text || "Procurement Resource Search Tools"}
          </h1>
          <p className="text-gray-600 text-center md:text-xl mb-2 md:mb-5">
            Search for an Industrial Product and Check Procurement Resource
            Offerings
          </p>
        </div>
        <div className="relative flex gap-3 p-2 rounded-[80px] border border-gray-2 mb-6 justify-center focus-within:outline-1">
          <input
            id="global-search"
            name="global-search"
            type="search"
            // ref + autoFocus together: ref drives the useEffect-based focus
            // (reliable across mounts), while `autoFocus` provides a belt-
            // and-braces hint for the very first hydration tick so there is
            // zero perceptible delay before the caret lands in the field.
            ref={inputRef}
            autoFocus
            placeholder="Search for reports, news & articles"
            className="md:pl-6 pl-2 w-full focus:outline-none"
            onChange={(e) => {
              const value = e.target.value;
              setSearchTerm(value);
              if (value.length >= MIN_SEARCH_CHARS) {
                setLoading(true);
                debounceResults(value);
              } else {
                setSearchResults(null);
                setErrorMsg("");
              }
            }}
            value={searchTerm}
          />
          {
            <Btn
              type="button"
              pressScale={0.9}
              className={`"absolute -z-1 bg-blue-1 hover:bg-[#6b38b1] text-white rounded-[40px] p-[10px_19px] ${
                searchTerm === "" ? "opacity-100" : "opacity-0 w-0"
              }`}
              onClick={() => setSearchTerm("")}
            >
              <Search />
            </Btn>
          }
        </div>
        {searchTerm === "" ? (
          <AnchorGroup />
        ) : searchTerm.length < MIN_SEARCH_CHARS ? (
          <div className="col-span-full mx-auto text-center">
            <Search size={40} className="text-gray-300 mb-3 mx-auto" />
            <p className="text-gray-500 text-lg">
              Please enter at least {MIN_SEARCH_CHARS} characters to start
              searching
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Try searching for a product, report, or commodity name
            </p>
          </div>
        ) : (
          <div
            className={`mx-auto grid grid-cols-1 sm:grid-cols-${Math.floor(
              grid / 2,
            )} md:grid-cols-${Math.ceil(grid / 2)} xl:grid-cols-${grid} gap-6`}
          >
            {loading ? (
              <div className="col-span-full flex justify-center items-center py-10">
                <CustomLoader />
              </div>
            ) : errorMsg && searchTerm !== "" ? (
              <>
                <NoSearchResults className="col-span-full truncate md:items-center md:justify-center h-40" />
              </>
            ) : searchResults &&
              searchResults.some(
                (result) =>
                  !removedResults.includes(result.title) &&
                  result.data.length > 0,
              ) ? (
              searchResults.map((result) => (
                <div
                  key={result.id}
                  className={`mb-[50px] ${
                    removedResults.includes(result.title) ? "hidden" : ""
                  }`}
                >
                  <div className="flex items-center mb-2">
                    <h3 className="font-medium text-black text-lg">
                      {result.title}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {result.data.length === 0 ? (
                      <NoSearchResults
                        defaultClass={false}
                        className="flex-col pl-0"
                      />
                    ) : (
                      <>
                        {result.data
                          // .slice(0, RESULTS_PER_CATEGORY)
                          .map((item) => (
                            <li
                              key={item.id}
                              className={`text-purple-1 text-sm hover:text-purple-2 cursor-pointer ${result.prefix==="reports"?"line-clamp-2":""}`}
                            >
                              {/* Per-item `prefix` (set by the merged
                                  Production Cost Reports section) wins over
                                  the section-level prefix; every other
                                  section leaves it undefined so behaviour is
                                  unchanged there. */}
                              <Btn
                                href={`/${item.prefix ?? result.prefix}/${item.Url}`}
                                pressScale={0.98}
                              >
                                {highlightMatch(item.name, searchTerm)}
                              </Btn>
                            </li>
                          ))}
                        <Button
                          // View All now carries the typed query to the
                          // listing page as ?search= so its search box is
                          // prefilled and the listings arrive pre-filtered
                          // (listing side reads it via useSearchQuerySeed).
                          // Exceptions that keep the plain link:
                          //   - "price-trend-dashboard" (logged-in Price
                          //     Trends) — user decision 2026-08-13: only the
                          //     public /resource-center gets the param;
                          //   - "#" (hidden News Letters section) — never a
                          //     real route.
                          // Old behaviour kept for revert:
                          // link={`/${result.prefix}`}
                          link={
                            result.prefix === "price-trend-dashboard" ||
                            result.prefix === "#"
                              ? `/${result.prefix}`
                              : `/${result.prefix}?search=${encodeURIComponent(
                                  searchTerm.trim(),
                                )}`
                          }
                          className="flex gap-1 w-fit group"
                          label={"View All"}
                          labelclassName={"capitalize text-purple-1"}
                          Icon={ChevronUp}
                          iconClassNames="rotate-90 bg-purple-2 text-white scale-90 transition-transform group-hover:translate-x-3"
                        />
                      </>
                    )}
                  </ul>
                </div>
              ))
            ) : searchResults === null || searchTerm === "" ? (
              <AnchorGroup />
            ) : (
              <div className="col-span-full flex justify-center">
                <NoSearchResults
                  defaultClass={false}
                  className="flex-col pl-0"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
