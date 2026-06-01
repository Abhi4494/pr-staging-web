"use client";

// ─────────────────────────────────────────────────────────────────────────────
// LatestDevelopments.tsx — 2026-05-28
// ─────────────────────────────────────────────────────────────────────────────
// Sticky-right-column card on /resource-center/[slug] (PT product detail).
// Sits BELOW the dark "Enquire for the latest <product> price" CTA card and
// ABOVE the "Our Clients" carousel (see PriceCarousel.tsx →
// CustomCarouselProduct for the placement). Lists the most recent
// product-specific news items returned by the
// `product/price-trend/latest-news/list` endpoint.
//
// CWV / performance contract (per user ask 2026-05-28 — "make sure this
// doesn't affect performance"):
//   • Data is fetched server-side in /resource-center/[slug]/page.tsx
//     IN PARALLEL with the existing testimonials / client-logos / counters
//     calls, so the latest-news endpoint adds ~zero added wall-clock
//     latency to TTFB (see page.tsx — `sidePromises` + `newsPromise` join).
//   • Renders text-only — no images, no fonts beyond the two already
//     preloaded site-wide (Inter / Lora). No new bundle dep added.
//   • SSR-rendered inline with the rest of the right column → first paint
//     includes the card at its final size. NO post-hydration reflow, NO
//     IntersectionObserver-mounted shift (avoiding the documented
//     lazy-body-section CLS regressor — see project memory
//     [[feedback_no_lazy_body_sections]]).
//   • Empty-state gate (`.length > 0`) hides the card entirely when the
//     endpoint returns no items, so legacy products / new products with
//     no news don't render an empty shell. The right-column layout
//     adapts at SSR time, again no CLS.
//   • No client effects (no useState, no useEffect). The "use client"
//     directive is required only because the parent subtree
//     (CustomCarouselProduct in PriceCarousel.tsx) is a client component
//     itself — this file uses no client-only APIs.
//
// Future hook (per user note 2026-05-28): a "View all" CTA + modal showing
// the full paginated list is planned. The placement comment below marks
// where the button will go. The API already supports pagination
// (`page` + `limit` body params) so the modal can lazy-fetch additional
// pages without re-fetching the first page.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";

// ─────────────────────────────────────────────────────────────────────────────
// Lazy / deferred modal (2026-05-28)
// ─────────────────────────────────────────────────────────────────────────────
// The "Read More" CTA below opens a heavy news-list modal with infinite
// scroll, IntersectionObserver, and its own client-side fetcher. To
// keep the initial bundle / initial HTML lean (per user ask — "this
// modal will be heavy so defer it ... it shouldn't be included in the
// initial html so it doesn't impact the performance or other crux"),
// the modal is loaded via `next/dynamic` with `ssr: false` AND further
// gated behind an `isModalOpen` state below. The dynamic chunk is not
// fetched until React tries to render `<LatestDevelopmentsModal />`,
// which only happens after the user clicks "Read More". Net effect:
//   • Zero contribution to initial JS bundle.
//   • Zero contribution to initial HTML (ssr: false).
//   • Zero observers / effects until user interaction.
// `loading: () => null` keeps the placeholder invisible (no flash, no
// reserved space, no CLS) while the chunk is in flight on click.
const LatestDevelopmentsModal = dynamic(
  () => import("./LatestDevelopmentsModal"),
  { ssr: false, loading: () => null }
);

// API publish_date format: "27 May 2026". Display format (2026-06-01):
// "MAY 27, 2026" — month uppercase three-letter, day numeric, comma, full year.
// 2026-06-01 — the year is now included per user ask ("show full date, year
// included"), with a comma before the year; previously the year was dropped
// and only "MAY 27" was shown.
// Defensive parser: returns the raw string upper-cased on any unexpected
// shape so the card never crashes on malformed dates. Pure function, no
// Intl / no Date allocation per item (text split is cheap).
const formatDevDate = (raw: string | null | undefined): string => {
  if (!raw || typeof raw !== "string") return "";
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 2) return raw.toUpperCase();
  const day = parts[0];
  const month = (parts[1] || "").slice(0, 3).toUpperCase();
  if (!day || !month) return raw.toUpperCase();
  // Append the year when the API supplies it (parts[2], e.g. "2026"); fall
  // back to month + day if the date shape is shorter than expected.
  // OLD: return `${month} ${day}`;
  const year = parts[2] || "";
  return year ? `${month} ${day}, ${year}` : `${month} ${day}`;
};

// Item shape mirrors the API envelope's `data[]` entry:
//   { id, heading, description, publish_date, source }
// Kept as a narrow record-typed alias here (rather than a global
// interface) to avoid pulling another file just for 5 string fields.
type LatestDevelopmentItem = Record<string, string | null>;

const LatestDevelopments = () => {
  // `id` (=ProductID) + `productName` are pulled alongside latestNews
  // so they can be threaded into the modal when it opens. Both already
  // live on the context (set in PriceTrendDetailPageContainer) — no
  // new prop wiring needed.
  const { latestNews, id, productName } = usePriceTrendProduct();
  // Modal open/close state. Stays `false` on mount (initial render of
  // the page), so the dynamic import for the modal is NOT requested
  // until the user clicks "Read More" below. Closing flips it back
  // and the modal unmounts (effects + IO + body-scroll lock all
  // cleaned up by the modal's own useEffect returns).
  const [isModalOpen, setIsModalOpen] = useState(false);
  // (2026-05-29) Single-item mode selector. Holds the `id` of the news
  // row the user clicked on the card; `null` means "Read More" mode
  // (full paginated list). Reset to `null` on every "Read More" click
  // so a prior single-item click can't bleed into the paginated open.
  // Passed straight into the modal as the `newsId` prop — the modal
  // forwards it to the API fetcher and suppresses infinite-scroll when
  // it's non-empty.
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);

  // Empty-state gate. Important for CLS (see file header): missing data
  // collapses the card to nothing — no placeholder, no skeleton, no
  // "No news available" copy that would reserve unused height.
  if (!latestNews || latestNews.length === 0) return null;

  const items = latestNews as LatestDevelopmentItem[];

  return (
    // Fragment: the modal is a sibling of the card (it renders as a
    // fixed overlay, not nested visually inside the card). Keeping
    // them as siblings means React can mount/unmount the modal
    // without touching the card's DOM, and dynamic-import chunking
    // works correctly because the modal call site is at the same
    // tree depth regardless of whether it's open.
    <>
    {/* Card box — Figma spec (2026-05-28, container update):
          • border-radius 16px       → `rounded-2xl`
          • border 1px solid #EBEBF0 → arbitrary value (not a project
                                       token yet — close to but distinct
                                       from `--gray-4: #eaeefe`)
          • background #FFF          → `bg-white`
          • box-shadow 0 4px 16px 0 rgba(13,15,31,0.04) → arbitrary
                                       value (Tailwind preset shadows
                                       don't match this y-offset / blur)
          • py-4 (16) / px-6 (24)    → from SS3 spacing markers */}
    <div className="bg-white border border-[#EBEBF0] rounded-2xl shadow-[0_4px_16px_0_rgba(13,15,31,0.04)] py-4 px-6">
      {/* Card heading (Figma spec):
            Lora 20px / 500 / color #141414 = --black-1
            margin-bottom 16px (gap to first item per SS3 marker).
          Rendered as <h3> to keep document outline order (page H1 in
          Banner, H2s in analytics description, H3 here). No
          line-height / letter-spacing override per user note
          ("ignore line height and letter spacing for now"). */}
      <h3 className="font-heading text-xl font-medium text-black-1">
        Latest Developments
      </h3>

      <ul className="flex flex-col">
        {items.map((item, idx) => {
          const id =
            (item.id as string | undefined) ??
            `latest-dev-${idx}`;
          const dateLabel = formatDevDate(item.publish_date);
          const heading = (item.heading as string | undefined) ?? "";

          // Render-time guard: if the item has neither a date NOR a
          // heading, skip it rather than emit an empty <li>. Won't
          // happen under the documented API contract, but cheap to
          // defend against (and keeps the card tidy if the backend
          // ever ships a partial record).
          if (!dateLabel && !heading) return null;

          const isLast = idx === items.length - 1;
          // (2026-05-29) Real-vs-synthetic id check. We only enable
          // the row-click → single-item-modal flow when the API gave
          // us a real `item.id` — the synthetic `latest-dev-${idx}`
          // fallback above is for React keys only and would be
          // useless as an API filter. Defensive: if `item.id` is null
          // / undefined / empty string, the row stays non-clickable
          // (renders as a plain `<p>` like before).
          const realApiId =
            typeof item.id === "string" && item.id ? item.id : null;

          return (
            // Item box (Figma SS1 / SS2 spacing):
            //   • py-3 = 12px top + 12px bottom internal padding
            //   • bottom border on all but the last item: 1px /
            //     #E0E3EB. This token is NOT yet in globals.css, so the
            //     arbitrary value is used inline. If/when more
            //     surfaces need it, promote to `--gray-7` + `border-gray-7`.
            <li
              key={id}
              className={`py-3 ${
                isLast ? "" : "border-b border-[#E0E3EB]"
              }`}
            >
              {/* (2026-05-29) Click-to-open-single-item-modal wrapper.
                    Each row's date + heading is wrapped in a <button>
                    when we have a real API id. The button:
                      • `type="button"` — never accidentally submits
                        an ancestor form.
                      • `w-full text-left` — full-row tap target so the
                        clickable area matches the visual row (mobile-
                        friendly, no fiddly target near the heading).
                      • No background / no border / no padding override
                        — keeps the visual layout byte-identical to the
                        previous plain `<p>` rendering. Tailwind's
                        default button reset (or lack thereof) doesn't
                        bite us here because we're not changing color
                        / weight / line-height vs the original spans.
                      • `cursor-pointer` makes the affordance discover-
                        able. `hover:[&_.lt-dev-headline]:underline`
                        applies an underline ONLY on the purple heading
                        on hover — no color shift on the date, no
                        background bloom on the row. Targeted hover via
                        a child class to avoid disturbing the date pill.
                      • `aria-haspopup="dialog"` + `aria-expanded` for
                        screen-reader semantics — matches the Read More
                        button below.
                    When `realApiId` is null we render the original
                    plain `<p>` (no button, no click), guarding against
                    a row that can't actually be filtered server-side.
                  OLD (preserved per memory rule "never delete old code"):
                  <p>
                    {dateLabel ? (
                      <span className="font-sans text-xs font-semibold uppercase text-black-2 mb-2 whitespace-nowrap">
                        {dateLabel}:
                      </span>
                    ) : null}{" "}
                    <span className="font-heading text-base font-medium text-purple-3">
                      {" "}{heading}
                    </span>
                  </p>
              */}
              {realApiId ? (
                <button
                  type="button"
                  onClick={() => {
                    // Order matters: set the filter id BEFORE opening
                    // the modal, so the modal's first render already
                    // sees the right `newsId` prop and fires the
                    // single-item fetch (rather than firing paginated
                    // first and then a second time after the id
                    // arrives one render later).
                    setSelectedNewsId(realApiId);
                    setIsModalOpen(true);
                  }}
                  className="block w-full text-left cursor-pointer group"
                  aria-haspopup="dialog"
                  aria-expanded={isModalOpen}
                >
                  <p>
                    {dateLabel ? (
                      // Date label (Figma spec):
                      //   Inter 10px / 600 / uppercase / margin-bottom 8px
                      //   (date → title gap per SS1 / SS2).
                      // 2026-06-01 — color overridden from text-black-2
                      // (#545454, the Figma spec) to text-black-1 (#141414):
                      // the date is already font-semibold but the lighter
                      // grey made the bold weight non-obvious, so the user
                      // asked to darken it for emphasis.
                      // 2026-06-01 — font-sans → font-body: the Tailwind
                      // `font-sans` utility resolves to `var(--font-inter)`
                      // (next/font), whose generic fallback is "Inter
                      // Fallback", not `sans-serif`. `.font-body` mirrors the
                      // sitewide `body { font-family: "Inter", sans-serif }`
                      // so the date's fallback matches the rest of the site.
                      <span className="font-body text-xs font-semibold uppercase text-black-1 mb-2 whitespace-nowrap">
                        {dateLabel}:
                      </span>
                    ) : null}{" "}
                    {/* News title (Figma spec): flex flex-col md:flex-row items-baseline gap-2
                          Lora 14px / 500 / color #7847DC = --purple-1
                        `lt-dev-headline` is a marker class for the
                        parent button's hover style — see comment on
                        the button above. Underline shows only on
                        button hover so the headline still reads as
                        non-decorated text by default. */}
                    <span className="lt-dev-headline font-heading text-base font-medium text-purple-3 group-hover:underline">
                      {" "}{heading}
                    </span>
                  </p>
                </button>
              ) : (
                <p>
                  {dateLabel ? (
                    // 2026-06-01 — text-black-2 → text-black-1 (see the
                    // clickable-row branch above for rationale: darken the
                    // already-bold date so the weight reads clearly).
                    // 2026-06-01 — font-sans → font-body (see clickable-row
                    // branch above: match the sitewide Inter/sans-serif
                    // fallback instead of next/font's "Inter Fallback").
                    <span className="font-body text-xs font-semibold uppercase text-black-1 mb-2 whitespace-nowrap">
                      {dateLabel}:
                    </span>
                  ) : null}{" "}
                  <span className="font-heading text-base font-medium text-purple-3">
                    {" "}{heading}
                  </span>
                </p>
              )}
            </li>
          );
        })}
      </ul>

      {/* "Read More" CTA (2026-05-28). Opens the heavy news-list
          modal which is dynamic-imported above (chunk only fetched
          when this click handler fires for the first time).
          • type="button" — never accidentally submits an ancestor form.
          • Centered with `mt-4` to clear the last item's `pb-3`
            without piling extra space (so visual gap = 12 + 16 = 28px,
            matching the breathing room around the heading).
          • Visual style: text-link in purple-1 with an arrow glyph,
            matching the rest of the page's text-link treatment (see
            Banner.tsx CTA pattern). No background, no border — keeps
            the card visually quiet. */}
      <div className="pt-3 mt-1 flex justify-center">
        <button
          type="button"
          onClick={() => {
            // (2026-05-29) Clear any prior single-item selection so
            // Read More always lands in paginated-list mode. Without
            // this reset, a sequence of [click row → close modal →
            // click Read More] would re-open the modal scoped to the
            // earlier row's id (the modal remounts whenever
            // isModalOpen flips back to true).
            // OLD (preserved per memory rule "never delete old code"):
            //   onClick={() => setIsModalOpen(true)}
            setSelectedNewsId(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-1 font-body text-sm font-semibold text-purple-1 hover:underline"
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
        >
          Read More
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

    {/* Dynamic modal — only rendered when the user has clicked
        "Read More". `next/dynamic` defers the chunk fetch until React
        tries to render the component; the `isModalOpen` gate ensures
        React doesn't even ASK for the chunk until interaction. So
        the modal contributes:
          • 0 bytes to initial bundle (no chunk in initial HTML).
          • 0 effects / observers / event listeners until clicked.
          • 0 CLS when it opens (it's a fixed overlay — not in flow).
        On close, the modal unmounts and all its effects are torn
        down by their cleanup functions (body scroll lock restored,
        Escape listener removed, IntersectionObserver disconnected). */}
    {isModalOpen ? (
      // OLD (preserved per memory rule "never delete old code"):
      // <LatestDevelopmentsModal
      //   productId={id ?? ""}
      //   productName={productName ?? ""}
      //   onClose={() => setIsModalOpen(false)}
      // />
      <LatestDevelopmentsModal
        productId={id ?? ""}
        productName={productName ?? ""}
        // (2026-05-29) New prop: when non-null/non-empty, the modal
        // fetches only the single news item with this id and skips
        // its IntersectionObserver + load-more sentinel. Set by the
        // row-click handler above; cleared by the Read More handler
        // so paginated mode lands cleanly.
        newsId={selectedNewsId}
        onClose={() => setIsModalOpen(false)}
      />
    ) : null}
    </>
  );
};

export default LatestDevelopments;
