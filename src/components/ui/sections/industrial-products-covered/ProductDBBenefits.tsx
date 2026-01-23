import React from "react";
import Icon from "@/components/svgs";

type Props= {
  className?:string;
}

function ProductDBBenefits({className}: Props) {
  const cards = [
    {
      id: 1,
      icon: <Icon name="lineGraph" />,
      title: "Comprehensive Cost Analysis",
      description:
        "Detailed breakdown of production costs, including raw materials, utilities, labor, and capital investments.",
    },
    {
      id: 2,
      icon: <Icon name="globe" />,
      title: "Global Market Insights",
      description:
        "Access to regional price variations, supply- demand dynamics, and key market trends across different geographies.",
    },
    {
      id: 3,
      icon: <Icon name="circularArrows" />,
      title: "Regular Updates",
      description:
        "Quarterly updates on price movements, technological advancements, and regulatory changes affecting product costs.",
    },
  ];

  return (
    <>
      <section className={`${className ?? ""} `}>
        <div className="stn-pad-x space-y-4">
          <div>
            <h2 className="stn-h1 text-purple-1 text-center">
              Why Choose Our Product Database
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cards.map(({ icon, title, description }) => {
              return (
                <div
                  key={title}
                  className=" p-4 flex flex-col justify-baseline items-center gap-4 rounded-2xl border border-gray-4 bg-white "
                >
                  <div className="rounded-full bg-gray-4 w-15 h-15 lg:w-21 lg:h-21 flex items-center justify-center">
                    {icon}
                  </div>
                  <div>
                    <p className="text-dark-purple-1 text-center">{title}</p>
                  </div>
                  <div>
                    <p className="text-gray-6 text-center">{description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDBBenefits;
