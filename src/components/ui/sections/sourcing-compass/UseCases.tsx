import ImageComp from "../../common/defaults/ImageComp";

function UseCases() {
  const style = {
    borderRadius: "16px",
    border: "1px solid var(--Grey-4, #EAEEFE)",
    background:
      "linear-gradient(180deg, #EAEEFE 0%, rgba(255, 255, 255, 0.00) 100%)",
  };

  return (
    <>
      <section>
        <div className="stn-pad-x">
          <h2 className="stn-h2 text-purple-1 mb-6">Use Cases</h2>
          {/* Card-1 */}
          <div className="space-y-5">
            <div style={style} className="grid md:grid-cols-2 gap-8 p-6">
              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <ImageComp
                    src={"/sourcing-compass/sourcing.webp"}
                    alt={"Sourcing Optimization Intelligence"}
                    width={24}
                    height={36}
                    customClassName="flex-[0_0_48px]"
                    defaultImageClassName="w-full h-full"
                  />
                  <h3 className="text-lg text-black-1 font-medium">
                    Sourcing Optimization Intelligence
                  </h3>
                </div>
                <p className="text-black-2">
                  Identify optimal sourcing options using granular
                  cost-component analysis across suppliers, routes, and trade
                  lanes.
                </p>
              </div>
              <ImageComp
                src={"/sourcing-compass/usecase.webp"}
                alt={"Sourcing Optimization Intelligence"}
                width={500}
                height={500}
                defaultClassName="w-full h-full"
                defaultImageClassName="w-full h-full object-contain"
              />
            </div>
            {/* Card 2 */}
            <div style={style} className="grid md:grid-cols-2 gap-8 p-6">
              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <ImageComp
                    src={"/sourcing-compass/identify.webp"}
                    alt={
                      "Identify Optimal Sourcing Location across Major Manufacturing Hubs"
                    }
                    width={24}
                    height={36}
                    customClassName="flex-[0_0_48px]"
                    defaultImageClassName="w-full h-full"
                  />
                  <h3 className="text-lg text-black-1 font-medium">
                    Identify Optimal Sourcing Location across Major
                    Manufacturing Hubs
                  </h3>
                </div>
                <p className="text-black-2">
                  Compare landed costs across major manufacturing countries
                  identified for each destination and material.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <ImageComp
                    src={"/sourcing-compass/negotitation.webp"}
                    alt={"Negotiation & Scenario Modelling"}
                    width={24}
                    height={36}
                    customClassName="flex-[0_0_48px]"
                    defaultImageClassName="w-full h-full"
                  />
                  <h3 className="text-lg text-black-1 font-medium">
                    Negotiation & Scenario Modelling
                  </h3>
                </div>
                <p className="text-black-2">
                  Simulate sourcing and negotiation scenarios with advanced
                  benchmarking across suppliers, routes, and Incoterms.
                </p>
              </div>
            </div>
            {/* Card 3 */}
            <div style={style} className="grid md:grid-cols-2 gap-8 p-6">
              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <ImageComp
                    src={"/sourcing-compass/workspace.webp"}
                    alt={"Workspace Analytics"}
                    width={24}
                    height={36}
                    customClassName="flex-[0_0_48px]"
                    defaultImageClassName="w-full h-full"
                  />
                  <h3 className="text-lg text-black-1 font-medium">
                    Workspace Analytics
                  </h3>
                </div>
                <p className="text-black-2">
                  Visualize and analyze your saved workspaces across different
                  quarters to gain sourcing insights.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <ImageComp
                    src={"/sourcing-compass/market.webp"}
                    alt={"Market Intelligence"}
                    width={24}
                    height={36}
                    customClassName="flex-[0_0_48px]"
                    defaultImageClassName="w-full h-full"
                  />
                  <h3 className="text-lg text-black-1 font-medium">
                    Market Intelligence
                  </h3>
                </div>
                <p className="text-black-2">
                  Gain market insights into major cost drivers like tariffs,
                  fuel, and sea freight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default UseCases;
