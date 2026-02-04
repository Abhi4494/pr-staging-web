"use client";
import Banner from "@/components/ui/sections/career/Banner";
import GrowwithUs from "@/components/ui/sections/career/GrowwithUs";
import Overview from "@/components/ui/sections/career/Overview";
import PartofourTeam from "@/components/ui/sections/career/PartofourTeam";
import { usePageH1Text } from "@/hooks/usePageH1Text";
import React from "react";

const Careers = () => {
  const apiBody = {
    slug: "careers",
  };

  const defaultH1Text = "Discover Your Potential";

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  return (
    <div>
      <Banner h1Text={h1Text || defaultH1Text} />
      <Overview />

      <section className="w-full md:pb-[30px] pb-[20px]">
        <div className="text-center pt-10 pb-6">
          <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1">
            Grow With Us
          </h2>
        </div>
        <GrowwithUs />
      </section>

      <PartofourTeam />
    </div>
  );
};

export default Careers;
