function Statistics() {
  const stats = [
    {
      id: 1,
      label: "End-to-End Cost Mapping",
      count: 100,
    },
    {
      id: 2,
      label: "Optimized Supply Chain",
      count: 15,
    },
    {
      id: 3,
      label: "Procurement Efficiency Gain",
      count: 20,
    },
    {
      id: 4,
      label: "Identified Cost Savings",
      count: 10,
    },
  ];

  return (
    <>
      <section>
        <div className="stn-pad-x lg:py-10 flex justify-around lg:justify-between gap-4 flex-wrap">
          {stats.map((stat, index) => {
            return (
              <div key={index} className="lg:flex-1 flex flex-col text-center">
                <p className="text-2xl lg:text-5xl text-purple-1 font-bold">{stat.count}%</p>
                <p className="text-black-1 text-lg">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Statistics;
