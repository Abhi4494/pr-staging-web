type Card = {
  emoji: string;
  title: string;
  badge: string;
  badgeUp: boolean;
  subtitle: string;
  body: string;
};

const CARDS: Card[] = [
  {
    emoji: "🌏",
    title: "Asia",
    badge: "↑ Rising",
    badgeUp: true,
    subtitle: "Volatile quarter",
    body: "Stable October, weakening November, sharp December rebound due to port inventory tightening in China.",
  },
  {
    emoji: "🌍",
    title: "Europe",
    badge: "→ Stable",
    badgeUp: false,
    subtitle: "Stable pricing",
    body: "Balanced supply-demand with moderate tire sector demand. Maintenance shutdowns offset import pressure.",
  },
  {
    emoji: "🌎",
    title: "North America",
    badge: "↑ Rising",
    badgeUp: true,
    subtitle: "Gradual increase",
    body: "Strong automotive/EV and tire demand. Caution around trade policy uncertainty noted.",
  },
  {
    emoji: "📊",
    title: "Analyst View",
    badge: "↑ Rising",
    badgeUp: true,
    subtitle: "Upward momentum",
    body: "Upward momentum expected, driven by supply tightness and downstream demand recovery, though geopolitical risks remain.",
  },
];

export default function RegionalMarketAnalysis() {
  return (
    <section id="analysis">
      <h2 className="ptv2-sans text-2xl font-bold mb-1 text-foreground">
        Regional Market Analysis
      </h2>
      <p className="text-sm mb-5 text-gray-6">
        Quarterly breakdown of supply-demand dynamics across major markets.
      </p>

      <div className="inline-flex p-1 gap-1 mb-5 rounded-[10px] bg-gray-1 border border-gray-4">
        <button
          type="button"
          className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all text-white bg-gradient-to-br from-purple-1 to-purple-2 shadow-[0_2px_8px_rgba(120,71,220,0.35)]"
        >
          Q4 2024
        </button>
        <button
          type="button"
          className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all bg-transparent text-gray-6"
        >
          Q3 2024
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {CARDS.map((card) => (
          <div
            key={card.title}
            className="p-5 hover:shadow-lg transition-all hover:border-purple-200 group rounded-2xl border border-gray-4 bg-white"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{card.emoji}</span>
                <h3 className="ptv2-sans font-semibold text-sm text-foreground">
                  {card.title}
                </h3>
              </div>
              <span
                className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                  card.badgeUp ? "bg-trend-up/10 text-trend-up" : "bg-gray-6/10 text-gray-6"
                }`}
              >
                {card.badge}
              </span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wide mb-1.5 text-purple-1">
              {card.subtitle}
            </p>
            <p className="text-sm leading-relaxed text-gray-6">{card.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
