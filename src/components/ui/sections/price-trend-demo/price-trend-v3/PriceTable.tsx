import Link from "next/link";

const ROWS = [
  { region: "China", basis: "FOB", price: "USD 1,438.40/MT", month: "July 2026" },
  { region: "India", basis: "CIF", price: "USD 1,545.21/MT", month: "July 2026" },
  { region: "USA", basis: "CIF", price: "USD 1,625.89/MT", month: "July 2026" },
  { region: "Germany", basis: "CIF", price: "USD 1,572.03/MT", month: "July 2026" },
  { region: "Canada", basis: "CIF", price: "USD 1,640.89/MT", month: "July 2026" },
  { region: "China", basis: "FOB", price: "USD 1,565.83/MT", month: "June 2026" },
  { region: "India", basis: "CIF", price: "USD 1,653.83/MT", month: "June 2026" },
  { region: "USA", basis: "CIF", price: "USD 1,720.83/MT", month: "June 2026" },
  { region: "Germany", basis: "CIF", price: "USD 1,686.83/MT", month: "June 2026" },
  { region: "Canada", basis: "CIF", price: "USD 1,720.83/MT", month: "June 2026" },
];

export default function PriceTable() {
  return (
    <section className="mb-16">
      <h2 className="font-bold text-3xl text-dark-purple-1">1,3-Butadiene Latest Prices Q3 2026</h2>
      <div className="rounded-2xl bg-white border border-gray-4 mt-6 overflow-hidden overflow-x-auto shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F0EBFF] text-dark-purple-1">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Region</th>
              <th className="p-4">Incoterm Basis</th>
              <th className="p-4">Price</th>
              <th className="p-4">Last Updated Month</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => (
              <tr key={`${row.region}-${row.month}`} className={i % 2 === 1 ? "bg-gray-1" : undefined}>
                <td className="p-4">1,3-Butadiene</td>
                <td className="p-4">{row.region}</td>
                <td className="p-4">{row.basis}</td>
                <td className="p-4 font-semibold">{row.price}</td>
                <td className="p-4 text-gray-6">{row.month}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Link
        href="#contact"
        className="block text-center font-bold text-purple-1 mt-6"
      >
        Stay updated with the latest 1,3-Butadiene prices, historical data, and tailored
        regional analysis
      </Link>
    </section>
  );
}
