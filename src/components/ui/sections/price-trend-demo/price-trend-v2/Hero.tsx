import Link from "next/link";

type Snapshot = { flag: string; name: string; price: string; change: string };

const SNAPSHOT: Snapshot[] = [
  { flag: "🇨🇳", name: "China", price: "$1,438.4", change: "▼ 8.1%" },
  { flag: "🇮🇳", name: "India", price: "$1,545.21", change: "▼ 6.6%" },
  { flag: "🇺🇸", name: "USA", price: "$1,625.89", change: "▼ 5.5%" },
];

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-dark-purple-2 via-dark-purple-1 to-blue-4"
    >
      <div
        className="absolute rounded-full"
        style={{
          top: -80,
          right: -80,
          width: 400,
          height: 400,
          background: "rgba(120, 71, 220, 0.15)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          bottom: -60,
          left: "10%",
          width: 300,
          height: 300,
          background: "rgba(94, 73, 236, 0.12)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 relative">
        <nav className="text-xs mb-5 flex items-center gap-1.5 flex-wrap text-purple-lg">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span className="text-purple-2">›</span>
          <Link href="/resource-center" className="hover:text-white transition-colors">
            Resource Center
          </Link>
          <span className="text-purple-2">›</span>
          <span className="text-white">1,3-Butadiene Price Trends</span>
        </nav>

        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
          <div>
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-purple-lg/15 text-purple-lg border border-purple-lg/25">
                Commodity Intelligence
              </span>
              <span className="ptv2-mono text-xs font-medium px-2.5 py-1 rounded-full bg-white/7 text-purple-lg border border-white/10">
                CAS: 106-99-0
              </span>
              <span className="ptv2-mono text-xs font-medium px-2.5 py-1 rounded-full bg-white/7 text-purple-lg border border-white/10">
                HS: 29012400
              </span>
            </div>

            <h1 className="ptv2-sans text-3xl md:text-[2.6rem] font-bold text-white leading-tight mb-4">
              1,3-Butadiene Price Trends,
              <br />
              <span className="text-purple-lg">Monitor &amp; Forecast</span>
            </h1>

            <p className="text-base leading-relaxed max-w-2xl mb-6 text-purple-lg/80">
              Track real-time 1,3-Butadiene (C₄H₆) prices across Asia, Europe, and North
              America. Actionable insights on supply-demand dynamics, feedstock costs, and
              regional market movements for procurement professionals.
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <Link
                href="#enquire"
                className="inline-flex items-center gap-2 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity bg-gradient-to-br from-purple-1 to-purple-2 shadow-[0_4px_20px_rgba(120,71,220,0.4)]"
              >
                Enquire for Latest Prices
              </Link>
              <Link
                href="#sample"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-white/5 transition-colors border border-purple-lg/35 text-purple-lg"
              >
                Get Free Sample →
              </Link>
            </div>
          </div>

          <div className="rounded-2xl p-5 w-full sm:w-auto sm:min-w-[230px] bg-white/6 border border-purple-lg/20 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-purple-lg">
              Jul 2026 Snapshot
            </p>
            <div className="space-y-3">
              {SNAPSHOT.map((row) => (
                <div key={row.name} className="flex items-center justify-between gap-6">
                  <span className="text-sm text-white/80">
                    {row.flag} {row.name}
                  </span>
                  <div className="text-right">
                    <p className="ptv2-mono text-sm font-semibold text-white">{row.price}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-trend-down/8 text-trend-down">
                      {row.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-purple-lg/15">
              <Link
                href="#pricing"
                className="text-xs font-medium hover:text-white transition-colors text-purple-lg"
              >
                View all 5 regions →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
