import { splitIntoNamedSections, type ContentSection } from "./splitSections";

const OTHER_DESC_MARKER = "{{PRICE_TREND_PRODUCT_DETAIL}}";

export function buildOverviewChunks(otherDescription: string): ContentSection[] {
  if (!otherDescription) return [];
  const [before, after] = otherDescription.split(OTHER_DESC_MARKER);
  return [
    ...splitIntoNamedSections(before || "", "pt-overview"),
    ...splitIntoNamedSections(after || "", "pt-overview"),
  ];
}

export default function DemoOverviewSections({
  chunks,
}: {
  chunks: ContentSection[];
}) {
  if (chunks.length === 0) return null;
  return (
    <div className="space-y-6">
      {chunks.map((chunk, i) => (
        <article
          key={chunk.id ?? i}
          id={chunk.id}
          className={`price-trend-product-overview ${chunk.id ? "scroll-mt-28" : ""}`}
        >
          <div
            className="data-container"
            dangerouslySetInnerHTML={{ __html: chunk.html }}
          />
        </article>
      ))}
    </div>
  );
}
