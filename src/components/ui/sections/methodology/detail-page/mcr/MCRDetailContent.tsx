function MCRDetailContent() {
  return (
    <>
      <div className="space-y-4">
        <h2 className="stn-h2 text-purple-1">
          Our Descriptive Methodology for Plant Project Reports
        </h2>
        <p className="text-black-2">
          Our Manufacturing Plant Reports use an extensive, engineering-oriented
          methodology that evaluates every variable influencing project
          feasibility, cost structure, and long-term viability. This approach
          blends market intelligence, process engineering, and financial
          modelling to create a complete assessment of plant setup requirements.
        </p>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Scoping & Framework Development
          </h3>
          <p className="text-black-2">
            We begin by defining the project objectives, establishing estimation
            parameters, and identifying all major cost components. A tailored
            research and evaluation framework is then developed to align the
            study with the technology, capacity, and regional requirements of
            the proposed plant.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Data Collection
          </h3>
          <p className="text-black-2">
            We combine targeted primary research with deep secondary research to
            support every technical and economic assumption.
          </p>
          <p className="text-black-1 font-medium">Primary inputs include:</p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>
              Interviews with process engineers, manufacturers, consultants, and
              equipment suppliers.
            </li>
            <li>
              Surveys on raw material availability, utility tariffs, labour
              structures, and operational practices.
            </li>
          </ul>
          <p className="text-black-1 font-medium">
            Secondary research includes:
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>
              Industry databases, trade publications, and technical papers.
            </li>
            <li>
              Financial disclosures, engineering handbooks, and process
              literature.
            </li>
            <li>Market data on raw materials, energy, and product pricing.</li>
          </ul>
          <p>
            This dual approach ensures the dataset is accurate, representative,
            and applicable for feasibility modelling.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Process Mapping & Technical Analysis
          </h3>
          <p className="text-black-2">
            Using validated data, we map the full manufacturing process,
            capturing:
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>Raw material specifications and consumption patterns.</li>
            <li>Utility consumption across production stages.</li>
            <li>Equipment requirements and operational parameters.</li>
            <li>Material and energy balances.</li>
            <li>Technology variations and their cost implications.</li>
          </ul>
          <p>
            This section establishes the engineering baseline for assessing the
            plant.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-black-2">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Cost Modelling
          </h3>
          <p className="text-black-2">
            We prepare a detailed cost model covering:
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li className="1">
              <p className="font-medium text-black-1">Variable Costs:</p>
              <p>Raw materials, utilities, labour, and by-product credits</p>
            </li>
            <li>
              <p className="font-medium text-black-1">Fixed Costs:</p>
              <p>
                Maintenance, overheads, depreciation, financing, insurance, and
                administrative expenses
              </p>
            </li>
            <li>
              <p className="font-medium text-black-1">Capital Costs:</p>
              <p>
                Land, civil works, machinery, auxiliary systems, engineering
                charges, contingencies, and working capital
              </p>
            </li>
          </ul>
          <p>
            Each estimate is regionally adjusted to reflect realistic
            installation and operating conditions.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-black-2 Economic Evaluation ">
          <h3 className="text-lg md:text-2xl text-black-1 font-semibold">
            Economic Evaluation
          </h3>
          <p className="text-black-2">
            We develop comprehensive financial projections incorporating:
          </p>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            <li>Income and expenditure forecasts.</li>
            <li>Payback period.</li>
            <li>Net Present Value (NPV).</li>
            <li>Internal Rate of Return (IRR).</li>
            <li>Sensitivity analyses on key financial drivers.</li>
          </ul>
          <p>
            This enables stakeholders to evaluate long-term profitability and
            risk.
          </p>
        </div>
        <p className="font-medium">
          The final report provides a complete, technically grounded feasibility
          study that supports investment planning, capacity decisions, and
          operational strategy across global manufacturing environments.
        </p>
      </div>
    </>
  );
}

export default MCRDetailContent;
