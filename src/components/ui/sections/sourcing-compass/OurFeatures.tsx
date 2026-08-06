import ImageComp from "../../common/defaults/ImageComp";

function OurFeatures() {
  const features = [
    {
      id: 1,
      title: "Tariff & Duty Visibility",
      description:
        "Gain clear visibility into applicable tariffs, local duties, and taxes across sourcing origins and destinations.",
    },
    {
      id: 2,
      title: "Port-Specific Freight & Handling Charges",
      description:
        "Access port-wise sea freight and handling charges for precise route-level cost evaluation.",
    },
    {
      id: 3,
      title: "Integrated Inland Logistics Network",
      description:
        "Visualize full inland connectivity between cities, ports, and countries.",
    },
    {
      id: 4,
      title: "EXW / FOB / CIF to DDP Conversion",
      description:
        "Instantly convert supplier quotations across Incoterms to DDP prices for accurate cost comparison.",
    },
    {
      id: 5,
      title: "End-to-End Landed Cost Transparency",
      description:
        "Track every cost component from supplier price to final delivery, ensuring complete traceability across the supply chain.",
    },
    {
      id: 6,
      title: "Editable Stimulator",
      description:
        "Edit and manage miscellaneous charges with flexibility to reflect your specific procurement scenario.",
    },
    {
      id: 7,
      title: "Multi-Currency Support",
      description:
        "Work seamlessly across multiple currencies to support global sourcing and cost alignment.",
    },
    {
      id: 8,
      title: "Excel Export Capability",
      description:
        "Export tariff matrix as well as detailed cost breakdowns in one click.",
    },
  ];

  return (
    <>
      <section className="overflow-hidden sourcing-compass-features">
        <div className="overflow-hidden stn-pad-x pt-8">
          <h2 className="stn-h2 text-purple-1 mb-4">Our Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {features.map((feature, index) => {
              const { title, description } = feature;
              return (
                <div key={index} className="bg-white p-4">
                  <p className="pl-2 text-lg text-purple-3 font-semibold mb-2 border-l-3 border-purple-3">
                    {title}
                  </p>
                  <p className="text-black-1 text-justify">{description}</p>
                </div>
              );
            })}
          </div>
          <ImageComp
            src={"/sourcing-compass/our-feature.webp"}
            alt="Sourcing compass dashboard"
            width={1100}
            customClassName="pt-5 lg:pt-10 pb-10 px-4 lg:px-14"
          />
        </div>
      </section>
    </>
  );
}

export default OurFeatures;
