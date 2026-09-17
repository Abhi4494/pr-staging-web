const SPECS = [
  { label: "HS Code", value: "29012400" },
  { label: "Chemical Formula", value: "C2H6" },
  { label: "CAS Number", value: "106-99-0" },
  { label: "Molecular Weight", value: "54.0916 g/mol" },
];

export default function ProductOverview() {
  return (
    <section id="overview" className="mb-16">
      <h2 className="font-bold text-3xl text-dark-purple-1">About 1,3-Butadiene</h2>
      <p className="text-gray-6 leading-8 mt-5">
        1,3-Butadiene is a volatile and colourless gas with a petrol-like odour. It is
        immiscible with water but is readily soluble in organic solvents like acetone,
        benzene, etc. It serves as feedstock for various polymerization reactions but is
        primarily used in manufacturing synthetic rubber ranging from shoe soles to tires in
        the automotive industry.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {SPECS.map((s) => (
          <div key={s.label} className="rounded-xl bg-gray-1 p-4">
            <p className="text-xs text-gray-6">{s.label}</p>
            <p className="font-semibold text-dark-purple-1 mt-1">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-gray-1 text-sm leading-7 mt-6 p-6">
        <p className="mb-3">
          <strong>Industrial Uses: </strong>
          Synthetic Rubber, Adhesives, Sealants, Asphalt, Polymers, Plastics including
          acrylics
        </p>
        <p className="mb-3">
          <strong>Synonyms: </strong>
          Biethylene, Divinyl, Vinyl ethylene
        </p>
        <p>
          <strong>Supplier Database: </strong>
          Sinopec, Braskem, Shell Chemical, CNPC, BASF, LyondellBasell, Ineos OandP
        </p>
      </div>
    </section>
  );
}
