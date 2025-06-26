"use client";

import BannerSection from "@/components/ui/sections/industrial-products-list/BannerSection";
import SearchProductSection from "@/components/ui/sections/industrial-products-list/StickySearchSection";
import ProductListSection from "@/components/ui/sections/industrial-products-list/ProductListSection";
import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

const Products = [
  { id: "1", name: "Acetonitrile", link: "/products/acetonitrile" },
  { id: "2", name: "Acetonitrile_1", link: "/products/acetonitrile" },
  { id: "3", name: "Acetonitrile_2", link: "/products/acetonitrile" },
  { id: "4", name: "Acetonitrile_3", link: "/products/acetonitrile" },
  { id: "5", name: "Benzene", link: "/products/benzene" },
  { id: "6", name: "Benzene_1", link: "/products/benzene" },
  { id: "7", name: "Benzene_2", link: "/products/benzene" },
  { id: "8", name: "Benzene_3", link: "/products/benzene" },
  { id: "9", name: "Chloroform", link: "/products/chloroform" },
  { id: "10", name: "Chloroform_1", link: "/products/chloroform" },
  { id: "11", name: "Chloroform_2", link: "/products/chloroform" },
  { id: "12", name: "Chloroform_3", link: "/products/chloroform" },
  { id: "13", name: "Dichloromethane", link: "/products/dichloromethane" },
  { id: "14", name: "Dichloromethane_1", link: "/products/dichloromethane" },
  { id: "15", name: "Dichloromethane_2", link: "/products/dichloromethane" },
  { id: "16", name: "Dichloromethane_3", link: "/products/dichloromethane" },
  { id: "17", name: "Ethanol", link: "/products/ethanol" },
  { id: "18", name: "Ethanol_1", link: "/products/ethanol" },
  { id: "19", name: "Ethanol_2", link: "/products/ethanol" },
  { id: "20", name: "Ethanol_3", link: "/products/ethanol" },
  { id: "21", name: "Hexane", link: "/products/hexane" },
  { id: "22", name: "Hexane_1", link: "/products/hexane" },
  { id: "23", name: "Hexane_2", link: "/products/hexane" },
  { id: "24", name: "Hexane_3", link: "/products/hexane" },
  { id: "25", name: "Isopropanol", link: "/products/isopropanol" },
  { id: "26", name: "Isopropanol_1", link: "/products/isopropanol" },
  { id: "27", name: "Isopropanol_2", link: "/products/isopropanol" },
  { id: "28", name: "Isopropanol_3", link: "/products/isopropanol" },
  { id: "29", name: "Methanol", link: "/products/methanol" },
  { id: "30", name: "Methanol_1", link: "/products/methanol" },
  { id: "31", name: "Methanol_2", link: "/products/methanol" },
  { id: "32", name: "Methanol_3", link: "/products/methanol" },
  { id: "33", name: "Toluene", link: "/products/toluene" },
  { id: "34", name: "Toluene_1", link: "/products/toluene" },
  { id: "35", name: "Toluene_2", link: "/products/toluene" },
  { id: "36", name: "Toluene_3", link: "/products/toluene" },
  { id: "37", name: "Water", link: "/products/water" },
  { id: "38", name: "Water_1", link: "/products/water" },
  { id: "39", name: "Water_2", link: "/products/water" },
  { id: "40", name: "Water_3", link: "/products/water" },
  { id: "41", name: "Acetone", link: "/products/acetone" },
  { id: "42", name: "Acetone_1", link: "/products/acetone" },
  { id: "43", name: "Acetone_2", link: "/products/acetone" },
  { id: "44", name: "Acetone_3", link: "/products/acetone" },
  { id: "45", name: "Propylene Glycol", link: "/products/propylene-glycol" },
  { id: "46", name: "Propylene Glycol_1", link: "/products/propylene-glycol" },
  { id: "47", name: "Propylene Glycol_2", link: "/products/propylene-glycol" },
  { id: "48", name: "Propylene Glycol_3", link: "/products/propylene-glycol" },
  { id: "49", name: "Cyclohexane", link: "/products/cyclohexane" },
  { id: "50", name: "Cyclohexane_1", link: "/products/cyclohexane" },
  { id: "51", name: "Cyclohexane_2", link: "/products/cyclohexane" },
  { id: "52", name: "Cyclohexane_3", link: "/products/cyclohexane" },
  { id: "53", name: "Glycerol", link: "/products/glycerol" },
  { id: "54", name: "Glycerol_1", link: "/products/glycerol" },
  { id: "55", name: "Glycerol_2", link: "/products/glycerol" },
  { id: "56", name: "Glycerol_3", link: "/products/glycerol" },
  {
    id: "57",
    name: "Dimethyl Sulfoxide",
    link: "/products/dimethyl-sulfoxide",
  },
  {
    id: "58",
    name: "Dimethyl Sulfoxide_1",
    link: "/products/dimethyl-sulfoxide",
  },
  {
    id: "59",
    name: "Dimethyl Sulfoxide_2",
    link: "/products/dimethyl-sulfoxide",
  },
  {
    id: "60",
    name: "Dimethyl Sulfoxide_3",
    link: "/products/dimethyl-sulfoxide",
  },
  { id: "61", name: "Ethyl Acetate", link: "/products/ethyl-acetate" },
  { id: "62", name: "Ethyl Acetate_1", link: "/products/ethyl-acetate" },
  { id: "63", name: "Ethyl Acetate_2", link: "/products/ethyl-acetate" },
  { id: "64", name: "Ethyl Acetate_3", link: "/products/ethyl-acetate" },
  { id: "65", name: "Butanol", link: "/products/butanol" },
  { id: "66", name: "Butanol_1", link: "/products/butanol" },
  { id: "67", name: "Butanol_2", link: "/products/butanol" },
  { id: "68", name: "Butanol_3", link: "/products/butanol" },
  { id: "69", name: "Acetic Acid", link: "/products/acetic-acid" },
  { id: "70", name: "Acetic Acid_1", link: "/products/acetic-acid" },
  { id: "71", name: "Acetic Acid_2", link: "/products/acetic-acid" },
  { id: "72", name: "Acetic Acid_3", link: "/products/acetic-acid" },
  { id: "73", name: "Formic Acid", link: "/products/formic-acid" },
  { id: "74", name: "Formic Acid_1", link: "/products/formic-acid" },
  { id: "75", name: "Formic Acid_2", link: "/products/formic-acid" },
  { id: "76", name: "Formic Acid_3", link: "/products/formic-acid" },
  { id: "77", name: "Sodium Chloride", link: "/products/sodium-chloride" },
  { id: "78", name: "Sodium Chloride_1", link: "/products/sodium-chloride" },
  { id: "79", name: "Sodium Chloride_2", link: "/products/sodium-chloride" },
  { id: "80", name: "Sodium Chloride_3", link: "/products/sodium-chloride" },
  { id: "81", name: "Glycol", link: "/products/glycol" },
  { id: "82", name: "Glycol_1", link: "/products/glycol" },
  { id: "83", name: "Glycol_2", link: "/products/glycol" },
  { id: "84", name: "Glycol_3", link: "/products/glycol" },
  { id: "85", name: "Boric Acid", link: "/products/boric-acid" },
  { id: "86", name: "Boric Acid_1", link: "/products/boric-acid" },
  { id: "87", name: "Boric Acid_2", link: "/products/boric-acid" },
  { id: "88", name: "Boric Acid_3", link: "/products/boric-acid" },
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
  const [displayProducts, setDisplayProducts] = useState(
    groupByChunk(Products, 4)
  );

  const debouncedSearchResults = useDebounce(async (query: string) => {
    if (query.length === 0) {
      setSearchItem("");
      setDisplayProducts(groupByChunk(Products, 4));
      return;
    }
    const results = Products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
    setDisplayProducts(groupByChunk(results, 4));
  }, 1000);

  return (
    <div className="bg-gray-1 space-y-[50px] mb-[50px]">
      <BannerSection />
      <SearchProductSection
        searchItem={searchItem}
        setSearchItem={setSearchItem}
        debouncedSearchResults={debouncedSearchResults}
      />
      <ProductListSection ProductsGroupBy4={displayProducts} />
    </div>
  );
}

export default IndustrialProductsList;
