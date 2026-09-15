import type { LatestNewsItem } from "@/lib/price-trends/api.sever";

export default function DemoLatestDevelopments({
  items,
  productName,
}: {
  items: LatestNewsItem[];
  productName: string;
}) {
  if (!items || items.length === 0) return null;

  return (
    <section id="pt-latest-news" className="scroll-mt-28">
      <h2 className="text-2xl md:text-3xl font-medium text-purple-1 mb-4">
        Latest {productName} Market Developments
      </h2>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div
            key={item.id ?? i}
            className="rounded-lg border border-gray-4 bg-white p-4"
          >
            <div className="flex items-center gap-2 text-xs text-gray-2">
              {item.publish_date ? <span>{item.publish_date}</span> : null}
              {item.source ? <span>&middot; {item.source}</span> : null}
            </div>
            <p className="mt-1 font-medium text-black-1">{item.heading}</p>
            {item.description ? (
              <p className="mt-1 text-sm text-black-2 leading-relaxed">
                {item.description}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
