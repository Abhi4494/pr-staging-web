"use client";
import { SearchProvider } from "@/components/ui/common/new_context_providers/SearchContext";
import PartofourTeam from "@/components/ui/sections/career/PartofourTeam";
import Contact from "@/components/ui/sections/contact-us/Contact";
import Banner from "./Banner";
import Jobfilter from "./Jobfilter";
import { handleScrollIntoView } from "@/utils/helpers";
import React from "react";

interface Props {
  h1Text?: string;
  breadCrumb?: string;
}

const PageContainer = ({ h1Text, breadCrumb }: Props) => {
  const jobCardsRef = React.useRef<HTMLDivElement | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    handleScrollIntoView<HTMLDivElement>(
      jobCardsRef,
      "start",
      "smooth",
      "start",
    );
  }

  return (
    <SearchProvider>
      <div>
        <Banner
          h1Text={h1Text || "Explore Opportunities"}
          breadCrumb={breadCrumb}
          handleSubmit={handleSubmit}
        />
        <Jobfilter ref={jobCardsRef} />
        <PartofourTeam />
        <Contact />
      </div>
    </SearchProvider>
  );
};

export default PageContainer;
