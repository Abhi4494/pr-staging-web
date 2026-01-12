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
  const { slug } = props;

  const h1Text =
    slug === "manufacturing-plant-project-report"
      ? "Descriptive Methodology for Manufacturing Plant Project Reports"
      : slug === "production-cost-report"
      ? "Descriptive Methodology for Production Cost Reports"
      : slug === "price-trends"
      ? "Descriptive Methodology for Price Trends"
      : "Methodology";

  return (
    <>
      <MethodologyDetailBanner {...props} h1Text={h1Text} />
      <section>
        <div className="stn-pad-x my-[25px]">
          {<MethodologyContent {...props} />}
        </div>
      </section>
    </>
  );
}

export default MethodologyDetailContainer;
