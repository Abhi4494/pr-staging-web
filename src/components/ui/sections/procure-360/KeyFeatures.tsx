function KeyFeatures() {
  const activStyle = {
    borderRadius: "8px",
    borderTop: "8px solid var(--light-puruple, #BA99FF)",
    background: "rgba(255, 255, 255, 0.06)",
    backdropFilter: "blur(7.699999809265137px)",
  };
  const style = {
    borderRadius: "8px",
    borderTop: "8px solid transparent",
    background: "rgba(255, 255, 255, 0.06)",
    backdropFilter: "blur(7.699999809265137px)",
  };

  const KeyFeatures = [
    {
      id: 1,
      title: "Material Flow Trends",
      list: [
        {
          id: 1,
          desc: "Gain complete visibility into how materials move across global markets",
        },
        {
          id: 2,
          desc: "Identify key sourcing locations",
        },
        {
          id: 3,
          desc: "Optimize supply chain and logistics cost",
        },
        {
          id: 4,
          desc: "Access port-level data for unmatched transparency",
        },
      ],
      isActive: true,
      style: activStyle,
    },
    {
      id: 2,
      title: "Supplier Landscape",
      list: [
        {
          id: 1,
          desc: "Discover new sourcing possibilities and strengthen your supply chain",
        },
        {
          id: 2,
          desc: "Expand your supplier base by up to 10x",
        },
        {
          id: 3,
          desc: "Build resiliency during disruptions like COVID-19 or US-China trade shifts",
        },
        {
          id: 4,
          desc: "Evaluate incumbent supplier efficiency with data-backed insights",
        },
      ],
      isActive: false,
      style: style,
    },
    {
      id: 3,
      title: "Price Benchmarking",
      list: [
        {
          id: 1,
          desc: "Powerful competitive intelligence at your fingertips",
        },
        {
          id: 2,
          desc: "Compare your procurement prices vs. market or competitors",
        },
        {
          id: 3,
          desc: "Benchmark product grades against industry standards",
        },
        {
          id: 4,
          desc: "Quantify performance and set precise procurement KPIs",
        },
      ],
      isActive: false,
      style: style,
    },
    {
      id: 4,
      title: "Customized Insights",
      list: [
        {
          id: 1,
          desc: "Turn data into strategic, actionable decisions",
        },
        {
          id: 2,
          desc: "Uncover cost-saving opportunities",
        },
        {
          id: 3,
          desc: "Drill down with multiple levels of data granularity",
        },
        {
          id: 4,
          desc: "Build smarter sourcing strategies — from market timing to alternative origins",
        },
      ],
      isActive: false,
      style: style,
    },
  ];

  return (
    <>
      <section className="mb-0 bg-[url('/procure-360/key-feature.webp')] bg-no-repeat bg-cover bg-center">
        <div className="stn-pad-x pb-[25px] pt-[50px] md:pb-[50px] md:pt-[80px]">
          <h2 className="stn-h2 text-white">
            Key Features Of Our{" "}
            <span className="bg-purple-1 inline-block px-1 rounded-lg">
              Procure 360
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 text-white">
            {KeyFeatures.map((feature, index) => {
              return (
                <div
                  key={index}
                  style={feature.style}
                  className="p-3 leading-8"
                >
                  <p
                    className={`border-b border-white pb-4 mb-4 ${
                      feature.isActive ? "text-purple-lg" : ""
                    } font-bold text-lg xl:text-2xl`}
                  >
                    {feature.title}
                  </p>
                  <ul className="list-disc pl-4">
                    {feature.list.map((item, index) => (
                      <li
                        key={index}
                        className="mb-2 text-gray-5"
                      >
                        {item.desc}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default KeyFeatures;
