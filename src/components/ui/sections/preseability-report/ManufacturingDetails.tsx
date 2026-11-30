import { ManufacturingInfo } from "@/types";

// interface ManufacturingInfoProps {
//   data: ManufacturingInfo;
// }

type props = {
  productName: string;
};

function ManufacturingDetails({ productName }: props) {
  const data: ManufacturingInfo = {
    rawMaterialIntro:
      "According to the 1,1-Difluoroethane manufacturing plant project report, the key raw materials used in the production of 1,1-Difluoroethane include acetylene, vinyl chloride.",
    processIntro:
      "The extensive 1,1-Difluoroethane production cost report consists of the following major industrial manufacturing processes:",
    processes: [
      {
        title: "Production from acetylene:",
        description:
          "The manufacturing process of 1,1-Difluoroethane involves the fluorination reaction of acetylene with anhydrous hydrogen fluoride in the presence of AlF3 in the gas phase and fluorosulfonic acid in the liquid phase as the catalysts to produce 1,1-Difluoroethane as the final product.",
      },
      {
        title: "Production from vinyl chloride:",
        description:
          "The manufacturing process of 1,1-Difluoroethane involves the fluorination reaction of vinyl chloride with anhydrous hydrogen fluoride to produce 1,1-Difluoroethane as the final product.",
      },
    ],
    productDescription:
      "1,1-Difluoroethane is a highly inflammable, colorless, and odorless compressed liquified gas having the molecular formula C2H4F2 and a molecular weight of 66.05 g/mol. It has a boiling point of -24.05 °C and melting point of -118.6 °C. It is poorly soluble in water, with a solubility of 0.052 g/100 ml at 25 °C. It is less dense than water, around 0.95 g/cc @ 68 °F. It has a vapor pressure of 2.3. It has a log P value of 1.57 and a viscosity of 0.294 cP @ 50 °F.",
  };
  return (
    <>
      <section
        id="manufacturing-details-section"
        className="manufacturing-details-section scroll-m-[140px]"
      >
        <div className="md-container">
          <div>
            <div className="bg-gray-4 stn-pad-x py-4 leading-14">
              <h2 className="stn-h2 font-normal! text-purple-2 pl-4 border-l border-dark-purple-1">
                Manufacturing Details
              </h2>
            </div>

            <div className="bg-white stn-pad-x">
              <div className="px-1 py-6 space-y-6 text-gray-800">
                {/* Raw Material Intro */}
                <div>
                  <h3 className="text-lg lg:text-2xl text-black-1 font-medium mb-1">
                    Raw Material for {productName} Production
                  </h3>
                  <p className="text-black-2">{data.rawMaterialIntro}</p>
                </div>

                {/* Manufacturing Process Intro */}
                <div>
                  <h3 className="text-lg lg:text-2xl text-black-1 font-medium mb-1">
                    Manufacturing Process of {productName}
                  </h3>
                  <p className="text-black-2">{data.processIntro}</p>
                </div>

                {/* Sub-processes */}
                {data.processes.map((process, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-1 p-4 rounded-lg border border-gray-4"
                  >
                    <h4 className="text-black-1 text-lg font-medium mb-1">
                      {process.title}
                    </h4>
                    <p className="text-black-2 leading-7">
                      {process.description}
                    </p>
                  </div>
                ))}

                {/* Final Description */}
                <div>
                  <p className="text-black-2 leading-8">
                    {data.productDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ManufacturingDetails;
