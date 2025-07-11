"use client";

import OurClients from "@/components/ui/sections/pcr/OurClientsPcr";
import BrowseIndustry from "@/components/ui/sections/industrial-products-covered/BrowseIndustry";
import MCRReportsBanner from "@/components/ui/sections/mcr-reports/Banner";
import SearchSection from "@/components/ui/sections/mcr-reports/SearchSection";
import { CSSProperties, useState } from "react";
import ProductDBBenefits from "@/components/ui/sections/industrial-products-covered/ProductDBBenefits";
import MethodologySection from "@/components/ui/sections/industrial-products-covered/MethodologySection";
import MCRReportsList from "@/components/ui/sections/mcr-reports/ReportsList";

const INDUSTRIES = [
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

const INDUSTRY_BG: CSSProperties = {
  background:
    "linear-gradient(258deg, #FFF 1.15%, #D3DDF8 47.52%, #F3E9F4 98.84%)",
};

function MCRReports() {
  const [searchTerm, setSearchTerm] = useState("");
  const [industryList, setIndustryList] = useState(INDUSTRIES);
  const [activeIndustry, setActiveIndustry] = useState(
    INDUSTRIES.find((i) => i.isActive)?.name || ""
  );
  const [loading, setLoading] = useState(true);

  const handleIndustryFilter = async (
    id: number,
    name: string,
    isActive: boolean
  ) => {
    setLoading(true);
    // setPage(1); // Reset to page 1
    setIndustryList((prev) =>
      prev.map((industry) => ({
        ...industry,
        isActive: industry.id === id ? isActive : false,
      }))
    );

    setActiveIndustry(isActive ? name : "");
  };

  console.log(activeIndustry, loading, "wsdcx");
  return (
    <>
      <div className="">
        <MCRReportsBanner />
        <SearchSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <BrowseIndustry
          industryList={industryList}
          onIndustrySelect={handleIndustryFilter}
          style={INDUSTRY_BG}
        />
        <MCRReportsList className={"py-10 bg-gray-1"} />
        <OurClients />
        <ProductDBBenefits className="bg-gray-1 py-[50px]" />
        <MethodologySection
          bottomBgcolor={"bg-gray-4"}
          imageUrl="/industrial-products-covered/methodology.webp"
          onClick={() => console.log("clicked")}
          buttonText="View More"
          description="Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan."
        />
      </div>
    </>
  );
}

export default MCRReports;
