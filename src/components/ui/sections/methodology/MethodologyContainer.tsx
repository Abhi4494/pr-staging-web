"use client";
import MethodologyCardList from "./CardList";
import MethodologyContent from "./MethodologyContent";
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
      <section>
        <div className="stn-pad-x my-[25px]">
          {false && <MethodologyCardList data={data} />}
          {<MethodologyContent />}
        </div>
      </section>
    </>
  );
}

export default MethodologyContainer;
