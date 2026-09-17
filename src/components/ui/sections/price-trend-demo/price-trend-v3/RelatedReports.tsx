const REPORTS = [
  "Butadiene Production from Ethanol",
  "Butadiene Production from Aliphatic Hydrocarbons via Steam Cracking Process",
  "Butadiene Rubber Production from 1,3-Butadiene via Ziegler-Natta Polymerisation",
  "Butadiene Rubber Manufacturing Plant Project Report 2026: Cost Analysis, ROI, and Feasibility Insights",
];

export default function RelatedReports() {
  return (
    <section id="reports">
      <h2 className="font-bold text-3xl text-dark-purple-1">Other Related Reports</h2>
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {REPORTS.map((title) => (
          <div key={title} className="rounded-2xl bg-white border border-gray-4 p-6">
            <h3 className="font-bold text-dark-purple-1">{title}</h3>
            <p className="text-gray-6 text-sm mt-3">
              Comprehensive production, cost, market, and feasibility insights for procurement
              and investment decisions.
            </p>
            <div className="flex gap-3 mt-5">
              <button className="font-semibold text-sm bg-purple-1 text-white rounded-lg px-4 py-2 hover:opacity-90 transition-opacity">
                Request Free Sample
              </button>
              <button className="text-sm border border-gray-4 rounded-lg px-4 py-2 hover:bg-gray-1 transition-colors">
                View More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
