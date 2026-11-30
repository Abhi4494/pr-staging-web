"use client";

import BannerSection from "@/components/ui/sections/industrial-products-list/BannerSection";
// Legacy sticky search component — JSX usage commented below in favour of
// the search row baked into BrowseByCategoryV2. Import kept for revert path.
import SearchProductSection from "@/components/ui/sections/industrial-products-list/StickySearchSection";
import ProductListSection from "@/components/ui/sections/industrial-products-list/ProductListSection";
// New combined search + industry-filter component (figma 2026-05-04).
import BrowseByCategoryV2 from "@/components/ui/sections/industrial-products-covered/BrowseByCategoryV2";
import type { Industry } from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
import { useDebounce } from "@/hooks/useDebounce";
// import Link from "next/link";
import { useEffect, useRef, useState } from "react";
// import { fetchProducts } from "@/lib/pcr/api";
// import { fetchPostProducts } from "@/lib/common/api";
import { useInView } from "react-intersection-observer";
import { loadIndustries, loadPostProducts } from "@/utils/api.helpers";
import { useStaticPageData } from "@/hooks/useStaticPageData";
import { handleScrollIntoView } from "@/utils/helpers";

type Product = {
  id: number;
  name: string;
  link: string;
};

function IndustrialProductsList() {
  const [searchItem, setSearchItem] = useState("");
  const [displayProducts, setDisplayProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  // Dead code paired with the commented-out <SearchProductSection> below —
  // the sticky-shadow mechanism (applyShadow + topRef/belowRef + scroll
  // useEffect) drove the legacy sticky search bar's drop-shadow on scroll.
  // Commented out (not deleted) so a one-line revert restores the feature.
  // const [applyShadow, setApplyShadow] = useState(false);
  const [isloading, setIsloading] = useState(true);
  const [hasMoreProducts, setHasMoreProducts] = useState(true);
  const [page, setPage] = useState(1);
  // Industries are new on this page (added 2026-05-04 alongside BrowseByCategoryV2).
  // `activeIndustry` is the currently selected category id, or null for "All".
  const [industryList, setIndustryList] = useState<Industry[]>([]);
  const [activeIndustry, setActiveIndustry] = useState<number | null>(null);
  const [isIndustryLoading, setIsIndustryLoading] = useState(true);
  // const [lastPage, setLastPage] = useState(1);
  // const [pageSize, setPageSize] = useState(1000);
  // Dead refs paired with the commented-out <SearchProductSection> + scroll
  // handler effect — they fed `getBoundingClientRect()` into the sticky
  // shadow toggle. Commented out (not deleted) for one-line revert.
  // const belowRef = useRef<HTMLDivElement>(null);
  // const topRef = useRef<HTMLDivElement>(null);
  // Scroll target for the "Search" button — lands the user just above the
  // product grid so they immediately see the filtered list.
  const productListRef = useRef<HTMLDivElement>(null);
  // Min-chars threshold for the autocomplete dropdown + API call gate.
  // Mirrors the value passed to BrowseByCategoryV2 so both stay in sync.
  const SEARCH_MIN_CHARS = 3;

  const loadMoreProductsRef = useRef(false); // guard for “load more”
  // const abortRef = useRef<AbortController | null>(null);
  const seenIdsRef = useRef<Set<number>>(new Set()); // for dedupe

  const [ref, inView] = useInView({
    triggerOnce: false,
    // threshold: 0.1,
    rootMargin: "1500px 0px 1500px 0px", // start a bit early to reduce thrash
  });

  async function loadAndSetProducts() {
    setIsloading(true);
    // cancel any in-flight “load more” when search changes
    loadMoreProductsRef.current = false; // reset the guard
    seenIdsRef.current = new Set(); // reset dedupe

    const apiParams = {
      page: 1,
      limit: 48,
    };
    const apiBody = {
      product_type: "PCR",
      // Active industry id (or "" for "All Products"). Wired in 2026-05-04
      // when the new BrowseByCategoryV2 introduced industry filtering here.
      category_id: activeIndustry ?? "",
      search_text: searchItem,
    };
    const resp = await loadPostProducts(apiParams, apiBody);

    if (!resp.ok) {
      setIsloading(false);
      return;
    }

    const { products, totalPages } = resp;

    if (products && products.length === 0) {
      setAllProducts([]);
      setDisplayProducts([]);
      setIsloading(false);
      return;
    }
    products.forEach((p: { id: number }) => seenIdsRef.current.add(p.id));
    setHasMoreProducts(totalPages > 1);
    setAllProducts(products);
    setDisplayProducts(products);
    setPage(2);
    setIsloading(false);
  }

  const debouncedProductsList = useDebounce(loadAndSetProducts, 400);

  async function loadAndSetMoreProducts(page: number, limit = 100) {
    if (!hasMoreProducts || loadMoreProductsRef.current) return;
    loadMoreProductsRef.current = true;
    // setHasMoreProducts(true);
    const apiParams = {
      page: page,
      limit: limit,
    };
    const apiBody = {
      product_type: "PCR",
      // Carry the active industry through paginated "load more" too, so
      // infinite scroll respects the current filter.
      category_id: activeIndustry ?? "",
      search_text: searchItem,
    };
    const resp = await loadPostProducts(apiParams, apiBody);
    if (!resp.ok) {
      setHasMoreProducts(false);
      return;
      console.log(allProducts);
    } else {
      loadMoreProductsRef.current = false;
    }
    const { products, totalPages } = resp;

    if (products && products.length === 0) {
      return;
    }

    // de-dupe by id in case the same page gets fetched twice
    const uniqueProducts = products.filter(
      (p: { id: number }) => !seenIdsRef.current.has(p.id),
    );
    uniqueProducts.forEach((p: { id: number }) => seenIdsRef.current.add(p.id));

    setAllProducts((prev) => [...prev, ...products]);
    setDisplayProducts((prev) => [...prev, ...products]);
    if (page === totalPages) setHasMoreProducts(false);
    else setPage((prev) => prev + 1);
  }

  // Dead code paired with the commented-out <SearchProductSection> below.
  // This effect computed a "stuck" boolean (applyShadow) used to apply a
  // drop-shadow on the legacy sticky search bar once the band above scrolled
  // out of view. With the sticky search removed, none of these refs/state
  // are read anywhere. Kept commented for one-line revert.
  // useEffect(() => {
  //   function handleScroll() {
  //     const topRect = topRef.current?.getBoundingClientRect();
  //     const belowRect = belowRef.current?.getBoundingClientRect();
  //
  //     if (!topRect || !belowRect) return;
  //
  //     const isBelowFullyAbove = belowRect.bottom <= topRect.bottom;
  //     setApplyShadow(isBelowFullyAbove);
  //   }
  //
  //   window.addEventListener("scroll", handleScroll);
  //   handleScroll(); // Call once to set initial state
  //
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  useEffect(() => {
    // 3-char threshold gate: skip the API call while the user has typed
    // 1 or 2 characters. Empty string still goes through (means "no filter,
    // show everything"); industry filter changes also go through regardless
    // of search length.
    if (searchItem.length > 0 && searchItem.trim().length < SEARCH_MIN_CHARS) {
      return;
    }
    debouncedProductsList();
    // const isLocal = process.env.NEXT_PUBLIC_ENV === "development";
    // if (isLocal) {
    //   // loadAndSetProducts();
    // } else {
    //   setAllProducts(Products);
    //   setDisplayProducts(Products);
    //   setIsloading(false);
    // }
  }, [searchItem, activeIndustry]);

  // Load industry pills once on mount (added 2026-05-04 alongside
  // BrowseByCategoryV2). Uses the same loader the other listing pages call.
  useEffect(() => {
    setIsIndustryLoading(true);
    loadIndustries()
      .then((res) => {
        setIndustryList(res ?? []);
        setIsIndustryLoading(false);
      })
      .catch(() => {
        setIndustryList([]);
        setIsIndustryLoading(false);
      });
  }, []);

  // Industry pill click — flip active state on the matched id, clear others.
  function handleIndustryFilter(id: number, _name: string, isActive: boolean) {
    setIndustryList((prev) =>
      prev.map((industry) => ({
        ...industry,
        isActive: industry.id === id ? isActive : false,
      })),
    );
    setActiveIndustry(isActive ? id : null);
  }

  useEffect(() => {
    // const isLocal = process.env.NEXT_PUBLIC_ENV === "development";
    // if (isLocal && inView) {
    //   loadAndSetMoreProducts(page, 20);
    // }

    if (inView) {
      loadAndSetMoreProducts(page, 20);
    }
  }, [inView]);

  // industrial-products-list
  // Our Production Cost Report Catalogue
  const apiBody = {
    slug: "ndustrial-products-list",
  };

  const defaultH1Text = "Our Production Cost Report Catalogue";
  const defaultBreadCrumb = "Industrial Products Covered";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <div className="bg-gray-1 space-y-[20px] mb-[50px]">
      <BannerSection h1Text={h1Text} breadCrumb={breadCrumb} />
      {/* OLD: sticky search bar with shadow-on-scroll. Superseded by the
          search row inside BrowseByCategoryV2 (figma 2026-05-04). The
          shadow-on-scroll mechanism (topRef/belowRef/applyShadow) is no
          longer driven by anything visible — kept in state for revert. */}
      {/* <SearchProductSection
        searchItem={searchItem}
        setSearchItem={setSearchItem}
        // debouncedSearchResults={debouncedSearchResults}
        applyShadow={applyShadow}
        topRef={topRef}
      /> */}

      {/* NEW: combined search + industry filter (figma 2026-05-04). */}
      <BrowseByCategoryV2
        className="py-6 mb-0"
        industryList={industryList}
        onIndustrySelect={handleIndustryFilter}
        isIndustryLoading={isIndustryLoading}
        searchTerm={searchItem}
        onSearchChange={(value) => setSearchItem(value)}
        searchPlaceholder="Search for production cost reports (e.g. Polyethylene, Methanol, Caustic Soda…)"
        // "Search" button → scroll user down to the (already-filtered)
        // product grid. The list re-fetches reactively as searchItem changes;
        // submit just acts as a "go to results" affordance, matching the
        // user's stated UX ("either access in search bar or click search btn
        // to go down the list").
        onSearchSubmit={() =>
          handleScrollIntoView(productListRef, "start", "smooth", "start")
        }
        // Inline autocomplete: shows the same filtered products so the user
        // can jump straight to a detail page without scrolling. Loading state
        // mirrors the page's `isloading` so users see a spinner while the
        // debounced fetch is in flight.
        // Link template MUST mirror what ProductListSection renders below
        // (see `industrial-products-list/ProductListSection.tsx` — it uses
        // `/production-cost-report-store${link}`). The API returns `link`
        // already prefixed with "/", so simple concat keeps it as one slash.
        searchResults={displayProducts.map((p) => ({
          id: p.id,
          name: p.name,
          link: `/production-cost-report-store${p.link}`,
        }))}
        isSearchResultsLoading={isloading}
        searchMinChars={SEARCH_MIN_CHARS}
        onAllProductsSelect={() => {
          // "All Products" pill — clear any active industry filter.
          const active = industryList.find((i) => i.isActive);
          if (active) handleIndustryFilter(active.id, active.name, false);
        }}
      />

      {/* <div
        ref={belowRef}
        className={`stn-pad-x bg-white pb-4 ${
          !applyShadow && "shadow-[1px_2px_8px_0px_rgba(218,218,218,0.25)]"
        }`}
      >
        {" "}
        <p>
          Find detailed production cost and feasibility reports for the listed
          products, and for unlisted products, our team can assist on request.
          <Link href={"/contact-us"} className="pl-2 text-blue-1 font-bold">
            Contact Us
          </Link>
        </p>
      </div> */}
      {/* Wrap the product list in a ref'd div so the "Search" button (which
          calls onSearchSubmit) can smooth-scroll the user down to the grid.
          The intersection-observer ref stays on ProductListSection itself. */}
      <div ref={productListRef}>
        <ProductListSection
          ref={ref}
          productList={displayProducts}
          isLoading={isloading}
          hasMoreProducts={hasMoreProducts}
        />
      </div>
    </div>
  );
}

// Intentional no-op reference: the legacy `SearchProductSection` import is
// retained so the commented-out JSX above can be re-enabled with a one-line
// revert. Without this, TS would flag the import as unused.
void SearchProductSection;

export default IndustrialProductsList;

// const apiParams = {
//   page: 1,
//   limit: 1000,
// };
// const apiBody = {
//   product_type: "PCR",
//   category_id: "",
//   search_text: searchItem,
// };

// const debouncedSearchResults = useDebounce(async (query: string) => {
//   if (query.length === 0) {
//     setSearchItem("");
//     setDisplayProducts(allProducts);
//     setIsloading(false);
//     return;
//   }
//   const results = allProducts.filter((product: Product) =>
//     product.name.toLowerCase().includes(query.toLowerCase())
//   );
//   setDisplayProducts(results);
// }, 500);

// useEffect(() => {
// }, [page]);

// const Products: Product[] = [
//   { id: 1, name: "Acetonitrile", link: "/product/acetonitrile" },
//   { id: 2, name: "Acetonitrile_1", link: "/product/acetonitrile" },
//   { id: 3, name: "Acetonitrile_2", link: "/product/acetonitrile" },
//   { id: 4, name: "Acetonitrile_3", link: "/product/acetonitrile" },
//   { id: 5, name: "Benzene", link: "/product/benzene" },
//   { id: 6, name: "Benzene_1", link: "/product/benzene" },
//   { id: 7, name: "Benzene_2", link: "/product/benzene" },
//   { id: 8, name: "Benzene_3", link: "/product/benzene" },
//   { id: 9, name: "Chloroform", link: "/product/chloroform" },
//   { id: 10, name: "Chloroform_1", link: "/product/chloroform" },
//   { id: 11, name: "Chloroform_2", link: "/product/chloroform" },
//   { id: 12, name: "Chloroform_3", link: "/product/chloroform" },
//   { id: 13, name: "Dichloromethane", link: "/product/dichloromethane" },
//   { id: 14, name: "Dichloromethane_1", link: "/product/dichloromethane" },
//   { id: 15, name: "Dichloromethane_2", link: "/product/dichloromethane" },
//   { id: 16, name: "Dichloromethane_3", link: "/product/dichloromethane" },
//   { id: 17, name: "Ethanol", link: "/product/ethanol" },
//   { id: 18, name: "Ethanol_1", link: "/product/ethanol" },
//   { id: 19, name: "Ethanol_2", link: "/product/ethanol" },
//   { id: 20, name: "Ethanol_3", link: "/product/ethanol" },
//   { id: 21, name: "Hexane", link: "/product/hexane" },
//   { id: 22, name: "Hexane_1", link: "/product/hexane" },
//   { id: 23, name: "Hexane_2", link: "/product/hexane" },
//   { id: 24, name: "Hexane_3", link: "/product/hexane" },
//   { id: 25, name: "Isopropanol", link: "/product/isopropanol" },
//   { id: 26, name: "Isopropanol_1", link: "/product/isopropanol" },
//   { id: 27, name: "Isopropanol_2", link: "/product/isopropanol" },
//   { id: 28, name: "Isopropanol_3", link: "/product/isopropanol" },
//   { id: 29, name: "Methanol", link: "/product/methanol" },
//   { id: 30, name: "Methanol_1", link: "/product/methanol" },
//   { id: 31, name: "Methanol_2", link: "/product/methanol" },
//   { id: 32, name: "Methanol_3", link: "/product/methanol" },
//   { id: 33, name: "Toluene", link: "/product/toluene" },
//   { id: 34, name: "Toluene_1", link: "/product/toluene" },
//   { id: 35, name: "Toluene_2", link: "/product/toluene" },
//   { id: 36, name: "Toluene_3", link: "/product/toluene" },
//   { id: 37, name: "Water", link: "/product/water" },
//   { id: 38, name: "Water_1", link: "/product/water" },
//   { id: 39, name: "Water_2", link: "/product/water" },
//   { id: 40, name: "Water_3", link: "/product/water" },
//   { id: 41, name: "Acetone", link: "/product/acetone" },
//   { id: 42, name: "Acetone_1", link: "/product/acetone" },
//   { id: 43, name: "Acetone_2", link: "/product/acetone" },
//   { id: 44, name: "Acetone_3", link: "/product/acetone" },
//   { id: 45, name: "Propylene Glycol", link: "/product/propylene-glycol" },
//   { id: 46, name: "Propylene Glycol_1", link: "/product/propylene-glycol" },
//   { id: 47, name: "Propylene Glycol_2", link: "/product/propylene-glycol" },
//   { id: 48, name: "Propylene Glycol_3", link: "/product/propylene-glycol" },
//   { id: 49, name: "Cyclohexane", link: "/product/cyclohexane" },
//   { id: 50, name: "Cyclohexane_1", link: "/product/cyclohexane" },
//   { id: 51, name: "Cyclohexane_2", link: "/product/cyclohexane" },
//   { id: 52, name: "Cyclohexane_3", link: "/product/cyclohexane" },
//   { id: 53, name: "Glycerol", link: "/product/glycerol" },
//   { id: 54, name: "Glycerol_1", link: "/product/glycerol" },
//   { id: 55, name: "Glycerol_2", link: "/product/glycerol" },
//   { id: 56, name: "Glycerol_3", link: "/product/glycerol" },
//   {
//     id: 57,
//     name: "Dimethyl Sulfoxide",
//     link: "/product/dimethyl-sulfoxide",
//   },
//   {
//     id: 58,
//     name: "Dimethyl Sulfoxide_1",
//     link: "/product/dimethyl-sulfoxide",
//   },
//   {
//     id: 59,
//     name: "Dimethyl Sulfoxide_2",
//     link: "/product/dimethyl-sulfoxide",
//   },
//   {
//     id: 60,
//     name: "Dimethyl Sulfoxide_3",
//     link: "/product/dimethyl-sulfoxide",
//   },
//   { id: 61, name: "Ethyl Acetate", link: "/product/ethyl-acetate" },
//   { id: 62, name: "Ethyl Acetate_1", link: "/product/ethyl-acetate" },
//   { id: 63, name: "Ethyl Acetate_2", link: "/product/ethyl-acetate" },
//   { id: 64, name: "Ethyl Acetate_3", link: "/product/ethyl-acetate" },
//   { id: 65, name: "Butanol", link: "/product/butanol" },
//   { id: 66, name: "Butanol_1", link: "/product/butanol" },
//   { id: 67, name: "Butanol_2", link: "/product/butanol" },
//   { id: 68, name: "Butanol_3", link: "/product/butanol" },
//   { id: 69, name: "Acetic Acid", link: "/product/acetic-acid" },
//   { id: 70, name: "Acetic Acid_1", link: "/product/acetic-acid" },
//   { id: 71, name: "Acetic Acid_2", link: "/product/acetic-acid" },
//   { id: 72, name: "Acetic Acid_3", link: "/product/acetic-acid" },
//   { id: 73, name: "Formic Acid", link: "/product/formic-acid" },
//   { id: 74, name: "Formic Acid_1", link: "/product/formic-acid" },
//   { id: 75, name: "Formic Acid_2", link: "/product/formic-acid" },
//   { id: 76, name: "Formic Acid_3", link: "/product/formic-acid" },
//   { id: 77, name: "Sodium Chloride", link: "/product/sodium-chloride" },
//   { id: 78, name: "Sodium Chloride_1", link: "/product/sodium-chloride" },
//   { id: 79, name: "Sodium Chloride_2", link: "/product/sodium-chloride" },
//   { id: 80, name: "Sodium Chloride_3", link: "/product/sodium-chloride" },
//   { id: 81, name: "Glycol", link: "/product/glycol" },
//   { id: 82, name: "Glycol_1", link: "/product/glycol" },
//   { id: 83, name: "Glycol_2", link: "/product/glycol" },
//   { id: 84, name: "Glycol_3", link: "/product/glycol" },
//   { id: 85, name: "Boric Acid", link: "/product/boric-acid" },
//   { id: 86, name: "Boric Acid_1", link: "/product/boric-acid" },
//   { id: 87, name: "Boric Acid_2", link: "/product/boric-acid" },
//   { id: 88, name: "Boric Acid_3", link: "/product/boric-acid" },
// ];
