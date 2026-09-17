type NewsItem = { date: string; tag: string; text: string };

const NEWS: NewsItem[] = [
  {
    date: "Sep 13, 2026",
    tag: "Supply",
    text: "BASF raised MDI and TDI prices across ASEAN and South Asia due to rising raw material, transport, and energy costs.",
  },
  {
    date: "Sep 12, 2026",
    tag: "Demand",
    text: "IEA reduced its 2026 global oil demand forecast amid escalating Middle East conflict and elevated energy prices.",
  },
];

export default function LatestNews() {
  return (
    <section className="py-6 bg-contact-us">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-4 gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-white text-xs font-semibold px-3 py-1.5 rounded-full bg-gradient-to-br from-purple-1 to-purple-3 shadow-[0_2px_12px_rgba(120,71,220,0.4)]">
              LATEST NEWS
            </span>
            <span className="text-xs text-gray-6">Market updates &amp; analyst notes</span>
          </div>
          <button
            type="button"
            className="text-xs font-medium px-3 py-1.5 rounded-full hover:bg-white/5 transition-colors flex items-center gap-1.5 text-purple-lg border border-purple-lg/25"
          >
            Read more ↓
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {NEWS.map((item) => (
            <div
              key={item.date}
              className="rounded-xl p-4 hover:border-purple-500/30 transition-all group bg-white/4 border border-purple-lg/12"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="ptv2-mono text-xs text-gray-6">{item.date}</span>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-purple-1/20 text-purple-lg">
                  {item.tag}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-white/75">{item.text}</p>
              <a
                href="#"
                className="text-xs font-medium mt-2 inline-block group-hover:text-purple-400 transition-colors text-purple-1"
              >
                Read full story →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
