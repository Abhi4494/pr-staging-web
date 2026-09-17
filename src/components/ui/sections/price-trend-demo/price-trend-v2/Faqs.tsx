const FAQS = [
  {
    q: "What is the current price of 1,3-Butadiene?",
    a: "As of July 2026, prices range from $1,438/MT (China, FOB) to $1,641/MT (Canada, CIF), reflecting a month-on-month decline across all major regions from June 2026 levels.",
  },
  {
    q: "What factors influence 1,3-Butadiene price trends?",
    a: "Key drivers include naphtha feedstock costs, steam cracker operating rates, downstream demand from synthetic rubber and tire manufacturing, automotive sector activity, and geopolitical events affecting energy markets.",
  },
  {
    q: "Which regions consume the most 1,3-Butadiene?",
    a: "Asia Pacific — particularly China and India — leads global consumption, followed by North America and Europe. Demand is primarily driven by the synthetic rubber, plastics, and automotive industries.",
  },
  {
    q: "How is 1,3-Butadiene produced?",
    a: "The dominant production method is extractive distillation from the crude C4 stream generated during steam cracking of naphtha or other hydrocarbon feedstocks to produce ethylene.",
  },
];

export default function Faqs() {
  return (
    <section className="pt-10 border-t border-gray-4">
      <h2 className="ptv2-sans text-2xl font-bold mb-6 text-foreground">
        Frequently Asked Questions
      </h2>
      <div className="space-y-6">
        {FAQS.map((item, i) => (
          <div
            key={item.q}
            className={`pb-6 ${i !== FAQS.length - 1 ? "border-b border-gray-01" : ""}`}
          >
            <h3 className="ptv2-sans font-semibold mb-2 text-sm text-foreground">{item.q}</h3>
            <p className="text-sm leading-relaxed text-gray-6">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
