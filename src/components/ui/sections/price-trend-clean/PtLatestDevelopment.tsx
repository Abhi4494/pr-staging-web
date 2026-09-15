"use client";
// ============================================================================
// PtLatestDevelopment — 2026-09-15
// ----------------------------------------------------------------------------
// Props-driven adaptation of price-trend-products/LatestDevelopmentInline.tsx
// (production, final shape landed 2026-08-12 commit cff7e51e) for this
// Context-free route. Same visible design and interaction: SSR's first 2 news
// items, "View More" fetches the full list client-side once and caches it,
// "View Less" collapses back with a scroll-position fix. The only real change
// from the production version is the data source — plain props instead of
// `usePriceTrendProduct()` context (this route deliberately has no Context,
// per the clean-room architecture).
// ============================================================================
import React, { useRef, useState } from "react";
import Btn from "@/components/ui/common/Btn";
import { fetchPostPriceTrendsLatestNews } from "@/lib/price-trends/api";

const INITIAL_COUNT = 2;
const FULL_LIMIT = 6;

type NewsItem = {
  id?: string | null;
  heading?: string | null;
  description?: string | null;
  publish_date?: string | null;
  source?: string | null;
};

// Date formatter — API publish_date arrives as "27 May 2026"; output
// "May 27, 2026". Defensive: returns the raw string unchanged on any
// unexpected shape, "" when absent.
const formatDevDate = (raw: string | null | undefined): string => {
  if (!raw || typeof raw !== "string") return "";
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 2) return raw;
  const day = parts[0];
  const mon3 = (parts[1] || "").slice(0, 3);
  const month = mon3
    ? mon3.charAt(0).toUpperCase() + mon3.slice(1).toLowerCase()
    : "";
  if (!day || !month) return raw;
  const year = parts[2] || "";
  return year ? `${month} ${day}, ${year}` : `${month} ${day}`;
};

const DEV_MONTHS: Record<string, string> = {
  jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06",
  jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12",
};
const toISODate = (raw: string | null | undefined): string => {
  if (!raw || typeof raw !== "string") return "";
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 3) return "";
  const dayRaw = parts[0];
  const month = DEV_MONTHS[(parts[1] || "").slice(0, 3).toLowerCase()];
  const year = parts[2];
  if (!/^\d{1,2}$/.test(dayRaw) || !month || !/^\d{4}$/.test(year)) return "";
  const day = dayRaw.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const NewsRow = ({ item }: { item: NewsItem }) => {
  const dateLabel = formatDevDate(item.publish_date);
  const isoDate = toISODate(item.publish_date);
  const heading = item.heading ?? "";
  const description = item.description ?? "";

  if (!dateLabel && !heading) return null;

  return (
    <article className="flex flex-col gap-1">
      <h3 className="font-heading text-lg font-semibold leading-[23.8px] tracking-[-0.2px] text-black-1">
        {dateLabel ? (
          <time dateTime={isoDate || undefined}>{dateLabel}: </time>
        ) : null}
        {heading}
      </h3>
      {description ? (
        <p className="font-body font-normal leading-relaxed text-black-2 text-justify">
          {description}
        </p>
      ) : null}
    </article>
  );
};

type Props = {
  items: NewsItem[];
  productId?: string | number;
  productName?: string;
};

export default function PtLatestDevelopment({ items, productId, productName }: Props) {
  const [fullItems, setFullItems] = useState<NewsItem[] | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const initialItems: NewsItem[] = Array.isArray(items) ? items : [];

  // Empty-state gate — no data → render nothing (no shell, no CLS).
  if (initialItems.length === 0) return null;

  const visibleItems =
    expanded && fullItems ? fullItems : initialItems.slice(0, INITIAL_COUNT);

  const canExpand = fullItems
    ? fullItems.length > INITIAL_COUNT
    : initialItems.length >= INITIAL_COUNT;

  const handleViewMore = async () => {
    if (fullItems) {
      setExpanded(true);
      return;
    }
    setLoading(true);
    try {
      const resp = (await fetchPostPriceTrendsLatestNews(
        productId as number | string,
        1,
        FULL_LIMIT,
      )) as { statusCode?: number; data?: unknown } | undefined;
      if (resp && resp.statusCode === 200 && Array.isArray(resp.data)) {
        setFullItems(resp.data as NewsItem[]);
        setExpanded(true);
      }
    } catch {
      // Swallow — the collapsed first two stay on screen, no crash.
    } finally {
      setLoading(false);
    }
  };

  const handleViewLess = () => {
    setExpanded(false);
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
    });
  };

  return (
    <section
      ref={sectionRef}
      className="mb-6 flex flex-col gap-4 scroll-mt-24"
      aria-label={
        productName ? `${productName} latest developments` : "Latest Development"
      }
    >
      <h2 className="font-heading text-[38px] desk-sm:text-[30px] tab-sm:text-[25px] font-medium text-purple-1">
        {productName ? `${productName} ` : ""}Latest Development
      </h2>

      <div className="flex flex-col gap-5">
        {visibleItems.map((item, idx) => (
          <NewsRow key={item.id ?? `ld-${idx}`} item={item} />
        ))}
      </div>

      {canExpand ? (
        <div>
          {loading ? (
            <span className="inline-flex items-center gap-2 font-body text-sm font-medium text-purple-2">
              <svg
                className="animate-spin"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              Loading…
            </span>
          ) : expanded ? (
            <Btn
              type="button"
              onClick={handleViewLess}
              pressScale={0.97}
              className="inline-flex items-center gap-1 font-body text-sm font-medium text-purple-2 hover:underline"
            >
              View Less
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M18 15l-6-6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Btn>
          ) : (
            <Btn
              type="button"
              onClick={handleViewMore}
              pressScale={0.97}
              className="inline-flex items-center gap-1 font-body text-sm font-medium text-purple-2 hover:underline"
            >
              View More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Btn>
          )}
        </div>
      ) : null}
    </section>
  );
}
