"use client";

// Legacy filter (kept for `Industry` type + commented JSX revert path).
import BrowseIndustry, {
  Industry,
} from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
// New combined search + industry-filter component (figma 2026-05-04).
import BrowseByCategoryV2 from "@/components/ui/sections/industrial-products-covered/BrowseByCategoryV2";
// Legacy dark-purple SearchSection — JSX usage commented below; import kept
// so reverting is a one-line uncomment.
import SearchSection from "@/components/ui/sections/price-trend-coverage/SearchSection";
import PriceTrendCoverageBanner from "@/components/ui/sections/price-trend-coverage/Banner";
import Coverage from "@/components/ui/sections/price-trend-coverage/Coverage";
import OurMethod from "@/components/ui/sections/price-trends/OurMethod";
import { CSSProperties, useEffect, useRef, useState, useCallback } from "react";
import ProductList from "@/components/ui/sections/price-trend-coverage/ProductList";
import { loadIndustries, loadProducts } from "@/utils/api.helpers";
import { Price_Trend_Product_TYPE } from "@/types";
import CustomPagination from "@/components/ui/common/CustomPagination";
import { useDebounce } from "@/hooks/useDebounce";
import { useSearchQuerySeed } from "@/hooks/useSearchQuerySeed";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import { handleScrollIntoView } from "@/utils/helpers";
import { useSearchParams } from "next/navigation";
import { StaticPageData } from "@/interfaces";
// Mirrors the auth-aware URL the ProductList below uses (logged-in users go
// to the dashboard, anonymous visitors go to the public price-trends page).
import useAuth from "@/hooks/useAuth";
// 2026-07-10 — pilot-slug guard retired with the /price-trends/[slug] clean-room
// EXPERIMENT (backed up to dummy/old-code/2026-07-10/price-trends-slug-experiment).
// The autocomplete dropdown below now uses the same guard-free /resource-center
// fall-through as the product grid, so the two stay in lockstep.
// OLD (preserved per never-delete-old-code rule):
//   import { isPriceTrendPilotSlug } from "@/lib/price-trends/pilotProducts";

type Product = Price_Trend_Product_TYPE;

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

const DEFAULT_PAGE_SIZE = 100;
// Min-chars threshold for the autocomplete dropdown + API call gate. Mirrors
// the value passed to BrowseByCategoryV2 so helper text and fetch behaviour
// stay in sync.
const SEARCH_MIN_CHARS = 3;

// Intentional no-op references: keep legacy imports/constants addressable so
// the commented-out JSX above can be re-enabled with a one-line revert.
void BrowseIndustry;
void SearchSection;
void INDUSTRY_BG;
void CustomLoader;

export default function PageContainer({ h1Text, breadCrumb }: StaticPageData) {
  const defaultH1Text = "Price Trend Coverage";
  const defaultBreadCrumb = "Resource Center";

  const searchParams = useSearchParams();
  const categoryId = searchParams.get("cat");
  // Read login state at the page level so the autocomplete dropdown links
  // line up exactly with whatever the ProductList below renders. (Auth
  // returns false on first render, then settles to the real value once the
  // /api/auth check resolves — same as ProductList itself, so the two stay
  // consistent.)
  const isUserLoggedIn = useAuth();

  const [searchTerm, setSearchTerm] = useState("");

  // Mount-only seed from the ?search= param appended by the websearch
  // "View All" button (2026-08-13; anonymous /resource-center only — the
  // logged-in /price-trend-dashboard destination intentionally gets no
  // param). Prefills the search box and folds into the first debounced fetch
  // (the initial empty-term call is collapsed by the debounce timer). The
  // hook ignores params under 3 chars, matching SEARCH_MIN_CHARS above.
  const seededFromUrl = useSearchQuerySeed(setSearchTerm);
  // One-shot guard for the seeded-landing scroll below — scroll exactly once
  // (first seeded results render), never on later loading flips from the
  // user's own typing / pagination / industry clicks.
  const seededScrollDoneRef = useRef(false);

  const [industryList, setIndustryList] = useState<Industry[]>([]);
  const [activeIndustry, setActiveIndustry] = useState<number | null>(null);
  const [productList, setProductList] = useState<Product[]>([]);
  const [displayIndustry, setDisplayIndustry] = useState("show");
  const [isIndustryLoading, setIsIndustryLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState(1);
  const controllerRef = useRef<AbortController | null>(null);

  const [loading, setLoading] = useState(true);

  const productListRef = useRef<HTMLDivElement>(null);
  // `loadInitialData` below already fetches the product list alongside
  // industries. Without this guard, its own `setIsIndustryLoading(false)`
  // flips the filter-effect's `isIndustryLoading` dependency, firing a
  // second, redundant fetch of the same page immediately after mount (and
  // again on every `categoryId` change). Set right before that flip so the
  // very next filter-effect run is skipped once, then consumed.
  const skipNextFilterFetchRef = useRef(true);

  const handleIndustryFilter = useCallback(
    async (id: number, name: string, isActive: boolean) => {
      setLoading(true);
      setIndustryList((prev) =>
        prev.map((industry) => ({
          ...industry,
          isActive: industry.id === id ? isActive : false,
        })),
      );
      setActiveIndustry(isActive ? id : null);
      setPage(1);

      handleScrollIntoView(productListRef, "start", "smooth", "start");
    },
    [],
  );

  const fetchPriceTrendProducts = useDebounce(
    async (
      currentPage: number,
      pageSize: number,
      industry: number | null,
      search?: string,
    ) => {
      setLoading(true);
      const apiParams = {
        page: currentPage,
        limit: pageSize,
      };
      const apiBody = {
        product_type: "price-trend",
        category_id: !!industry ? industry : "",
        search_text: search ?? "",
      };
      const controller = new AbortController();
      const signal = controller.signal;

      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      controllerRef.current = controller;
      const response = await loadProducts(apiBody, apiParams, signal);
      if (response && response.statusCode === 200) {
        const { products, totalPages } = response;
        setProductList(products);
        setTotalPages(totalPages);
        setLoading(false);
      } else {
        setProductList([]);
        setLoading(false);
        setTotalPages(0);
      }
    },
    300,
  );

  useEffect(() => {
    const loadInitialData = async () => {
      setIsIndustryLoading(true);
      setLoading(true);

      const categoryIdNumber = categoryId ? Number(categoryId) : null;

      const [industriesRes, productsRes] = await Promise.allSettled([
        // "pt" — count shown next to each industry tile reflects the number
        // of price-trend products in that category, not the PCR catalog.
        loadIndustries("pt"),
        loadProducts(
          {
            product_type: "price-trend",
            category_id: categoryIdNumber || "",
            search_text: "",
          },
          {
            page: 1,
            limit: DEFAULT_PAGE_SIZE,
          },
        ),
      ]);

      if (industriesRes.status === "fulfilled") {
        const industries = industriesRes.value;
        if (industries.length === 0) {
          setDisplayIndustry("hide");
        } else {
          setDisplayIndustry("show");
        }
        setIndustryList(
          industries.map((industry: Industry) => ({
            ...industry,
            isActive: Number(industry.id) === categoryIdNumber,
          })),
        );
        setActiveIndustry(categoryIdNumber);
      }

      if (
        productsRes.status === "fulfilled" &&
        productsRes.value?.statusCode === 200
      ) {
        const { products, totalPages } = productsRes.value;
        setProductList(products);
        setTotalPages(totalPages);
      }

      skipNextFilterFetchRef.current = true;
      setIsIndustryLoading(false);
      setLoading(false);
    };

    loadInitialData();
  }, [categoryId]);

  // Fetch products on any filter change (debounced)
  useEffect(() => {
    if (isIndustryLoading) return;
    // `loadInitialData` above just fetched this exact page (mount, or a
    // `categoryId` change) — skip the run it triggers so we don't fetch the
    // same product list twice.
    if (skipNextFilterFetchRef.current) {
      skipNextFilterFetchRef.current = false;
      return;
    }
    // 3-char threshold gate: skip the API call while the user has typed
    // 1 or 2 characters. Empty string still goes through (no filter); industry
    // and pagination changes also go through regardless of search length.
    if (searchTerm.length > 0 && searchTerm.trim().length < SEARCH_MIN_CHARS) {
      return;
    }
    fetchPriceTrendProducts(page, pageSize, activeIndustry, searchTerm);
  }, [
    activeIndustry,
    searchTerm,
    page,
    pageSize,
    isIndustryLoading,
    fetchPriceTrendProducts,
  ]);

  // Scroll to product list only on page or industry change, not on search typing
  useEffect(() => {
    if (isIndustryLoading) return;
    handleScrollIntoView(productListRef, "start", "smooth", "start");
  }, [activeIndustry, page, pageSize, isIndustryLoading]);

  // Seeded-landing auto-scroll (2026-08-13 follow-up): when the page landed
  // via a websearch "View All" click (?search= applied), scroll the filtered
  // product list into view ONCE, after both the industry bootstrap AND the
  // seeded fetch have resolved. Plain landings never trigger this
  // (`seededFromUrl` stays false). Note the effect above can already scroll
  // here when `isIndustryLoading` flips false — same target, so this second
  // call is a visual no-op in that case; kept explicit so seeded landings
  // don't silently depend on that effect's behaviour.
  useEffect(() => {
    if (
      !seededFromUrl ||
      loading ||
      isIndustryLoading ||
      seededScrollDoneRef.current
    )
      return;
    seededScrollDoneRef.current = true;
    handleScrollIntoView(productListRef, "start", "smooth", "start");
  }, [seededFromUrl, loading, isIndustryLoading]);

  return (
    <>
      <div>
        <PriceTrendCoverageBanner
          h1Text={h1Text || defaultH1Text}
          breadCrumb={breadCrumb || defaultBreadCrumb}
        />
        <Coverage />
        {/* OLD: BrowseIndustry filter w/ INDUSTRY_BG gradient — replaced by
            BrowseByCategoryV2 (figma 2026-05-04). Kept commented for revert. */}
        {/* {!isIndustryLoading
          ? displayIndustry === "show" && (
              <BrowseIndustry
                style={INDUSTRY_BG}
                industryList={industryList}
                onIndustrySelect={handleIndustryFilter}
                description="Explore all industries we track and access price trends and market insights for thousands of products."
              />
            )
          : displayIndustry === "show" && (
              <div
                className="p-6 text-center flex justify-center"
                style={INDUSTRY_BG}
              >
                <CustomLoader />
              </div>
            )} */}
        {/* OLD: dedicated dark-purple SearchSection — superseded by the
            search row inside BrowseByCategoryV2. Kept commented for revert. */}
        {/* <SearchSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} /> */}

        {/* NEW: combined search + industry filter (figma 2026-05-04). */}
        {displayIndustry === "show" ? (
          <BrowseByCategoryV2
            industryList={industryList}
            onIndustrySelect={handleIndustryFilter}
            isIndustryLoading={isIndustryLoading}
            searchTerm={searchTerm}
            searchPlaceholder="Search by product name (e.g. Acetone, Benzene, Toluene…)"
            onSearchChange={(value) => {
              setLoading(true);
              setSearchTerm(value);
            }}
            onSearchSubmit={() =>
              handleScrollIntoView(productListRef, "start", "smooth", "start")
            }
            // Inline autocomplete dropdown — feeds the same `productList` the
            // grid below renders. Link template mirrors `ProductList.tsx`
            // exactly: logged-in users get routed into the dashboard; anon
            // visitors get the clean public `/price-trends/...-price-trends`
            // page for pilot products and the legacy
            // `/resource-center/...-price-trends` page for everything else.
            // Keeping the two URL constructions in lockstep avoids the
            // dropdown deep-linking somewhere different from a card click —
            // the pilot branch was added to the cards on 2026-05-22 but the
            // dropdown was missed, so pilot search results pointed at
            // /resource-center (fixed 2026-06-02).
            searchResults={productList.map((p) => ({
              id: p.id,
              name: p.name,
              // 2026-07-10 — pilot branch dropped; anonymous visitors fall
              // through to /resource-center (matches the product grid).
              // OLD (preserved per never-delete-old-code rule):
              //   link: isUserLoggedIn
              //     ? `price-trend-dashboard${p.link}`
              //     : isPriceTrendPilotSlug(p.link)
              //       ? `/price-trends${p.link}-price-trends`
              //       : `/resource-center${p.link}-price-trends`,
              link: isUserLoggedIn
                ? `price-trend-dashboard${p.link}`
                : `/resource-center${p.link}-price-trends`,
            }))}
            isSearchResultsLoading={loading}
            searchMinChars={SEARCH_MIN_CHARS}
            description="Explore all industries we track and access price trends and market insights for thousands of products."
            onAllProductsSelect={() => {
              const active = industryList.find((i) => i.isActive);
              if (active) handleIndustryFilter(active.id, active.name, false);
            }}
          />
        ) : null}
        <div ref={productListRef}>
          <ProductList productList={productList} isLoading={loading} />
        </div>
        {totalPages !== 0 && (
          <div className="mb-[50px] stn-pad-x relative z-1 flex items-center justify-center gap-4 text-sm text-gray-700">
            <CustomPagination
              page={page}
              totalPages={totalPages}
              pageSize={pageSize}
              pageSizeOptions={[100, 200, 500]}
              onPageChange={(newPage) => {
                if (newPage === page) return;
                setLoading(true);
                setPage(newPage);
              }}
              onPageSizeChange={(newSize) => {
                if (newSize === pageSize) return;
                setLoading(true);
                setPageSize(newSize);
                setPage(1);
              }}
            />
          </div>
        )}
        <OurMethod className="mb-[50px]" />
      </div>
    </>
  );
}
