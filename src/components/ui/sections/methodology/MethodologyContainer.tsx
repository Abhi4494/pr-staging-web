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
}

function MethodologyContainer() {
  const data = MethodologyCardsData;

  return (
    <>
      <MethodologyBanner />
      <section>
        <div className="stn-pad-x my-[25px]">
          {<MethodologyCardList data={data} />}
        </div>
      </section>
    </>
  );
}

export default MethodologyContainer;
