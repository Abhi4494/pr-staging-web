function PCRDetailContent() {
  return (
    <>
      <article className="space-y-4">
        <h2 className="stn-h2 text-purple-1">
          Our Descriptive Methodology for Production Cost Reports (PCR){" "}
        </h2>
        <p className="text-black-2">
          Our Production Cost Reports are built on a disciplined analytical
          approach designed to deliver accurate and market-aligned cost
          insights. Each report integrates primary intelligence with extensive
          secondary research to provide a transparent assessment of production
          economics across regions.
        </p>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Primary Research
          </h3>
          <p className="text-black-2">
            Primary sources form the backbone of our PCR methodology. We gather
            firsthand, real-time insights through:
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>
              Surveys with industry stakeholders to quantify pricing structures
              and cost drivers.
            </li>
            <li>
              Face-to-face and telephonic interviews with manufacturers,
              distributors, researchers, process consultants, and procurement
              professionals.
            </li>
          </ul>
          <p>
            This stage helps us refine assumptions, validate market inputs,
            understand operational practices, and identify regional variations
            that influence cost behaviour.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Secondary Research
          </h3>
          <p className="text-black-2">
            Secondary research complements our primary findings and provides
            broader context and validation. Our secondary data sources include:
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>
              Proprietary databases with historical price, cost, and production
              data.
            </li>
            <li>Annual reports and financials of major manufacturers.</li>
            <li>Trade journals, industry publications, and white papers.</li>
            <li>Government statistics and regulatory documents.</li>
            <li>News sources and market-monitoring platforms.</li>
          </ul>
          <p>
            These inputs help us cross-verify market trends, cost benchmarks,
            supply-demand dynamics, and product-level developments.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Data Processing & Analysis
          </h3>
          <p className="text-black-2">
            Collected data undergoes rigorous verification and statistical
            processing. Our analysts use structured models to evaluate:
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>Raw material cost behaviour.</li>
            <li>Utility requirements and cost impacts.</li>
            <li>Regional variations in wages, energy, logistics, and taxes.</li>
            <li>Operational efficiencies and plant-level assumptions.</li>
          </ul>
          <p>
            This ensures each cost component is transparent, defensible, and
            reflective of real market conditions.
          </p>
        </div>
        <p className="font-medium">
          The final PCR delivers a clear, structured breakdown of production
          costs, enabling users to understand key cost drivers, benchmark
          locations, and interpret pricing behaviour across global markets.
        </p>
      </article>
    </>
  );
}

export default PCRDetailContent;
