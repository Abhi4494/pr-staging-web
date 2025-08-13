"use client";

import BannerSection from "@/components/ui/sections/industrial-products-list/BannerSection";
import SearchProductSection from "@/components/ui/sections/industrial-products-list/StickySearchSection";
import ProductListSection from "@/components/ui/sections/industrial-products-list/ProductListSection";
import { useDebounce } from "@/hooks/useDebounce";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { fetchProducts } from "@/lib/pcr/api";

type Product = {
  id: number;
  name: string;
  link: string;
};

const Products: Product[] = [
  { id: 1, name: "Acetonitrile", link: "/product/acetonitrile" },
  { id: 2, name: "Acetonitrile_1", link: "/product/acetonitrile" },
  { id: 3, name: "Acetonitrile_2", link: "/product/acetonitrile" },
  { id: 4, name: "Acetonitrile_3", link: "/product/acetonitrile" },
  { id: 5, name: "Benzene", link: "/product/benzene" },
  { id: 6, name: "Benzene_1", link: "/product/benzene" },
  { id: 7, name: "Benzene_2", link: "/product/benzene" },
  { id: 8, name: "Benzene_3", link: "/product/benzene" },
  { id: 9, name: "Chloroform", link: "/product/chloroform" },
  { id: 10, name: "Chloroform_1", link: "/product/chloroform" },
  { id: 11, name: "Chloroform_2", link: "/product/chloroform" },
  { id: 12, name: "Chloroform_3", link: "/product/chloroform" },
  { id: 13, name: "Dichloromethane", link: "/product/dichloromethane" },
  { id: 14, name: "Dichloromethane_1", link: "/product/dichloromethane" },
  { id: 15, name: "Dichloromethane_2", link: "/product/dichloromethane" },
  { id: 16, name: "Dichloromethane_3", link: "/product/dichloromethane" },
  { id: 17, name: "Ethanol", link: "/product/ethanol" },
  { id: 18, name: "Ethanol_1", link: "/product/ethanol" },
  { id: 19, name: "Ethanol_2", link: "/product/ethanol" },
  { id: 20, name: "Ethanol_3", link: "/product/ethanol" },
  { id: 21, name: "Hexane", link: "/product/hexane" },
  { id: 22, name: "Hexane_1", link: "/product/hexane" },
  { id: 23, name: "Hexane_2", link: "/product/hexane" },
  { id: 24, name: "Hexane_3", link: "/product/hexane" },
  { id: 25, name: "Isopropanol", link: "/product/isopropanol" },
  { id: 26, name: "Isopropanol_1", link: "/product/isopropanol" },
  { id: 27, name: "Isopropanol_2", link: "/product/isopropanol" },
  { id: 28, name: "Isopropanol_3", link: "/product/isopropanol" },
  { id: 29, name: "Methanol", link: "/product/methanol" },
  { id: 30, name: "Methanol_1", link: "/product/methanol" },
  { id: 31, name: "Methanol_2", link: "/product/methanol" },
  { id: 32, name: "Methanol_3", link: "/product/methanol" },
  { id: 33, name: "Toluene", link: "/product/toluene" },
  { id: 34, name: "Toluene_1", link: "/product/toluene" },
  { id: 35, name: "Toluene_2", link: "/product/toluene" },
  { id: 36, name: "Toluene_3", link: "/product/toluene" },
  { id: 37, name: "Water", link: "/product/water" },
  { id: 38, name: "Water_1", link: "/product/water" },
  { id: 39, name: "Water_2", link: "/product/water" },
  { id: 40, name: "Water_3", link: "/product/water" },
  { id: 41, name: "Acetone", link: "/product/acetone" },
  { id: 42, name: "Acetone_1", link: "/product/acetone" },
  { id: 43, name: "Acetone_2", link: "/product/acetone" },
  { id: 44, name: "Acetone_3", link: "/product/acetone" },
  { id: 45, name: "Propylene Glycol", link: "/product/propylene-glycol" },
  { id: 46, name: "Propylene Glycol_1", link: "/product/propylene-glycol" },
  { id: 47, name: "Propylene Glycol_2", link: "/product/propylene-glycol" },
  { id: 48, name: "Propylene Glycol_3", link: "/product/propylene-glycol" },
  { id: 49, name: "Cyclohexane", link: "/product/cyclohexane" },
  { id: 50, name: "Cyclohexane_1", link: "/product/cyclohexane" },
  { id: 51, name: "Cyclohexane_2", link: "/product/cyclohexane" },
  { id: 52, name: "Cyclohexane_3", link: "/product/cyclohexane" },
  { id: 53, name: "Glycerol", link: "/product/glycerol" },
  { id: 54, name: "Glycerol_1", link: "/product/glycerol" },
  { id: 55, name: "Glycerol_2", link: "/product/glycerol" },
  { id: 56, name: "Glycerol_3", link: "/product/glycerol" },
  {
    id: 57,
    name: "Dimethyl Sulfoxide",
    link: "/product/dimethyl-sulfoxide",
  },
  {
    id: 58,
    name: "Dimethyl Sulfoxide_1",
    link: "/product/dimethyl-sulfoxide",
  },
  {
    id: 59,
    name: "Dimethyl Sulfoxide_2",
    link: "/product/dimethyl-sulfoxide",
  },
  {
    id: 60,
    name: "Dimethyl Sulfoxide_3",
    link: "/product/dimethyl-sulfoxide",
  },
  { id: 61, name: "Ethyl Acetate", link: "/product/ethyl-acetate" },
  { id: 62, name: "Ethyl Acetate_1", link: "/product/ethyl-acetate" },
  { id: 63, name: "Ethyl Acetate_2", link: "/product/ethyl-acetate" },
  { id: 64, name: "Ethyl Acetate_3", link: "/product/ethyl-acetate" },
  { id: 65, name: "Butanol", link: "/product/butanol" },
  { id: 66, name: "Butanol_1", link: "/product/butanol" },
  { id: 67, name: "Butanol_2", link: "/product/butanol" },
  { id: 68, name: "Butanol_3", link: "/product/butanol" },
  { id: 69, name: "Acetic Acid", link: "/product/acetic-acid" },
  { id: 70, name: "Acetic Acid_1", link: "/product/acetic-acid" },
  { id: 71, name: "Acetic Acid_2", link: "/product/acetic-acid" },
  { id: 72, name: "Acetic Acid_3", link: "/product/acetic-acid" },
  { id: 73, name: "Formic Acid", link: "/product/formic-acid" },
  { id: 74, name: "Formic Acid_1", link: "/product/formic-acid" },
  { id: 75, name: "Formic Acid_2", link: "/product/formic-acid" },
  { id: 76, name: "Formic Acid_3", link: "/product/formic-acid" },
  { id: 77, name: "Sodium Chloride", link: "/product/sodium-chloride" },
  { id: 78, name: "Sodium Chloride_1", link: "/product/sodium-chloride" },
  { id: 79, name: "Sodium Chloride_2", link: "/product/sodium-chloride" },
  { id: 80, name: "Sodium Chloride_3", link: "/product/sodium-chloride" },
  { id: 81, name: "Glycol", link: "/product/glycol" },
  { id: 82, name: "Glycol_1", link: "/product/glycol" },
  { id: 83, name: "Glycol_2", link: "/product/glycol" },
  { id: 84, name: "Glycol_3", link: "/product/glycol" },
  { id: 85, name: "Boric Acid", link: "/product/boric-acid" },
  { id: 86, name: "Boric Acid_1", link: "/product/boric-acid" },
  { id: 87, name: "Boric Acid_2", link: "/product/boric-acid" },
  { id: 88, name: "Boric Acid_3", link: "/product/boric-acid" },
];

function groupByChunk<T>(items: T[], chunkSize: number): T[][] {
  const grouped: T[][] = [];

  for (let i = 0; i < items.length; i += chunkSize) {
    grouped.push(items.slice(i, i + chunkSize));
  }

  return grouped;
}

function IndustrialProductsList() {
  const [searchItem, setSearchItem] = useState("");
  const [displayProducts, setDisplayProducts] = useState<Product[][]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [applyShadow, setApplyShadow] = useState(false);
  const [isloading, setIsloading] = useState(true);
  const belowRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const debouncedSearchResults = useDebounce(async (query: string) => {
    if (query.length === 0) {
      setSearchItem("");
      setDisplayProducts(groupByChunk(allProducts, 4));
      setIsloading(false);
      return;
    }
    const results = allProducts.filter((product: Product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
    setDisplayProducts(groupByChunk(results, 4));
  }, 500);

  useEffect(() => {
    function handleScroll() {
      const topRect = topRef.current?.getBoundingClientRect();
      const belowRect = belowRef.current?.getBoundingClientRect();

      if (!topRect || !belowRect) return;

      const isBelowFullyAbove = belowRect.bottom <= topRect.bottom;
      setApplyShadow(isBelowFullyAbove);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Call once to set initial state

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const apiParams = {
      product_type: "PCR",
      limit: 1000,
    };
    setIsloading(true);

    const isLocal = process.env.NEXT_PUBLIC_ENV === "development";

    async function loadProducts() {
      const resp = await fetchProducts(apiParams);
      const products = resp.data.map(
        (product: { ProductID: string; Name: string; Url: string }) => ({
          id: product.ProductID,
          name: product.Name,
          link: product.Url,
        })
      );
      setAllProducts(products);
      setDisplayProducts(groupByChunk(products, 4));
    }

    if (!isLocal) {
      loadProducts();
      setTimeout(() => {
        setIsloading(false);
      }, 500);
    } else {
      setAllProducts(Products);
      setDisplayProducts(groupByChunk(Products, 4));
      setIsloading(false);
    }
  }, []);

  return (
    <div className="bg-gray-1 space-y-[20px] mb-[50px]">
      <BannerSection />
      <SearchProductSection
        searchItem={searchItem}
        setSearchItem={setSearchItem}
        debouncedSearchResults={debouncedSearchResults}
        applyShadow={applyShadow}
        topRef={topRef}
      />
      <div
        ref={belowRef}
        className={`stn-pad-x bg-white pb-4 ${
          !applyShadow && "shadow-[1px_2px_8px_0px_rgba(218,218,218,0.25)]"
        }`}
      >
        {" "}
        <p>
          Click on a product below to check available reports. In case your
          desired product is not available in the list.
          <Link href={"#"} className="pl-2 text-blue-1 font-bold">
            Contact Us
          </Link>
        </p>
      </div>
      <ProductListSection ProductsGroupBy4={displayProducts} isLoading={isloading} />
    </div>
  );
}

export default IndustrialProductsList;
