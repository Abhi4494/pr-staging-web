function OurMethodology() {
  const style = {
    background:
      "var(--grDIENT, linear-gradient(180deg, #000 17.6%, #2C0065 97.83%))",
  };

  const boxstyle = {
    borderRadius: "8px",
    background: "rgba(255, 255, 255, 0.10)",
    backdropFilter: "blur(11.300000190734863px)",
  };

  const methods = [
    {
      id: 1,
      title: "Material & HS Code Mapping",
      description:
        "Materials are classified into categories and mapped to relevant HS codes to ensure consistent trade and tariff treatment across countries.",
      className: "-top-2 left-0 xl:left-[2%]",
    },
    {
      id: 2,
      title: "Trade Lane Identification",
      description:
        "Identification of trade lanes basis manufacturing hubs & major ports for respective plant locations to reflect accurate trade flow.",
      className: "top-[30%] left-0 xl:left-[0%]",
    },
    {
      id: 3,
      title: "Port Charges & Sea Freight",
      description:
        "Comprehensive port charges and sea freight are regularly updated from port authority websites, freight forwarders & our internal database.",
      className: "top-[60%] left-0 xl:left-[2%]",
    },
    {
      id: 4,
      title: "Tariffs & Duties Integration",
      description:
        "Tariffs & Duties are sourced from government websites & subscribed international databases.",
      className: "top-0 xl:top-[15%] right-0 xl:right-[7%]",
    },
    {
      id: 5,
      title: "Market intelligence",
      description:
        "Market intelligence is provided using our regularly tracked data on tariffs, fuels & sea freight.",
      className: "top-1/2 xl:top-[50%] right-0 xl:right-[0%]",
    },
    // {
    //   id: 6,
    //   title: "Data Discovery & Integration",
    //   description:
    //     "We unify and clean supply chain data using automated tools.",
    //   className: "top-[60%] right-[0%]",
    // },
  ];

  return (
    <>
      <section style={style}>
        <div className="stn-pad-x pb-0! py-7 md:py-13 text-white">
          <div className="mb-12 max-w-6xl mx-auto text-center">
            <h2 className="stn-h2 mb-4">Our Methodology</h2>
            <p>
              We follow a systematic, data-driven approach to deliver complete
              sourcing transparency and empower smarter procurement decisions.
              Our five-stage methodology ensures clarity, cost efficiency, and
              resilient supply chain strategies:
            </p>
          </div>
          <div className="max-xl:pb-7 sourcing-compass-methodology relative mx-auto flex flex-wrap gap-4 min-h-[500px]">
            {methods.map((method, index) => {
              const { title, description, className } = method;
              return (
                <div
                  key={index}
                  style={boxstyle}
                  className={`md:max-xl:flex-[1_1_45%] xl:absolute xl:max-w-[480px] p-3 ${className}`}
                >
                  <p className="text-light-purple text-lg font-semibold">
                    {title}
                  </p>
                  <p>{description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default OurMethodology;
