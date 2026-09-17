const REPORTS = [
  "Butadiene Production from Ethanol",
  "Butadiene Production from Aliphatic Hydrocarbons via Steam Cracking",
  "Butadiene Rubber Production via Ziegler-Natta Polymerisation",
  "Butadiene Rubber Manufacturing Plant Project Report 2026",
];

export default function RelatedReports() {
  return (
    <section id="reports">
      <h2 className="ptv2-sans text-2xl font-bold mb-1 text-foreground">Related Reports</h2>
      <p className="text-sm mb-5 text-gray-6">
        Production cost studies and manufacturing plant project reports.
      </p>

      <div className="space-y-2">
        {REPORTS.map((title, i) => (
          <a
            key={title}
            href="#reports"
            className="flex items-center justify-between gap-4 p-4 hover:border-purple-200 hover:bg-[#f7f8fc] transition-all group rounded-xl border border-gray-4 bg-white"
          >
            <div className="flex items-center gap-3">
              <span className="ptv2-mono text-sm font-semibold shrink-0 text-purple-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm group-hover:text-purple-700 transition-colors text-foreground">
                {title}
              </span>
            </div>
            <span className="shrink-0 group-hover:text-purple-600 transition-colors text-gray-2">
              →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
