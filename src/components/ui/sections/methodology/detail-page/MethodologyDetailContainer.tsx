"use client";
import MethodologyContent from "./MethodologyContent";
import MethodologyDetailBanner from "./MethodologyDetailBanner";

export interface Card {
  id: number;
  image: string;
  title: string;
  description: string;
  buttonLabel: string;
  link: string;
}

interface Props {
  slug: string;
}

function MethodologyDetailContainer(props: Props) {

  return (
    <>
      <MethodologyDetailBanner {...props} />
      <section>
        <div className="stn-pad-x my-[25px]">{<MethodologyContent {...props}/>}</div>
      </section>
    </>
  );
}

export default MethodologyDetailContainer;
