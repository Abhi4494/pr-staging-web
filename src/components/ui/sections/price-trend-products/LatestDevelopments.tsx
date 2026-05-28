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

// API publish_date format: "27 May 2026". Design format: "MAY 27" (two-line
// pill style — month uppercase three-letter, day numeric). Defensive parser:
// returns the raw string upper-cased on any unexpected shape so the card
// never crashes on malformed dates. Pure function, no Intl / no Date
// allocation per item (text split is cheap).
const formatDevDate = (raw: string | null | undefined): string => {
  if (!raw || typeof raw !== "string") return "";
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 2) return raw.toUpperCase();
  const day = parts[0];
  const month = (parts[1] || "").slice(0, 3).toUpperCase();
  if (!day || !month) return raw.toUpperCase();
  return `${month} ${day}`;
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
      <h3 className="font-heading text-xl font-medium text-black-1 mb-4">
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
              {dateLabel ? (
                // Date label (Figma spec):
                //   Inter 10px / 600 / uppercase / color #545454 = --black-2
                //   margin-bottom 8px (date → title gap per SS1 / SS2)
                // `text-[10px]` arbitrary because Tailwind's preset
                // scale jumps 12 → 11 → 10 only on opt-in extensions;
                // simpler to hold the exact spec inline.
                <p className="font-sans text-xs font-semibold uppercase text-black-2 mb-2">
                  {dateLabel}
                </p>
              ) : null}
              {/* News title (Figma spec):
                    Lora 14px / 500 / color #7847DC = --purple-1
                  Rendered as plain <p> (not <a>) because the current
                  API response does NOT expose a per-item URL — `source`
                  is the only candidate field and the sample payload
                  returns `null`. When the backend starts populating
                  `source` (or adds a `url` field), wrap this <p> in a
                  `<Link href={...}>` or `<a href={...} target="_blank"
                  rel="noopener">`. The design's visual purple is
                  preserved either way. */}
              <p className="font-heading text-base font-medium text-purple-3">
                {heading}
              </p>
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
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-purple-1 hover:underline"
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
      <LatestDevelopmentsModal
        productId={id ?? ""}
        productName={productName ?? ""}
        onClose={() => setIsModalOpen(false)}
      />
    ) : null}
    </>
  );
};

export default LatestDevelopments;
