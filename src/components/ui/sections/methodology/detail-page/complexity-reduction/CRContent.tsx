function CRContent() {
  return (
    <>
      <div className="space-y-4">
        <h2 className="stn-h2 text-purple-1">
          Our Methodology for Complexity Reduction
        </h2>
        <p className="text-black-2">
          Our methodology applies structured analytics to identify and reduce
          product, supplier, and operational complexity without compromising
          performance or value. The approach is designed to deliver end-to-end
          visibility, measurable impact, and scalable improvements across
          procurement and supply chain operations.
        </p>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Data Integration & Structuring
          </h3>
          <p className="text-black-2">
            The process begins by building a reliable and consistent data
            foundation across the organisation. Relevant datasets are
            consolidated and structured to ensure accuracy and comparability
            before complexity analysis.
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>
              Data sourced from procurement, supply chain, operations, and
              product systems.
            </li>
            <li>Inputs cleaned and standardised into a unified taxonomy.</li>
            <li>
              Alignment across SKUs, suppliers, raw materials, and packaging.
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Segmentation & Complexity Mapping
          </h3>
          <p className="text-black-2">
            Once structured, data is segmented to reveal fragmentation and
            redundancy across the value chain. This step highlights where
            complexity is created and how it spreads across products, materials,
            and suppliers.
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>
              Segmentation based on spend, volume, frequency, risk, and
              strategic relevance.
            </li>
            <li>
              Mapping of complexity drivers across products, inputs, and
              sourcing.
            </li>
            <li>Identification of overlaps and inefficiencies.</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Complexity Scoring & Prioritisation
          </h3>
          <p className="text-black-2">
            Each element within the portfolio is assessed using a consistent
            scoring logic. This enables objective prioritisation of
            high-complexity areas that deliver limited value.
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>
              Complexity scores assigned to SKUs, materials, and suppliers.
            </li>
            <li>
              Evaluation based on demand variability, sourcing dependency,
              operational effort, and lifecycle stage.
            </li>
            <li>Clear prioritisation of low-value, high-effort elements.</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Opportunity Identification
          </h3>
          <p className="text-black-2">
            Analytical techniques are applied to convert complexity insights
            into actionable opportunities. This step focuses on improving
            efficiency, reducing cost, and lowering operational risk.
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>Benchmarking and scenario analysis.</li>
            <li>
              Identification of SKU rationalisation, supplier consolidation, and
              packaging harmonisation opportunities.
            </li>
            <li>Quantification of cost, efficiency, and risk impact.</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Simplification Roadmap
          </h3>
          <p className="text-black-2">
            Findings are translated into a structured, execution-ready roadmap
            aligned with organisational objectives. Recommendations are
            supported with clear impact assessment to guide implementation.
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>Practical, goal-aligned simplification strategies.</li>
            <li>
              Focus on cost reduction, agility, supplier performance, and
              portfolio streamlining.
            </li>
            <li>Dashboards outlining financial and operational impact.</li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default CRContent;
