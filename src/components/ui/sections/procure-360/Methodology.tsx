function Methodology() {
  const commonStyle = {
    borderRadius: "8px",
    background: "rgba(255, 255, 255, 0.10)",
    backdropFilter: "blur(11.300000190734863px)",
  };

  const methodologies = [
    {
      id: 1,
      title: "Source the Best Date",
      description:
        "We evaluate multiple global vendors to select the highest-quality, most granular trade data for every material.",
      style: commonStyle,
      // className: "",
      className: "",
    },
    {
      id: 2,
      title: "Procure Relevant Data",
      description:
        "Based on verified HSN codes and material criteria, we procure only the datasets that match your exact requirements.",
      style: commonStyle,
      // className: "left-54 top-10",
      className: "lg:translate-y-10",
    },
    {
      id: 3,
      title: "Clean & Standardize",
      description:
        "All raw data is cleaned, deduplicated, and converted into uniform formats—standard units (MT), currency (USD), and consistent material naming.",
      style: commonStyle,
      // className: "left-[432px] top-20",
      className: "lg:translate-y-20",
    },
    {
      id: 4,
      title: "Analyze & Enrich",
      description:
        "We filter out irrelevant shipments and enrich each material with purity, grade, form, trade names, premium categories, and end-use mapping.",
      style: commonStyle,
      // className: "left-[648px] top-30",
      className: "xl:translate-y-30",
    },
    {
      id: 5,
      title: "Validate & Extract Insights",
      description:
        "Multiple QC checks ensure accuracy while our analysts uncover trends, risks, and opportunities across sourcing, pricing, and volumes.",
      style: commonStyle,
      // className: "left-[864px] top-40",
      className: "lg:translate-y-10 xl:translate-y-40",
    },
    {
      id: 6,
      title: "Deliver Ready-to-Use Intelligence",
      description:
        "The final output is a structured, easy-to-use dashboard or report—powered by precise, validated trade analytics.",
      style: commonStyle,
      // className: "left-[1080px] top-50",
      className: "lg:translate-y-20 xl:translate-y-50",
    },
  ];

  return (
    <>
      <section className="spend-analytics-methodology lg:bg-[url('/procure-360/methodology.webp')] bg-no-repeat bg-cover bg-bottom-left xl:bg-bottom">
        <div className="stn-pad-x py-[25px] md:py-[50px] xl:py-[80px] lg:h-[900px] relative max-lg:backdrop-blur-lg">
          <h2 className={`stn-h2 text-white font-semibold  relative mb-4 lg:top-48 xl:top-40`}>
            Our Methodology
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 justify-between gap-4 xl:gap-6 relative lg:top-52 xl:top-44">
            {methodologies.map((method, index) => {
              return (
                <div
                  key={index}
                  className={`xl:max-w-[200px] p-3 ${method.className || ""}`}
                  style={method.style}
                >
                  <p className="text-purple-lg font-semibold text-[25px] md:text-[30px] lg:text-[38px]">
                    {method.id}
                  </p>
                  <p className="font-semibold text-lg text-purple-lg">
                    {method.title}
                  </p>
                  <p className="text-white">{method.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Methodology;
