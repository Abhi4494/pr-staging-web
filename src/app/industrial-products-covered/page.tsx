"use client";

import Banner from "@/components/ui/sections/industrial-products-covered/Bannner";
import BrowseIndustry from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
import Coverage from "@/components/ui/sections/industrial-products-covered/Coverage";
import MethodologySection from "@/components/ui/sections/industrial-products-covered/MethodologySection";
import ProductDBBenefits from "@/components/ui/sections/industrial-products-covered/ProductDBBenefits";
import ProductList from "@/components/ui/sections/industrial-products-covered/ProductList";
import SearchSection from "@/components/ui/sections/industrial-products-covered/SearchSection";
import { SearchTermContext } from "@/contexts";
import React, { CSSProperties, useState } from "react";

const industries = [
  {
    id: 1,
    name: "Agriculture",
    productCount: "120+ products",
    icon: "/industrial-products-covered/Agriculture.webp",
    alt: "",
    isActive: true,
  },
  {
    id: 2,
    name: "Chemicals",
    productCount: "100+ products",
    icon: "/industrial-products-covered/chemicals.webp",
    alt: "",
    isActive: false,
  },
  {
    id: 3,
    name: "Food and Beverages",
    productCount: "120+ products",
    icon: "/industrial-products-covered/food-and-beverages.webp",
    alt: "",
    isActive: false,
  },
  {
    id: 4,
    name: "Healthcare",
    productCount: "100+ products",
    icon: "/industrial-products-covered/Healthcare.webp",
    alt: "",
    isActive: false,
  },
  {
    id: 5,
    name: "Flavours and Fragrances",
    productCount: "100+ products",
    icon: "/industrial-products-covered/flavours-and-fragrances.webp",
    alt: "",
    isActive: false,
  },
  {
    id: 6,
    name: "Packaging",
    productCount: "100+ products",
    icon: "/industrial-products-covered/packaging.webp",
    alt: "",
    isActive: false,
  },
  {
    id: 7,
    name: "Energy, Metals and Minerals",
    productCount: "100+ products",
    icon: "/industrial-products-covered/energy-metals-and-minerals.webp",
    alt: "",
    isActive: false,
  },
  {
    id: 8,
    name: "Operating Costs, Logistics and Utilities",
    productCount: "100+ products",
    icon: "/industrial-products-covered/operating-costs-logistics-and-utilities.webp",
    alt: "",
    isActive: false,
  },
  {
    id: 9,
    name: "Machinery, Electronics and Durables",
    productCount: "100+ products",
    icon: "/industrial-products-covered/forklift-truck-3d-model-in-blue-and-purple-theme.webp",
    alt: "",
    isActive: false,
  },
];

const industryBgStyle: CSSProperties = {
  // border: "1px solid #000",
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
  // filter: "blur(48.95000076293945px)",
};

const productBgStyle: CSSProperties = {
  // border: 1px solid #000;
  background: "linear-gradient(34deg, #EDF2FF 20.02%, #D3DDF8 79.98%)",
  // filter: "blur(48.95000076293945px)",
};

function IndustrialProductsCovered() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="bg-gray-1 space-y-[50px]">
      <SearchTermContext.Provider value={{ searchTerm, setSearchTerm }}>
        <Banner />
        <Coverage />
        <div className="mb-0">
          <BrowseIndustry industryList={industries} style={industryBgStyle} />
          <SearchSection />
          <div className="pb-[50px]">
            <ProductList style={productBgStyle} />
            <ProductDBBenefits />
          </div>
        </div>
        <MethodologySection
          imageUrl="/industrial-products-covered/methodology.webp"
          onClick={() => console.log("clicked")}
          buttonText="View More"
          description="Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. "
        />
      </SearchTermContext.Provider>
    </div>
  );
}

export default IndustrialProductsCovered;
