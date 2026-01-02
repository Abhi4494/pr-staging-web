"use client";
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

  return (
    <>
      <MethodologyBanner />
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
