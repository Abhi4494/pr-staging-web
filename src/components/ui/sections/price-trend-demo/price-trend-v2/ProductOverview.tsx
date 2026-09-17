const SPECS: { label: string; value: string }[] = [
  { label: "Chemical Formula", value: "C₄H₆" },
  { label: "HS Code", value: "29012400" },
  { label: "CAS Number", value: "106-99-0" },
  { label: "Molecular Weight", value: "54.0916 g/mol" },
  { label: "Synonyms", value: "Biethylene, Divinyl, Vinyl ethylene" },
  {
    label: "Key Applications",
    value: "Synthetic rubber, adhesives, sealants, asphalt, polymers, plastics",
  },
];

const SUPPLIERS = [
  "Sinopec",
  "Braskem",
  "Shell Chemical",
  "CNPC",
  "BASF",
  "LyondellBasell",
  "INEOS O&P",
];

export default function ProductOverview() {
  return (
    <section id="product-info">
      <h2 className="ptv2-sans text-2xl font-bold mb-1 text-foreground">
        1,3-Butadiene: Product Overview
      </h2>
      <p className="text-sm mb-6 text-gray-6">Key chemical and commercial specifications.</p>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          {SPECS.map((spec, i) => (
            <div
              key={spec.label}
              className={`flex items-start gap-3 py-3 ${
                i !== SPECS.length - 1 ? "border-b border-gray-01" : ""
              }`}
            >
              <span className="text-xs font-medium w-36 shrink-0 pt-0.5 text-gray-6">
                {spec.label}
              </span>
              <span className="ptv2-mono text-sm text-foreground">{spec.value}</span>
            </div>
          ))}
        </div>

        <div>
          <h3 className="ptv2-sans text-xs font-semibold uppercase tracking-wide mb-3 text-gray-6">
            Production Process
          </h3>
          <p className="text-sm leading-relaxed mb-5 text-gray-6">
            Primarily extracted as a byproduct of steam cracking ethylene, via extractive
            distillation of crude C4 streams. Higher-grade feedstocks like naphtha yield
            greater butadiene concentrations.
          </p>
          <h3 className="ptv2-sans text-xs font-semibold uppercase tracking-wide mb-3 text-gray-6">
            Key Global Suppliers
          </h3>
          <div className="flex flex-wrap gap-2">
            {SUPPLIERS.map((name) => (
              <span
                key={name}
                className="text-xs px-2.5 py-1 rounded-full font-medium hover:bg-purple-100 transition-colors cursor-default bg-gray-4 text-purple-2 border border-[#c4b5fd]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
