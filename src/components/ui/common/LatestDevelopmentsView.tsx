"use client";

// ─────────────────────────────────────────────────────────────────────────────
// LatestDevelopmentsView.tsx — 2026-06-01
// ─────────────────────────────────────────────────────────────────────────────
// Shared, presentational "Latest Developments" card extracted from
// LatestDevelopments.tsx so the SAME UI can be reused on every RD page
// without duplicating markup:
//   • /resource-center/[slug]            (PT product)   — live endpoint
//   • /reports/[slug]                    (MCR report)   — dummy endpoint
//   • /cost-analysis/[slug]              (PCR report)   — dummy endpoint
//   • /production-cost-report-store/[slug] (PCR product) — dummy endpoint
//
// This component takes its data + identity + data-fetcher as PROPS (no
// context coupling), so:
//   • LatestDevelopments.tsx (resource-center) reads `usePriceTrendProduct()`
//     and renders this with the live `fetchPostPriceTrendsLatestNews`.
//   • LatestDevelopmentsRD.tsx (the 3 RD pages) renders this with SSR-fetched
//     first-page items + the matching owner-typed fetcher. (All four surfaces
//     now hit the same live `news/latest-news/list` endpoint.)
// Markup / classes are byte-identical to the original card, so the UI is the
// same everywhere (per user ask "ui will be same for everything").
//
// CWV contract (unchanged from the original — see git history of
// LatestDevelopments.tsx for the full rationale):
//   • Text-only, no images, no new fonts → no LCP/FCP impact.
//   • Rendered inline with its data already present at first paint (the
//     caller passes `items` synchronously — resource-center via SSR context,
//     RD pages via a static dummy slice) → NO fetch-on-mount, NO pop-in,
//     zero CLS. This is NOT a lazy-mounted body section.
//   • The heavy modal is `next/dynamic({ ssr: false })` + click-gated, so it
//     contributes 0 bytes to the initial bundle/HTML and spins up no
//     effects/observers until the user clicks. (See LatestDevelopmentsModal.)
//   • Empty-state gate (`.length > 0`) collapses the card to nothing when
//     there's no data — no skeleton, no reserved height.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import dynamic from "next/dynamic";

// Lazy / deferred modal — identical defer strategy to the original card:
// chunk is not fetched until React renders <LatestDevelopmentsModal/>, which
// only happens after the user clicks "Read More" / a news row (gated behind
// `isModalOpen`). `ssr: false` keeps it out of the initial HTML; `loading:
// () => null` reserves no space (no flash, no CLS) while the chunk loads.
const LatestDevelopmentsModal = dynamic(
  () => import("./LatestDevelopmentsModal"),
  { ssr: false, loading: () => null }
);

// API publish_date format: "27 May 2026". Display format: "MAY 27, 2026" —
// month uppercase three-letter, day numeric, comma, full year. Defensive
// parser: returns the raw string upper-cased on any unexpected shape so the
// card never crashes on malformed dates. Pure function, no Intl / no Date
// allocation per item. (Moved verbatim from LatestDevelopments.tsx.)
const formatDevDate = (raw: string | null | undefined): string => {
  if (!raw || typeof raw !== "string") return "";
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 2) return raw.toUpperCase();
  const day = parts[0];
  const month = (parts[1] || "").slice(0, 3).toUpperCase();
  if (!day || !month) return raw.toUpperCase();
  const year = parts[2] || "";
  return year ? `${month} ${day}, ${year}` : `${month} ${day}`;
};

// Item shape — structured-optional so BOTH the resource-center context array
// (`Array<Record<string, string | null>>`) and the dummy module's typed
// `DummyLatestNewsItem[]` assign to it without casts at the call sites.
export type LatestDevelopmentItem = {
  id?: string | null;
  heading?: string | null;
  description?: string | null;
  publish_date?: string | null;
  source?: string | null;
};

type Props = {
  // News items to render in the card (first page only — the modal loads the
  // rest). Already present at render time → no fetch-on-mount.
  items: LatestDevelopmentItem[];
  // Threaded into the modal so its fetcher can scope to this product/report.
  productId: number | string | null | undefined;
  productName: string | null | undefined;
  // Data fetcher for the modal's pagination / single-item load. Defaults to
  // the price-trend-product endpoint; RD pages pass their owner-typed fetcher.
  fetcher?: (
    productId: number | string,
    page: number,
    limit: number,
    newsId?: string | null
  ) => Promise<unknown>;
  // Localized labels (2026-06-02): optional — only the MCR localized tree
  // passes them (from static_words). Every other consumer (resource-center,
  // PCR report/product) omits them → the English literals render via the `||`
  // fallbacks. `latestDevelopmentsLabel` + `newsUpdatesLabel` also flow into
  // the modal so its header matches the card.
  latestDevelopmentsLabel?: string;
  readMoreLabel?: string;
  newsUpdatesLabel?: string;
  // (2026-07-15) Heading level for the MODAL title only (the card title
  // above is always <h3>). Omitted by callers → modal's own default ("h3").
  // A caller may pass "h2" to override. See LatestDevelopmentsModal.
  modalHeadingLevel?: "h2" | "h3";
  // (2026-07-15) SEO "Part A" — render each SSR item's full `description`
  // inline in a native, collapsed <details>. WHY: the descriptions used to
  // live ONLY inside the ssr:false click-gated modal, so crawlers never saw
  // them; the page only exposed headlines. A CLOSED <details> keeps the
  // description in the SERVER-RENDERED HTML (Google reads the markup
  // regardless of open state) while the browser skips painting/laying out
  // its content until expanded → zero LCP/CLS cost, zero JS. Bounded by the
  // SSR fetch limit (never grows unbounded). Opt-in: only resource-center
  // (LatestDevelopments.tsx) passes it; the 3 RD pages omit it → unchanged.
  showInlineDetails?: boolean;
};

const LatestDevelopmentsView = ({
  items,
  productId,
  productName,
  fetcher,
  latestDevelopmentsLabel,
  readMoreLabel,
  newsUpdatesLabel,
  modalHeadingLevel,
  // (2026-07-15) SEO Part A — opt-in inline SSR descriptions. See Props.
  showInlineDetails,
}: Props) => {
  // Modal open/close state. Stays `false` on mount so the dynamic import for
  // the modal is NOT requested until the user clicks "Read More" below.
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Single-item mode selector. Holds the `id` of the clicked news row; `null`
  // means "Read More" mode (full paginated list). Reset to `null` on every
  // "Read More" click so a prior single-item click can't bleed into the
  // paginated open.
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);

  // Empty-state gate. Missing data collapses the card to nothing — no
  // placeholder, no skeleton, no reserved height (CLS-safe).
  if (!items || items.length === 0) return null;

  return (
    // Fragment: the modal is a sibling of the card (fixed overlay, not nested
    // visually inside the card), so React can mount/unmount it without
    // touching the card's DOM.
    <>
      {/* Card box — Figma spec: rounded-2xl, 1px #EBEBF0 border, white bg,
          0 4px 16px rgba(13,15,31,0.04) shadow, py-4 px-6. */}
      <div className="bg-white border border-[#EBEBF0] rounded-2xl shadow-[0_4px_16px_0_rgba(13,15,31,0.04)] py-4 px-6">
        {/* Card heading — Lora 20px / 500 / #141414 (--black-1). <h3> to keep
            the document outline order. */}
        <h3 className="font-heading text-xl font-medium text-black-1">
          {/* OLD (preserved per memory rule): Latest Developments
              Localized via static_words on the MCR tree; else English. */}
          {latestDevelopmentsLabel || "Latest Developments"}
        </h3>

        <ul className="flex flex-col">
          {items.map((item, idx) => {
            const id = (item.id as string | undefined) ?? `latest-dev-${idx}`;
            const dateLabel = formatDevDate(item.publish_date);
            const heading = (item.heading as string | undefined) ?? "";
            // (2026-07-15) Full body text for the SSR "Part A" inline
            // <details>. Empty string when absent → the block is skipped.
            const description =
              (item.description as string | undefined) ?? "";

            // Render-time guard: skip an item with neither date nor heading
            // rather than emit an empty <li>.
            if (!dateLabel && !heading) return null;

            const isLast = idx === items.length - 1;
            // Real-vs-synthetic id check. The row-click → single-item-modal
            // flow only activates when the data gave us a real `item.id`; the
            // synthetic `latest-dev-${idx}` fallback is for React keys only.
            const realApiId =
              typeof item.id === "string" && item.id ? item.id : null;

            return (
              // Item box — py-3 internal padding; bottom border on all but
              // the last item (1px #E0E3EB).
              <li
                key={id}
                className={`py-3 ${isLast ? "" : "border-b border-[#E0E3EB]"}`}
              >
                {realApiId ? (
                  // Click-to-open-single-item wrapper. Full-row tap target,
                  // no visual change vs the plain <p> branch; underline only
                  // the purple heading on hover via the `group` marker.
                  <button
                    type="button"
                    onClick={() => {
                      // Order matters: set the filter id BEFORE opening so
                      // the modal's first render already sees the right
                      // `newsId` and fires the single-item fetch.
                      setSelectedNewsId(realApiId);
                      setIsModalOpen(true);
                    }}
                    className="block w-full text-left cursor-pointer group"
                    aria-haspopup="dialog"
                    aria-expanded={isModalOpen}
                  >
                    <p>
                      {dateLabel ? (
                        // Date label — Inter 10px / 600 / uppercase, darkened
                        // to text-black-1 for weight emphasis; font-body to
                        // match the sitewide Inter/sans-serif fallback.
                        <span className="font-body text-xs font-semibold uppercase text-black-1 mb-2 whitespace-nowrap">
                          {dateLabel}:
                        </span>
                      ) : null}{" "}
                      {/* News title — Lora 14px / 500 / --purple-3. Underline
                          shows only on button hover (group-hover). */}
                      <span className="lt-dev-headline font-heading text-base font-medium text-purple-3 group-hover:underline">
                        {" "}
                        {heading}
                      </span>
                    </p>
                  </button>
                ) : (
                  <p>
                    {dateLabel ? (
                      <span className="font-body text-xs font-semibold uppercase text-black-1 mb-2 whitespace-nowrap">
                        {dateLabel}:
                      </span>
                    ) : null}{" "}
                    <span className="font-heading text-base font-medium text-purple-3">
                      {" "}
                      {heading}
                    </span>
                  </p>
                )}

                {/* (2026-07-15) SEO "Part A" — inline SSR description in a
                    native, collapsed <details>. Rendered ONLY when the caller
                    opts in (resource-center) AND the item actually has body
                    text. CLOSED by default: the description is in the
                    server-rendered HTML (crawlable) but the browser skips
                    painting/laying it out until the user expands it → no
                    LCP/CLS cost, no JS. Sits as a SIBLING of the modal-open
                    <button> above (never nested inside it — a <summary> is
                    interactive content and is invalid inside a <button>), so
                    the existing row-click → single-item modal still works. */}
                {showInlineDetails && description ? (
                  <details className="mt-1.5">
                    <summary className="cursor-pointer select-none font-body text-xs font-semibold text-purple-1 hover:underline">
                      Read details
                    </summary>
                    <p className="mt-1.5 font-body text-sm font-normal text-black-2 leading-relaxed">
                      {description}
                    </p>
                  </details>
                ) : null}
              </li>
            );
          })}
        </ul>

        {/* "Read More" CTA — opens the dynamic modal (chunk only fetched on
            first click). text-link in purple-1 with an arrow glyph. */}
        <div className="pt-3 mt-1 flex justify-center">
          <button
            type="button"
            onClick={() => {
              // Clear any prior single-item selection so Read More always
              // lands in paginated-list mode.
              setSelectedNewsId(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-1 font-body text-sm font-semibold text-purple-1 hover:underline"
            aria-haspopup="dialog"
            aria-expanded={isModalOpen}
          >
            {/* OLD (preserved per memory rule): Read More */}
            {readMoreLabel || "Read More"}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Dynamic modal — only rendered after the user clicks. 0 bytes to
          initial bundle, 0 effects/observers until interaction, 0 CLS on
          open (fixed overlay, out of flow). */}
      {isModalOpen ? (
        <LatestDevelopmentsModal
          productId={productId ?? ""}
          productName={productName ?? ""}
          // When non-null/non-empty, the modal fetches only this single item
          // and skips its infinite-scroll sentinel + IO.
          newsId={selectedNewsId}
          // Pluggable fetcher — live endpoint for resource-center, dummy
          // endpoint for the RD pages. Omitted → modal's own default (live).
          fetcher={fetcher}
          // Localized header labels (2026-06-02) — keep the modal's title +
          // subtitle in sync with the card. Undefined → modal's English.
          latestDevelopmentsLabel={latestDevelopmentsLabel}
          newsUpdatesLabel={newsUpdatesLabel}
          // (2026-07-15) Modal-title tag override. Omitted by callers →
          // the modal's own default ("h3"). See LatestDevelopmentsModal.
          headingLevel={modalHeadingLevel}
          onClose={() => setIsModalOpen(false)}
        />
      ) : null}
    </>
  );
};

export default LatestDevelopmentsView;
