"use client";
import { usePageH1Text } from "@/hooks/usePageH1Text";
import MethodologyCardList from "./CardList";
import MethodologyBanner from "./MethodologyBanner";
import { MethodologyCardsData } from "./MethodologyData";

export interface Card {
  id: number;
  image: string;
  title: string;
  description: string;
  buttonLabel: string;
  link: string;
  show: boolean;
  showBtn: boolean;
}

function MethodologyContainer() {
  const data = MethodologyCardsData;
  // methodology
  const apiBody = {
    slug: "methodology",
  };

  const defaultH1Text = "Methodology";

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  return (
    <>
      <MethodologyBanner h1Text={h1Text || defaultH1Text} />
      <section>
        <div className="stn-pad-x my-[25px]">
          <p className="text-lg lg:text-2xl text-purple-1 mb-7">
            Discover the methodologies behind our tools, designed to optimise
            procurement, sourcing, and supplier management.
          </p>
          {<MethodologyCardList data={data} />}
        </div>
      </section>
    </>
  );
}

export default MethodologyContainer;
