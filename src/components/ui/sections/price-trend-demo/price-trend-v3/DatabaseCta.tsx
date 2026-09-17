const STATS = [
  { value: "11,000+", label: "Products" },
  { value: "100+", label: "Regions" },
  { value: "800+", label: "Subscriptions" },
];

export default function DatabaseCta() {
  return (
    <section className="rounded-3xl bg-[#F0EBFF] mb-16 p-8">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <img
          src="https://www.procurementresource.com/_next/image?url=%2Fprice-trend-products%2Fdashboard2.webp&w=1200&q=75"
          alt="Procurement Resource Database dashboard"
          className="rounded-2xl w-full"
        />
        <div>
          <h2 className="font-bold text-3xl text-dark-purple-1">Procurement Resource Database</h2>
          <p className="text-gray-6 leading-7 mt-4">
            Turn price intelligence into action with the Procurement Resource Database. Log in
            or subscribe to unlock live price trends, historical charts, supplier databases,
            cost curves, and analyst-backed insights across chemicals, agriculture, energy,
            packaging, and more. Use these tools to benchmark your contracts, plan budgets with
            confidence, and stay ahead of market moves on every product you buy.
          </p>
          <div className="flex gap-3 mt-6">
            <button className="font-semibold bg-purple-1 text-white rounded-lg px-5 py-3 hover:opacity-90 transition-opacity">
              Login
            </button>
            <button className="font-semibold text-purple-1 border border-purple-1 rounded-lg px-5 py-3 hover:bg-white transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-8">
        {STATS.map((s) => (
          <div key={s.label} className="text-center rounded-xl bg-white p-5">
            <strong className="text-2xl text-purple-2">{s.value}</strong>
            <p className="text-sm text-gray-6">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
