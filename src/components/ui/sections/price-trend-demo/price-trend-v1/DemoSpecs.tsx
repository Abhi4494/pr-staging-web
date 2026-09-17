import { isArrayValidAndNotEmpty } from "@/utils/helpers";

type KV = { key: string; value: string };

export default function DemoSpecs({
  productName,
  detail,
}: {
  productName: string;
  detail: Record<string, unknown> | null;
}) {
  if (!detail) return null;

  const {
    HSCode,
    ChemicalFormula,
    CASNumber,
    MolecularWeight,
    product_other_info_one: firstTable,
    country_region: regions,
    product_other_info_two: secondTable,
  } = detail;

  const fields = [
    { label: "HS Code", value: HSCode as string },
    { label: "Chemical Formula", value: ChemicalFormula as string },
    { label: "CAS Number", value: CASNumber as string },
    { label: "Molecular Weight", value: MolecularWeight as string },
  ].filter((f) => !!f.value);

  const showRegions = isArrayValidAndNotEmpty(regions as KV[]);
  const showFirstTable = isArrayValidAndNotEmpty(firstTable as KV[]);
  const showSecondTable = isArrayValidAndNotEmpty(secondTable as KV[]);

  if (
    fields.length === 0 &&
    !showRegions &&
    !showFirstTable &&
    !showSecondTable
  ) {
    return null;
  }

  return (
    <section id="pt-specs" className="scroll-mt-28">
      <h2 className="text-2xl md:text-3xl font-medium text-purple-1 mb-6">
        {productName} Specifications &amp; Segmentation
      </h2>

      {fields.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {fields.map((f) => (
            <div
              key={f.label}
              className="rounded-lg border border-gray-4 overflow-hidden"
            >
              <div className="bg-purple-1 px-3 py-2 text-center text-sm font-medium text-white">
                {f.label}
              </div>
              <div
                className="bg-white px-3 py-3 text-center text-black-1"
                dangerouslySetInnerHTML={{ __html: f.value }}
              />
            </div>
          ))}
        </div>
      ) : null}

      {showFirstTable ? (
        <div className="space-y-2 mb-6">
          {(firstTable as KV[]).map((row, i) => (
            <div
              key={i}
              className="flex flex-wrap gap-x-6 gap-y-1 rounded-md border border-gray-4 bg-white px-5 py-3"
            >
              <span className="w-full md:w-1/4 font-medium text-black-1">
                {row.key}
              </span>
              <span className="flex-1 text-black-2">{row.value}</span>
            </div>
          ))}
        </div>
      ) : null}

      {showRegions ? (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-purple-2 mb-3">
            Regional Coverage
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {(regions as KV[]).map((r, i) => (
              <div key={i} className="rounded-lg bg-gray-1 overflow-hidden">
                <div className="bg-purple-2 px-2 py-1.5 text-center text-sm font-medium text-white">
                  {r.key}
                </div>
                <div className="px-2 py-2 text-center text-sm text-black-2">
                  {r.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {showSecondTable ? (
        <div className="space-y-2">
          {(secondTable as KV[]).map((row, i) => (
            <p
              key={i}
              className="flex flex-col sm:flex-row justify-between border-b border-gray-4 pb-2"
            >
              <span className="font-medium text-black-1">{row.key}</span>
              <span className="text-black-2">{row.value}</span>
            </p>
          ))}
        </div>
      ) : null}
    </section>
  );
}
