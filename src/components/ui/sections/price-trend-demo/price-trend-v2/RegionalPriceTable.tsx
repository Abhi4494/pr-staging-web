type Row = {
  flag: string;
  region: string;
  incoterm: string;
  jun: string;
  jul: string;
  change: string;
};

const ROWS: Row[] = [
  { flag: "🇨🇳", region: "China", incoterm: "FOB", jun: "$1,565.83", jul: "$1,438.4", change: "▼ 8.1%" },
  { flag: "🇮🇳", region: "India", incoterm: "CIF", jun: "$1,653.83", jul: "$1,545.21", change: "▼ 6.6%" },
  { flag: "🇺🇸", region: "USA", incoterm: "CIF", jun: "$1,720.83", jul: "$1,625.89", change: "▼ 5.5%" },
  { flag: "🇩🇪", region: "Germany", incoterm: "CIF", jun: "$1,686.83", jul: "$1,572.03", change: "▼ 6.8%" },
  { flag: "🇨🇦", region: "Canada", incoterm: "CIF", jun: "$1,720.83", jul: "$1,640.89", change: "▼ 4.6%" },
];

export default function RegionalPriceTable() {
  return (
    <section id="pricing">
      <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h2 className="ptv2-sans text-2xl font-bold mb-1 text-foreground">
            Q3 2026 Regional Price Data
          </h2>
          <p className="text-sm text-gray-6">
            Month-on-month comparison across key markets · All prices in USD/MT.
          </p>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-4 text-purple-1 border border-[#c4b5fd]">
          Source: Procurement Resource
        </span>
      </div>

      <div className="border border-gray-4 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-gray-1 border-b border-gray-4">
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-left text-gray-6">
                  Region
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-left text-gray-6">
                  Incoterm
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-right text-gray-6">
                  Jun 2026
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-right text-gray-6">
                  Jul 2026
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-right text-gray-6">
                  Change
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.region}
                  className={`hover:bg-[#f7f8fc] transition-colors ${
                    i !== ROWS.length - 1 ? "border-b border-gray-01" : ""
                  }`}
                >
                  <td className="px-4 py-4 font-medium text-foreground">
                    <span className="mr-1.5">{row.flag}</span>
                    {row.region}
                  </td>
                  <td className="px-4 py-4">
                    <span className="ptv2-mono text-xs font-medium px-2 py-0.5 rounded-md bg-gray-4 text-purple-1">
                      {row.incoterm}
                    </span>
                  </td>
                  <td className="ptv2-mono px-4 py-4 text-right text-sm text-gray-6">
                    {row.jun}
                  </td>
                  <td className="ptv2-mono px-4 py-4 text-right text-sm font-semibold text-foreground">
                    {row.jul}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-trend-down/8 text-trend-down">
                      {row.change}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-5 p-4 flex items-start gap-3 bg-gray-1 border border-gray-4 rounded-xl">
        <span className="text-lg shrink-0 text-purple-1">💡</span>
        <div>
          <p className="text-sm font-semibold mb-1 text-dark-purple-1">
            Need real-time price alerts?
          </p>
          <p className="text-sm text-gray-6">
            Subscribe to our price database for daily updates, historical charts, and
            custom alerts for 1,3-Butadiene and 500+ other commodities.
          </p>
          <a
            href="#subscribe"
            className="inline-block mt-2 text-sm font-semibold hover:underline text-purple-1"
          >
            Subscribe now →
          </a>
        </div>
      </div>
    </section>
  );
}
