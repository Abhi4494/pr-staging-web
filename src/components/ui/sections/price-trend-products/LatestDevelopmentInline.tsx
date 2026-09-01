"use client";

// ─────────────────────────────────────────────────────────────────────────────
// LatestDevelopmentInline.tsx — 2026-07-24
// ─────────────────────────────────────────────────────────────────────────────
// NEW "Latest Development" block for /resource-center/[slug] (PT product).
//
// This REPLACES the old right-column card (LatestDevelopments.tsx →
// LatestDevelopmentsView, a bordered white card that opened a MODAL). Per the
// 2026-07-24 redesign:
//   • Moves from the sticky right column INTO the left analytical-description
//     column. Its position is now driven by the API SPLIT: the product-detail
//     payload divides the old single description into two params —
//     `pt_table_data` (regional-overview / price-table block) and
//     `AnalyticsDescription` (the rest). PriceCarousel renders them in order:
//        1. pt_table_data           (null-checked; skipped when empty)
//        2. <LatestDevelopmentInline/>   ← this component (EN only)
//        3. AnalyticsDescription
//     (Earlier design used a `{{…}}` shortcode inside the description HTML to
//     mark the injection point; that approach is RETIRED — position is now a
//     fixed slot between the two API params, no string-splitting.)
//   • New UI (Figma handoff): NO card box / NO background — bare, inline in the
//     description flow. Larger purple heading, black serif titles, full-body
//     (non-truncated) grey descriptions.
//   • NO popup/modal. "View More" expands the list INLINE below the first two
//     items; "View Less" collapses back.
//
// Data flow / CWV contract:
//   • The route SSR-fetches only the FIRST 2 items (limit 2 — kept small so the
//     server render stays cheap → low TTFB) and threads them through context as
//     `latestNews`. Those 2 render synchronously at first paint (SSR +
//     hydration agree) → zero CLS, no fetch-on-mount.
//   • "View More" fires ONE client fetch for the full list (high limit) via the
//     live PT endpoint, shows a loader for the round-trip, then renders every
//     item below the first two. The full list is CACHED in state so toggling
//     View More / View Less never refetches.
//   • This is NOT a lazy-mounted body section: expansion is USER-initiated (a
//     click), not scroll/IntersectionObserver-driven — so it does not regress
//     CLS the way an auto-mounting section would.
//
// Empty-state gate: when the SSR fetch returned [] (backend not live yet /
// error / genuinely no news) the component renders NOTHING — no heading, no
// shell, no reserved height (CLS-safe). So placing it unconditionally between
// the two description params is a harmless no-op on news-less products.
//
// English-only: PriceCarousel only mounts this component on the EN route
// (`isEnglishRoute` gate); on localized routes it is never rendered AND the
// localized page passes `latestNews=[]` — a double gate.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useRef, useState } from "react";
import Btn from "../../common/Btn";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import { fetchPostPriceTrendsLatestNews } from "@/lib/price-trends/api";

// How many items show before the user clicks "View More". Matches the SSR
// fetch limit in resource-center/[slug]/page.tsx (fetchServerLatestNewsFirstPage
// limit 2) so the collapsed view === the server-rendered set (no client refetch
// needed to show the default state).
const INITIAL_COUNT = 2;

// High page-size for the single "View More" call — pulls the full list in one
// request (backend max is 100; see api.ts endpoint contract). One call, all
// remaining (per 2026-07-24 decision).
const FULL_LIMIT = 6;

// Loose item shape — mirrors LatestDevelopmentItem in LatestDevelopmentsView.
// Kept local so this component stays self-contained (the old card + View remain
// untouched for the other RD pages).
type NewsItem = {
  id?: string | null;
  heading?: string | null;
  description?: string | null;
  publish_date?: string | null;
  source?: string | null;
};

// Date formatter — API publish_date arrives as "27 May 2026"; output
// "May 27, 2026". (2026-07-24: month is CAPITALIZED — first letter upper, rest
// lower — not fully uppercased, per stakeholder ask.) Defensive: returns the
// raw string unchanged on any unexpected shape, "" when absent. Pure, no Date
// alloc.
const formatDevDate = (raw: string | null | undefined): string => {
  if (!raw || typeof raw !== "string") return "";
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 2) return raw;
  const day = parts[0];
  // Capitalize the 3-letter month: "may"/"MAY" → "May".
  const mon3 = (parts[1] || "").slice(0, 3);
  const month = mon3
    ? mon3.charAt(0).toUpperCase() + mon3.slice(1).toLowerCase()
    : "";
  if (!day || !month) return raw;
  const year = parts[2] || "";
  return year ? `${month} ${day}, ${year}` : `${month} ${day}`;
};

// ISO form of the same date for the semantic <time datetime="…"> attribute —
// mirrors toISODate() in LatestDevelopmentsView. Returns "" (→ attribute
// omitted) on any shape it can't confidently normalise.
const DEV_MONTHS: Record<string, string> = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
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

// Single news row. Extracted so both the SSR-first-two and the expanded-full
// list map to the exact same markup. `article` + `time` keep the block
// crawlable/semantic (same rationale as LatestDevelopmentsView).
const NewsRow = ({ item }: { item: NewsItem }) => {
  const dateLabel = formatDevDate(item.publish_date);
  const isoDate = toISODate(item.publish_date);
  const heading = (item.heading as string | undefined) ?? "";
  const description = (item.description as string | undefined) ?? "";

  // Skip an item with neither date nor heading rather than emit an empty row.
  if (!dateLabel && !heading) return null;

  return (
    <article className="flex flex-col gap-1">
      {/* News title — Figma: Lora 18px / 600 / -0.2px / #141414 (--black-1).
          Date prefix + heading share this one bold style (unlike the old card,
          where the date was a small badge and the heading was purple). */}
      <h3 className="font-heading text-lg font-semibold leading-[23.8px] tracking-[-0.2px] text-black-1">
        {dateLabel ? (
          <time dateTime={isoDate || undefined}>{dateLabel}: </time>
        ) : null}
        {heading}
      </h3>

      {/* News description — Inter / 400 / #545454 (--black-2), full body, NOT
          truncated (mock shows multi-line wrap). Line-height uses `leading-relaxed`
          (1.625) to MATCH the surrounding `.price-trend-analytic-description p`
          rule (style.css: `leading-relaxed text-justify`) so this block's copy
          reads identically to the pt_table_data block above and the description
          below it. (Was `leading-8` = 32px from the original Figma spec.) */}
      {description ? (
        <p className="font-body font-normal leading-relaxed text-black-2 text-justify">
          {description}
        </p>
      ) : null}
    </article>
  );
};

const LatestDevelopmentInline = () => {
  // Server-fetched first two items + identity, straight off context (set in
  // PriceTrendDetailPageContainer). `latestNews` is the SSR limit-2 slice.
  const { latestNews, id, productName } = usePriceTrendProduct();

  // Full list fetched on first "View More" click; null until then (cache flag).
  const [fullItems, setFullItems] = useState<NewsItem[] | null>(null);
  // Expanded vs collapsed. Independent of `fullItems` so View Less can collapse
  // WITHOUT dropping the cached full list (re-expand is instant, no refetch).
  const [expanded, setExpanded] = useState(false);
  // Loader shown while the single full-list fetch is in flight.
  const [loading, setLoading] = useState(false);
  // Ref to the section wrapper — used to scroll the block back into view when
  // the list collapses (see handleViewLess).
  const sectionRef = useRef<HTMLElement>(null);

  const initialItems: NewsItem[] = Array.isArray(latestNews)
    ? (latestNews as unknown as NewsItem[])
    : [];

  // Empty-state gate — no data → render nothing (no shell, no CLS). Also makes
  // dropping this component onto a news-less product a harmless no-op.
  if (initialItems.length === 0) return null;

  // Collapsed view = the SSR first two. Expanded view = the cached full list
  // (which already includes those two, in order).
  const visibleItems =
    expanded && fullItems ? fullItems : initialItems.slice(0, INITIAL_COUNT);

  // Only offer "View More" when there's plausibly more to show. Before the full
  // fetch we can't know the true total, so we show the CTA whenever the SSR
  // returned a full page (>= INITIAL_COUNT). After the fetch, hide it if the
  // full list is no bigger than what's already visible collapsed.
  const canExpand = fullItems
    ? fullItems.length > INITIAL_COUNT
    : initialItems.length >= INITIAL_COUNT;

  const handleViewMore = async () => {
    // Already cached → just expand (no refetch).
    if (fullItems) {
      setExpanded(true);
      return;
    }
    setLoading(true);
    try {
      const resp = (await fetchPostPriceTrendsLatestNews(
        id as number | string,
        1,
        FULL_LIMIT,
      )) as { statusCode?: number; data?: unknown } | undefined;
      // Only accept a confirmed 200 with an array payload (same defensive
      // shape-check the rest of the codebase uses). Anything else → soft-fail:
      // stay collapsed, leave the CTA so the user can retry.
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

  // Collapse back to the first two. Collapsing shrinks the document a lot, so
  // the browser leaves scrollTop where it was — dumping the reader far below the
  // now-short list (content below appears to jump upward). Fix: after the
  // collapse re-render, scroll the section back into view (its top → viewport
  // top, honouring the `scroll-mt-*` offset for the sticky header) so the
  // "View More" button and the two items land right where the user is looking.
  // requestAnimationFrame waits for the collapsed layout to commit before
  // scrolling, so the target offset is measured against the final height.
  const handleViewLess = () => {
    setExpanded(false);
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
    });
  };

  return (
    // No card box / no background per the new design — the block is inline in
    // the analytical-description column flow. This sits OUTSIDE the
    // `.price-trend-analytic-description` CSS scope (PriceCarousel renders it as
    // a SIBLING between the two scoped description divs), so the scope's
    // p/h2/ul rules don't fight these Figma styles.
    <section
      ref={sectionRef}
      // scroll-mt-24: leaves clearance above the section top so the View-Less
      // scroll-into-view doesn't tuck the heading under the sticky site header.
      // 2026-08-12: `my-6` → `mb-6`. Now that the block sits FIRST in the left
      // column, its top margin pushed the heading below the top edge of the
      // right-column cards — dropping it horizontally aligns the heading with
      // the "Need latest price?" card. Bottom margin kept for spacing above
      // pt_table_data. CWV-neutral (static class, established at SSR).
      // OLD (preserved per repo rule): className="my-6 flex flex-col gap-4 scroll-mt-24"
      className="mb-6 flex flex-col gap-4 scroll-mt-24"
      aria-label={
        productName ? `${productName} latest developments` : "Latest Development"
      }
    >
      {/* Section heading — 2026-08-12 stakeholder ask: text becomes
          "[productName] Latest Development" and the styling now FULLY MATCHES
          the other h2s in the description column, i.e. the
          `.price-trend-analytic-description h2` rule in style.css:
            text-purple-1 text-[38px] font-medium desk-sm:text-[30px]
            tab-sm:text-[25px]
          (mb-4 from that rule is intentionally omitted — vertical rhythm here
          comes from the section's `gap-4`.) `font-heading` (Lora) is kept: the
          description h2s inherit Lora via the global heading font, this h2 needs
          it explicitly since it sits OUTSIDE that CSS scope. `productName` may
          be null on degraded payloads — the ternary drops the prefix (and its
          trailing space) so we never render "null Latest Development".
          OLD (2026-07-24 Figma spec — Lora 24px / 500 / 32lh / #5000B8
          (--purple-2); preserved per repo rule "never delete old code"):
            <h2 className="font-heading text-2xl font-medium leading-8 text-purple-2">
              Latest Development
            </h2> */}
      <h2 className="font-heading text-[38px] desk-sm:text-[30px] tab-sm:text-[25px] font-medium text-purple-1">
        {productName ? `${productName} ` : ""}Latest Development
      </h2>

      <div className="flex flex-col gap-5">
        {visibleItems.map((item, idx) => (
          <NewsRow key={(item.id as string | undefined) ?? `ld-${idx}`} item={item} />
        ))}
      </div>

      {/* View More / View Less — Figma: Inter 14px / 500 / #5000B8. No popup;
          toggles the inline expansion. A loader shows during the one-shot
          full-list fetch. */}
      {canExpand ? (
        <div>
          {loading ? (
            // Inline loader — small spinner + label, holds the CTA's row height
            // so there's no jump when it resolves.
            <span className="inline-flex items-center gap-2 font-body text-sm font-medium text-purple-2">
              <svg
                className="animate-spin"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeOpacity="0.25"
                />
                <path
                  d="M21 12a9 9 0 0 0-9-9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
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
                <path
                  d="M18 15l-6-6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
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
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Btn>
          )}
        </div>
      ) : null}
    </section>
  );
};

export default LatestDevelopmentInline;
