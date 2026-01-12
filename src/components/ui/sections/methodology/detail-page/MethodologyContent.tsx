import { MethodologyDescriptionData } from "../MethodologyData";
import CRContent from "./complexity-reduction/CRContent";
import MCRDetailContent from "./mcr/MCRDetailContent";
import PCRDetailContent from "./pcr/PCRDetailContent";
import PriceTrendDetailContent from "./price-trends/PriceTrendDetailContent";

interface Props {
  slug: string;
}

interface ContentSection {
  h3?: string;
  description?: string;
  listType?: string;
  list?: {
    id: number;
    title?: string;
    description?: string;
  }[];
}

function MethodologyContent(props: Props) {
  const { slug } = props;
  const content = MethodologyDescriptionData;
  const { h2, first, second, third, fourth, Fifth, sixth } = content;

  if (slug === "production-cost-report") {
    return (
      <>
        <PCRDetailContent />
      </>
    );
  }
  if (slug === "manufacturing-plant-project-report") {
    return (
      <>
        <MCRDetailContent />
      </>
    );
  }
  if (slug === "price-trends") {
    return (
      <>
        <PriceTrendDetailContent />
      </>
    );
  }
  if (slug === "complexity-reduction") {
    return (
      <>
        <CRContent />
      </>
    );
  }

  return (
    <div className="space-y-4 md:space-y-7">
      <h2 className="stn-h2 text-purple-1">{h2}</h2>
      <Section {...first} />
      <Section {...second} />
      <Section {...third} />
      <Section {...fourth} />
      <Section {...Fifth} />
      <Section {...sixth} />
    </div>
  );
}

export default MethodologyContent;

function Section(props: ContentSection) {
  const { h3 = "", description = "", list = [], listType = "simple" } = props;

  const isListValid = Array.isArray(list) && list.length > 0;
  const isContentValid = h3 !== "" || description !== "" || isListValid;

  return (
    isContentValid && (
      <div className="flex flex-col gap-4">
        {h3 && <h3 className="text-lg md:text-2xl text-purple-1">{h3}</h3>}
        {description && <p className="text-black-2">{description}</p>}
        {isListValid && (
          <div
            className={`flex flex-col ${
              listType === "simple"
                ? "simple gap-4 md:gap-7"
                : "other gap-2 lg:w-1/2"
            }`}
          >
            {list.map((content, index) => {
              const { title, description } = content;
              return (
                <div
                  key={index}
                  className={`${listType === "simple" ? "" : "list-disc pl-4"}`}
                >
                  {title && (
                    <p className="text-lg font-semibold text-black-1">
                      {title}
                    </p>
                  )}
                  {description && (
                    <p
                      className={`text-black-2 ${
                        listType === "simple" ? "" : "list-item"
                      }`}
                    >
                      {description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    )
  );
}
