import Btn from "@/components/ui/common/Btn";
import { ArrowUpRight } from "lucide-react";

type ReportRow = Record<string, string>;

export default function DemoRelatedInsights({
  pcr,
  mcr,
  articles,
}: {
  pcr: ReportRow[];
  mcr: ReportRow[];
  articles: ReportRow[];
}) {
  const items = [
    ...pcr.map((r) => ({
      title: r.ShortName || r.Name,
      href: `/cost-analysis/${r.Url}`,
    })),
    ...mcr.map((r) => ({
      title: r.ShortTitle || r.Title,
      href: `/reports/${r.Url}`,
    })),
    ...articles.map((a) => ({
      title: a.Title,
      href: `/news-and-articles/${a.Url}`,
    })),
  ].filter((item) => item.title && item.href);

  if (items.length === 0) return null;

  return (
    <section id="pt-related" className="scroll-mt-28">
      <h2 className="text-2xl md:text-3xl font-medium text-purple-1 mb-6">
        More Insights You May Need
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, i) => (
          <Btn
            key={i}
            href={item.href}
            pressScale={0.98}
            className="flex items-center justify-between gap-2 rounded-lg border border-gray-4 bg-white px-4 py-3.5 hover:border-purple-1 transition-colors text-left"
          >
            <span className="text-sm font-medium text-black-1 line-clamp-2">
              {item.title}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-purple-1" />
          </Btn>
        ))}
      </div>
    </section>
  );
}
