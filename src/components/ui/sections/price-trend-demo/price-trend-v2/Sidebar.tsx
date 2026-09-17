const CHECKLIST = [
  "Daily price updates",
  "Historical data exports",
  "Regional coverage",
  "Custom alerts",
];

export default function Sidebar() {
  return (
    <aside className="space-y-5">
      <div
        id="enquire"
        className="p-5 text-white rounded-2xl border border-purple-lg/20"
        style={{ background: "linear-gradient(160deg, #1e0143, #2c0065)" }}
      >
        <h3 className="ptv2-sans font-bold text-base mb-1">Get Latest Prices</h3>
        <p className="text-xs mb-4 text-purple-lg">
          Receive current prices, historical data, and expert analysis.
        </p>
        <form className="space-y-2.5">
          <input
            placeholder="Your name"
            type="text"
            className="w-full px-3 py-2.5 text-sm rounded-[10px] bg-white/7 border border-purple-lg/20 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 transition-colors"
          />
          <input
            placeholder="Work email"
            type="text"
            className="w-full px-3 py-2.5 text-sm rounded-[10px] bg-white/7 border border-purple-lg/20 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 transition-colors"
          />
          <input
            placeholder="Company"
            type="text"
            className="w-full px-3 py-2.5 text-sm rounded-[10px] bg-white/7 border border-purple-lg/20 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 transition-colors"
          />
          <button
            type="submit"
            className="w-full text-white py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity bg-gradient-to-br from-purple-1 to-purple-2 shadow-[0_4px_16px_rgba(120,71,220,0.4)]"
          >
            Enquire for Latest Prices
          </button>
        </form>
      </div>

      <div id="sample" className="p-5 rounded-2xl border border-[#c4b5fd] bg-active-report-caro">
        <div className="text-2xl mb-2">📊</div>
        <h3 className="ptv2-sans font-semibold text-sm mb-1.5 text-dark-purple-1">
          Free Sample Prices
        </h3>
        <p className="text-xs mb-3 leading-relaxed text-gray-6">
          Get a complimentary sample of our price data before subscribing.
        </p>
        <button
          type="button"
          className="w-full text-white py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity bg-gradient-to-br from-purple-1 to-purple-2"
        >
          Get Free Sample
        </button>
      </div>

      <div className="p-5 rounded-2xl border border-gray-4 bg-white">
        <h3 className="ptv2-sans font-semibold text-sm mb-1.5 text-foreground">
          Schedule a Demo
        </h3>
        <p className="text-xs mb-3 leading-relaxed text-gray-6">
          See our full price database, forecasting tools, and custom reports live.
        </p>
        <button
          type="button"
          className="w-full py-2 text-sm font-semibold hover:bg-purple-50 transition-colors border border-purple-1 text-purple-1 bg-white rounded-[10px]"
        >
          Book a Demo
        </button>
      </div>

      <div id="subscribe" className="p-5 rounded-2xl border border-gray-4 bg-white">
        <h3 className="ptv2-sans font-semibold text-sm mb-1.5 text-foreground">
          Subscribe to Price Database
        </h3>
        <p className="text-xs mb-3 leading-relaxed text-gray-6">
          Daily prices, historical charts, and forecasts for 500+ commodities.
        </p>
        <ul className="space-y-1.5 mb-4">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs text-gray-6">
              <span className="text-purple-1">✓</span>
              {item}
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="w-full py-2 text-sm font-semibold hover:bg-purple-100 transition-colors bg-gray-4 text-purple-2 rounded-[10px]"
        >
          View Subscription Plans
        </button>
      </div>

      <div className="p-5 rounded-2xl bg-gray-1 border border-gray-4">
        <h3 className="ptv2-sans text-xs font-semibold uppercase tracking-wide mb-3 text-gray-6">
          Quick Reference
        </h3>
        <div className="space-y-2">
          {[
            ["Formula", "C₄H₆"],
            ["MW", "54.09 g/mol"],
            ["CAS", "106-99-0"],
            ["HS Code", "29012400"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between text-xs">
              <span className="text-gray-6">{label}</span>
              <span className="ptv2-mono font-semibold text-foreground">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
