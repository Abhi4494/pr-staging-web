"use client";

import BannerSection from "@/components/ui/sections/industrial-products-list/BannerSection";
import SearchProductSection from "@/components/ui/sections/industrial-products-list/StickySearchSection";
import ProductListSection from "@/components/ui/sections/industrial-products-list/ProductListSection";
// import { useState } from "react";
// import { useDebounce } from "@/hooks/useDebounce";

const Products = [
  { id: "1", name: "Acetonitrile", link: "/products/acetonitrile" },
  { id: "2", name: "Acetonitrile", link: "/products/acetonitrile" },
  { id: "3", name: "Acetonitrile", link: "/products/acetonitrile" },
  { id: "4", name: "Acetonitrile", link: "/products/acetonitrile" },
  { id: "5", name: "Benzene", link: "/products/benzene" },
  { id: "6", name: "Benzene", link: "/products/benzene" },
  { id: "7", name: "Benzene", link: "/products/benzene" },
  { id: "8", name: "Benzene", link: "/products/benzene" },
  { id: "9", name: "Chloroform", link: "/products/chloroform" },
  { id: "10", name: "Chloroform", link: "/products/chloroform" },
  { id: "11", name: "Chloroform", link: "/products/chloroform" },
  { id: "12", name: "Chloroform", link: "/products/chloroform" },
  { id: "13", name: "Dichloromethane", link: "/products/dichloromethane" },
  { id: "14", name: "Dichloromethane", link: "/products/dichloromethane" },
  { id: "15", name: "Dichloromethane", link: "/products/dichloromethane" },
  { id: "16", name: "Dichloromethane", link: "/products/dichloromethane" },
  { id: "17", name: "Ethanol", link: "/products/ethanol" },
  { id: "18", name: "Ethanol", link: "/products/ethanol" },
  { id: "19", name: "Ethanol", link: "/products/ethanol" },
  { id: "20", name: "Ethanol", link: "/products/ethanol" },
  { id: "21", name: "Hexane", link: "/products/hexane" },
  { id: "22", name: "Hexane", link: "/products/hexane" },
  { id: "23", name: "Hexane", link: "/products/hexane" },
  { id: "24", name: "Hexane", link: "/products/hexane" },
  { id: "25", name: "Isopropanol", link: "/products/isopropanol" },
  { id: "26", name: "Isopropanol", link: "/products/isopropanol" },
  { id: "27", name: "Isopropanol", link: "/products/isopropanol" },
  { id: "28", name: "Isopropanol", link: "/products/isopropanol" },
  { id: "29", name: "Methanol", link: "/products/methanol" },
  { id: "30", name: "Methanol", link: "/products/methanol" },
  { id: "31", name: "Methanol", link: "/products/methanol" },
  { id: "32", name: "Methanol", link: "/products/methanol" },
  { id: "33", name: "Toluene", link: "/products/toluene" },
  { id: "34", name: "Toluene", link: "/products/toluene" },
  { id: "35", name: "Toluene", link: "/products/toluene" },
  { id: "36", name: "Toluene", link: "/products/toluene" },
  { id: "37", name: "Water", link: "/products/water" },
  { id: "38", name: "Water", link: "/products/water" },
  { id: "39", name: "Water", link: "/products/water" },
  { id: "40", name: "Water", link: "/products/water" },
  { id: "41", name: "Acetone", link: "/products/acetone" },
  { id: "42", name: "Acetone", link: "/products/acetone" },
  { id: "43", name: "Acetone", link: "/products/acetone" },
  { id: "44", name: "Acetone", link: "/products/acetone" },
  { id: "45", name: "Propylene Glycol", link: "/products/propylene-glycol" },
  { id: "46", name: "Propylene Glycol", link: "/products/propylene-glycol" },
  { id: "47", name: "Propylene Glycol", link: "/products/propylene-glycol" },
  { id: "48", name: "Propylene Glycol", link: "/products/propylene-glycol" },
  { id: "49", name: "Cyclohexane", link: "/products/cyclohexane" },
  { id: "50", name: "Cyclohexane", link: "/products/cyclohexane" },
  { id: "51", name: "Cyclohexane", link: "/products/cyclohexane" },
  { id: "52", name: "Cyclohexane", link: "/products/cyclohexane" },
  { id: "53", name: "Glycerol", link: "/products/glycerol" },
  { id: "54", name: "Glycerol", link: "/products/glycerol" },
  { id: "55", name: "Glycerol", link: "/products/glycerol" },
  { id: "56", name: "Glycerol", link: "/products/glycerol" },
  {
    id: "57",
    name: "Dimethyl Sulfoxide",
    link: "/products/dimethyl-sulfoxide",
  },
  {
    id: "58",
    name: "Dimethyl Sulfoxide",
    link: "/products/dimethyl-sulfoxide",
  },
  {
    id: "59",
    name: "Dimethyl Sulfoxide",
    link: "/products/dimethyl-sulfoxide",
  },
  {
    id: "60",
    name: "Dimethyl Sulfoxide",
    link: "/products/dimethyl-sulfoxide",
  },
  { id: "61", name: "Ethyl Acetate", link: "/products/ethyl-acetate" },
  { id: "62", name: "Ethyl Acetate", link: "/products/ethyl-acetate" },
  { id: "63", name: "Ethyl Acetate", link: "/products/ethyl-acetate" },
  { id: "64", name: "Ethyl Acetate", link: "/products/ethyl-acetate" },
  { id: "65", name: "Butanol", link: "/products/butanol" },
  { id: "66", name: "Butanol", link: "/products/butanol" },
  { id: "67", name: "Butanol", link: "/products/butanol" },
  { id: "68", name: "Butanol", link: "/products/butanol" },
  { id: "69", name: "Acetic Acid", link: "/products/acetic-acid" },
  { id: "70", name: "Acetic Acid", link: "/products/acetic-acid" },
  { id: "71", name: "Acetic Acid", link: "/products/acetic-acid" },
  { id: "72", name: "Acetic Acid", link: "/products/acetic-acid" },
  { id: "73", name: "Formic Acid", link: "/products/formic-acid" },
  { id: "74", name: "Formic Acid", link: "/products/formic-acid" },
  { id: "75", name: "Formic Acid", link: "/products/formic-acid" },
  { id: "76", name: "Formic Acid", link: "/products/formic-acid" },
  { id: "77", name: "Sodium Chloride", link: "/products/sodium-chloride" },
  { id: "78", name: "Sodium Chloride", link: "/products/sodium-chloride" },
  { id: "79", name: "Sodium Chloride", link: "/products/sodium-chloride" },
  { id: "80", name: "Sodium Chloride", link: "/products/sodium-chloride" },
  { id: "81", name: "Glycol", link: "/products/glycol" },
  { id: "82", name: "Glycol", link: "/products/glycol" },
  { id: "83", name: "Glycol", link: "/products/glycol" },
  { id: "84", name: "Glycol", link: "/products/glycol" },
  { id: "85", name: "Boric Acid", link: "/products/boric-acid" },
  { id: "86", name: "Boric Acid", link: "/products/boric-acid" },
  { id: "87", name: "Boric Acid", link: "/products/boric-acid" },
  { id: "88", name: "Boric Acid", link: "/products/boric-acid" },
];

const ProductsGroupBy4 = [];

for (let i = 0; i < Products.length; i += 4) {
  ProductsGroupBy4.push(Products.slice(i, i + 4));
}

function IndustrialProductsList() {
  //   const [searchItem, setSearchItem] = useState("");
  //   const [displayProducts, setDisplayProducts] = useState(ProductsGroupBy4);

  //   const debouncedSearchResults = useDebounce(async (query: string) => {
  //     if (query.length === 0) {
  //       setSearchItem(""); // Reset loading state
  //       return;
  //     }
  //     try {
  //       const results = Products.filter(product=> product.name.includes(searchItem));
  //       setDisplayProducts(results)
  //     } finally {
  //       setIsLoading(false); // Reset loading state
  //     }
  //   }, 1000);

  return (
    <div className="bg-gray-1 space-y-[50px] mb-[50px]">
      <BannerSection />
      <SearchProductSection />
      <ProductListSection ProductsGroupBy4={ProductsGroupBy4} />
    </div>
  );
}

export default IndustrialProductsList;
