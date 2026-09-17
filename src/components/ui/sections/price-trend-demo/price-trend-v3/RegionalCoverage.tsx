const REGIONS = [
  { name: "Asia Pacific", countries: "China, India, Japan, South Korea, Indonesia, Thailand, Vietnam, Australia" },
  { name: "Europe", countries: "Germany, France, UK, Italy, Spain, Netherlands, Belgium, Poland" },
  { name: "North America", countries: "USA, Canada, Mexico" },
  { name: "Latin America", countries: "Brazil, Argentina, Chile, Colombia, Peru" },
  { name: "Africa", countries: "South Africa, Egypt, Nigeria, Morocco, Algeria" },
];

const METADATA = [
  { label: "Currency", value: "US$ (Data can also be provided in local currency)" },
  { label: "Supplier Database Availability", value: "Yes" },
  { label: "Customization Scope", value: "The report can be customized as per the requirements of the customer" },
  { label: "Post-Sale Analyst Support", value: "360-degree analyst support after report delivery" },
];

export default function RegionalCoverage() {
  return (
    <section className="mb-16">
      <h2 className="font-bold text-3xl text-dark-purple-1">Regional Coverage</h2>
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {REGIONS.map((r) => (
          <div key={r.name} className="rounded-xl bg-gray-1 p-5">
            <p className="font-semibold text-dark-purple-1">{r.name}</p>
            <p className="text-gray-6 text-sm mt-2">{r.countries}</p>
          </div>
        ))}
      </div>
      <div className="text-sm leading-7 mt-6">
        {METADATA.map((m) => (
          <p key={m.label} className="mb-3">
            <strong>{m.label}: </strong>
            {m.value}
          </p>
        ))}
        <p>
          Our supplier search experts assist procurement teams in compiling and validating
          supplier lists.
        </p>
      </div>
    </section>
  );
}
