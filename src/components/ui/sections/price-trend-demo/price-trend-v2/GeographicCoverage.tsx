const REGIONS = [
  { name: "Asia Pacific", countries: "China, India, Japan, South Korea, Australia, UAE, and others" },
  { name: "Europe", countries: "Germany, France, UK, Italy, Spain, Russia, and others" },
  { name: "North America", countries: "USA, Canada" },
  { name: "Latin America", countries: "Brazil, Mexico, Argentina, and others" },
  { name: "Africa", countries: "South Africa, Nigeria, Egypt, Algeria, Morocco" },
];

export default function GeographicCoverage() {
  return (
    <section>
      <h2 className="ptv2-sans text-2xl font-bold mb-1 text-foreground">
        Geographic Coverage
      </h2>
      <p className="text-sm mb-6 text-gray-6">
        Price intelligence covering 1,3-Butadiene markets across five continents.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {REGIONS.map((region) => (
          <div
            key={region.name}
            className="p-4 hover:border-purple-200 hover:bg-[#f7f8fc] transition-all rounded-xl border border-gray-4"
          >
            <h3 className="ptv2-sans font-semibold text-sm mb-1 text-foreground">
              {region.name}
            </h3>
            <p className="text-xs leading-relaxed text-gray-6">{region.countries}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
