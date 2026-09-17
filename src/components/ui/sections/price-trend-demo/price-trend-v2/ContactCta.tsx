import Link from "next/link";

const CONTACTS = [
  { region: "Europe", email: "procurement-europe@example.com" },
  { region: "USA / Canada", email: "procurement-americas@example.com" },
  { region: "Asia Pacific", email: "procurement-apac@example.com" },
];

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="py-12 relative overflow-hidden bg-gradient-to-br from-dark-purple-2 via-dark-purple-1 to-blue-4"
    >
      <div
        className="absolute rounded-full"
        style={{
          top: -60,
          right: -60,
          width: 300,
          height: 300,
          background: "rgba(120, 71, 220, 0.12)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-[1fr_auto] gap-8 items-center relative">
        <div>
          <h2 className="ptv2-sans text-2xl font-bold text-white mb-2">
            Need Custom Price Intelligence?
          </h2>
          <p className="text-sm leading-relaxed max-w-xl text-purple-lg/75">
            Our commodity analysts provide bespoke pricing reports, supply chain analysis,
            and market forecasts tailored to your industry.
          </p>
          <div className="flex flex-wrap gap-6 mt-5 text-sm">
            {CONTACTS.map((c) => (
              <div key={c.region}>
                <span className="text-white font-semibold block text-xs uppercase tracking-wide mb-0.5">
                  {c.region}
                </span>
                <span className="text-purple-lg/65">{c.email}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 shrink-0">
          <Link
            href="#enquire"
            className="inline-flex items-center justify-center gap-2 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity bg-gradient-to-br from-purple-1 to-purple-2 shadow-[0_4px_20px_rgba(120,71,220,0.4)]"
          >
            Enquire Now
          </Link>
          <Link
            href="#sample"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm hover:bg-white/5 transition-colors border border-purple-lg/30 text-purple-lg"
          >
            Get Free Sample
          </Link>
        </div>
      </div>
    </section>
  );
}
