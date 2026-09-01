"use client";

// ─────────────────────────────────────────────────────────────────────────────
// LatestDevelopmentsModal.tsx — 2026-05-28
// ─────────────────────────────────────────────────────────────────────────────
// Full-list modal launched from the "Read More" CTA on
// LatestDevelopments.tsx (sticky right column of /resource-center/[slug]).
// Renders every news item the `product/price-trend/latest-news/list`
// endpoint returns, fetched in pages of 10 via infinite-scroll
// (IntersectionObserver sentinel near the bottom of the list).
//
// CWV / performance contract (per user ask 2026-05-28 — "this modal
// will be heavy so defer it ... it shouldn't be included in the initial
// html so it doesn't impact the performance or other crux"):
//
//   • This file is dynamic-imported in LatestDevelopments.tsx via
//     `next/dynamic` with `{ ssr: false, loading: () => null }`, AND
//     conditionally rendered behind an `isOpen` state gate. So the
//     module is NOT in the initial bundle, NOT in the initial HTML, and
//     NOT fetched until the user actually clicks "Read More". This is
//     the textbook safe-to-defer pattern — modals are user-triggered
//     overlays, never part of LCP / CLS / hydration cost.
//
//   • Once mounted, the modal is `position: fixed` (overlay) so it
//     does not affect document flow → zero CLS contribution to the
//     underlying page when it opens or closes.
//
//   • The IntersectionObserver only watches a single sentinel element
//     INSIDE the modal's scrollable body, scoped to the modal's
//     scroll container (the body element is the IO root). It does not
//     touch the page viewport or any page-level scroll handlers, so
//     it cannot contribute to INP regressions on the underlying page.
//
//   • The first fetch fires only after mount → no initial-load network
//     contention.
//
//   • Body scroll is locked via `overflow: hidden` on <body> while the
//     modal is open — prevents scroll-bleed (the most common
//     modal-UX bug) without affecting the layout of the underlying page
//     (we don't pad-right to compensate for scrollbar width because
//     this project's site chrome doesn't reserve scrollbar space — any
//     compensation would shift content INTO the gap and re-introduce
//     CLS, which we explicitly do not want).
//
//   • No animations, no transitions, no springs — opens and closes
//     instantly. Keeps the bundle small (no framer-motion / no
//     animation library), keeps INP cost negligible, and avoids the
//     "transform during paint" thrash some modal libraries trigger.
//
// Closeable interactions (all standard):
//   • Click the × button in the top-right of the header.
//   • Click the backdrop (outside the modal panel).
//   • Press Escape key while the modal is focused/open.
//
// Note on category badges in the Figma:
//   The design shows green/yellow pill badges ("SUPPLY ↑", "REGULATION",
//   "SUPPLY ↓") next to each item's date. The current API response does
//   NOT expose a category/type field — only { id, heading, description,
//   publish_date, source }. The badges are omitted here pending a
//   backend field. See the inline TODO in the item render.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useCallback, useEffect, useRef, useState } from "react";
import Btn from "./Btn";
import { fetchPostPriceTrendsLatestNews } from "@/lib/price-trends/api";

// Item shape mirrors the API envelope's `data[]` entry (same as the
// inline-card component). Kept as a record-typed alias here so the
// modal file is self-contained — easy to bump to a global interface if
// other surfaces start consuming the same shape.
type LatestDevelopmentItem = {
  id?: string | null;
  heading?: string | null;
  description?: string | null;
  publish_date?: string | null;
  source?: string | null;
};

type Props = {
  productId: number | string;
  productName: string;
  // (2026-05-29) Optional single-item filter. When non-null and non-
  // empty, the modal fetches ONLY the news item whose `id` matches
  // (via the new `news_id` body param on the list endpoint) and
  // suppresses the infinite-scroll sentinel + IO entirely. When null
  // / empty / omitted, the existing paginated flow runs unchanged.
  // Source: clicked from a news row on the LatestDevelopments card.
  newsId?: string | null;
  // (2026-06-01) Pluggable data fetcher. Defaults to the price-trend-product
  // fetcher (`fetchPostPriceTrendsLatestNews`) so the existing resource-center
  // usage is unchanged. The three RD pages pass their owner-typed fetcher
  // instead (`fetchMrrReportLatestNews` / `fetchPcrReportLatestNews` /
  // `fetchPcrProductLatestNews`) — all four hit the same unified
  // `news/latest-news/list` endpoint, differing only by `owner_type`. Signature
  // + return contract are identical across all of them, so everything
  // downstream (shape-check, pagination, single-item) works without branching.
  fetcher?: (
    productId: number | string,
    page: number,
    limit: number,
    newsId?: string | null
  ) => Promise<unknown>;
  onClose: () => void;
  // Localized header labels (2026-06-02) — passed down from the card so the
  // modal's title + subtitle match. Optional; falsy → the English literals.
  latestDevelopmentsLabel?: string;
  newsUpdatesLabel?: string;
  // (2026-07-15) Modal-title heading level. Defaults to "h3" (per user ask
  // 2026-07-15 — "make default heading h3") across ALL surfaces: the sidebar
  // card title is already an <h3>, so an <h2> modal title was an out-of-order
  // jump in the page outline. Callers may still pass "h2" to override.
  // Threaded from LatestDevelopmentsView (prop `modalHeadingLevel`).
  headingLevel?: "h2" | "h3";
};

// Modal-variant date formatter. Card formatter produces "MAY 27"; the
// modal design uses "MAY 18, 2026" (with year). Pure, allocates one
// array per call — fine for a modal that renders at most a few hundred
// rows after several pages of load-more.
const formatModalDate = (raw: string | null | undefined): string => {
  if (!raw || typeof raw !== "string") return "";
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 3) return raw.toUpperCase();
  const day = parts[0];
  const month = (parts[1] || "").slice(0, 3).toUpperCase();
  const year = parts[2];
  if (!day || !month || !year) return raw.toUpperCase();
  return `${month} ${day}, ${year}`;
};

const PAGE_LIMIT = 10;

const LatestDevelopmentsModal = ({
  productId,
  productName,
  // (2026-05-29) Single-item-mode filter — see Props comment.
  newsId,
  // (2026-06-01) Pluggable fetcher — defaults to the live PT endpoint so
  // resource-center behaves exactly as before; RD pages pass the dummy
  // fetcher. See Props comment.
  fetcher = fetchPostPriceTrendsLatestNews,
  // Falsy → English literals in the header below (non-MCR callers unchanged).
  latestDevelopmentsLabel,
  newsUpdatesLabel,
  // (2026-07-15) Defaults to "h3" for all surfaces; a caller may pass "h2"
  // to override. See Props.headingLevel.
  headingLevel = "h3",
  onClose,
}: Props) => {
  // (2026-05-29) Derived single-item flag. Normalizes the prop into a
  // boolean once at the top so every downstream branch reads the same
  // value: an empty string and a null both count as "paginated mode".
  // Used to:
  //   • short-circuit the IntersectionObserver effect (no sentinel
  //     mounted, no observer attached)
  //   • cap totalPages at 1 after the first fetch (defense in depth —
  //     the backend already returns totalPages = 1 in this mode, but
  //     enforcing it client-side prevents any UI regression if that
  //     contract ever drifts)
  //   • pass `newsId` straight into the fetcher
  const isSingleItemMode = typeof newsId === "string" && newsId.length > 0;
  // ───────────────────────────────────────────────────────────────────
  // State
  // ───────────────────────────────────────────────────────────────────
  // `items`         — accumulated list across pages.
  // `page`          — last page successfully loaded (0 = nothing yet).
  // `totalPages`    — from API envelope; gates the load-more sentinel.
  // `isLoading`     — currently fetching (drops the sentinel to avoid
  //                   double-firing the IO callback during a request).
  // `errored`       — soft error flag; surfaces a small retry hint
  //                   rather than crashing.
  const [items, setItems] = useState<LatestDevelopmentItem[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errored, setErrored] = useState(false);

  // Scroll-container ref → used as the IntersectionObserver root so the
  // sentinel fires when it enters the MODAL's viewport (not the page's).
  const scrollRef = useRef<HTMLDivElement | null>(null);
  // Sentinel ref → empty element at the bottom of the list; observed
  // by IO. Detached when there's no more to load (page === totalPages).
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // ───────────────────────────────────────────────────────────────────
  // Fetcher — single function, page-parameterized. Defensive shape
  // check on the envelope: only mutates state on a confirmed 200 with
  // an array `data` payload. Otherwise toggles `errored` so the UI can
  // surface a retry hint. Always clears `isLoading` in `finally`.
  // ───────────────────────────────────────────────────────────────────
  // OLD (preserved per memory rule "never delete old code"):
  //   const loadPage = useCallback(
  //     async (nextPage: number) => {
  //       if (isLoading) return;
  //       setIsLoading(true);
  //       setErrored(false);
  //       try {
  //         const resp = await fetchPostPriceTrendsLatestNews(
  //           productId,
  //           nextPage,
  //           PAGE_LIMIT
  //         );
  //         ... (same body; only the fetcher call gained a `newsId` arg
  //         and the totalPages clamp gained the single-item-mode guard) ...
  //       } catch { setErrored(true); }
  //       finally { setIsLoading(false); }
  //     },
  //     [productId, isLoading]
  //   );
  const loadPage = useCallback(
    async (nextPage: number) => {
      if (isLoading) return;
      setIsLoading(true);
      setErrored(false);
      try {
        // (2026-06-01) Use the injected `fetcher` (defaults to the live PT
        // endpoint) instead of calling `fetchPostPriceTrendsLatestNews`
        // directly, so the RD pages can route this same modal at the dummy
        // endpoint. Same args, same return shape — see Props.fetcher.
        const resp = await fetcher(
          productId,
          nextPage,
          PAGE_LIMIT,
          // (2026-05-29) Forward the single-item filter. The fetcher
          // sends `news_id` as an empty string when this is null /
          // undefined / "", so paginated mode is byte-identical to
          // the previous request shape from the backend's POV.
          newsId
        );
        if (
          resp &&
          typeof resp !== "string" &&
          (resp as Record<string, unknown>).statusCode === 200 &&
          Array.isArray((resp as Record<string, unknown>).data)
        ) {
          const envelope = resp as Record<string, unknown>;
          const newItems = envelope.data as LatestDevelopmentItem[];
          const tp = Number(envelope.totalPages ?? 1);
          setItems((prev) =>
            // De-dup safety: if a fetch is somehow re-triggered for a
            // page that's already loaded, drop the duplicate batch
            // rather than render two copies. Keying on `id` because
            // the API guarantees it.
            nextPage === 1
              ? newItems
              : [
                  ...prev,
                  ...newItems.filter(
                    (n) => !prev.some((p) => p.id === n.id)
                  ),
                ]
          );
          setPage(nextPage);
          // (2026-05-29) Single-item mode forces totalPages = 1 so the
          // IO effect below short-circuits even if the backend ever
          // ships a wrong totalPages in this response shape (defense
          // in depth — see `isSingleItemMode` comment at top).
          setTotalPages(
            isSingleItemMode
              ? 1
              : Number.isFinite(tp) && tp > 0
                ? tp
                : 1
          );
        } else {
          setErrored(true);
        }
      } catch {
        setErrored(true);
      } finally {
        setIsLoading(false);
      }
    },
    // `fetcher` added to deps (2026-06-01). Callers pass a stable
    // module-level function reference (the owner-typed fetchers in
    // price-trends/api.ts), so this does not cause refetch churn.
    [productId, isLoading, newsId, isSingleItemMode, fetcher]
  );

  // ───────────────────────────────────────────────────────────────────
  // First-page fetch on mount. Runs once — `productId` only changes if
  // the modal is fully remounted (which only happens when isOpen flips
  // back to true after a close). The eslint disable is for `loadPage`
  // — it's stable per `productId` and including it would cause a
  // refetch loop because `isLoading` is in its deps.
  // ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    loadPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  // ───────────────────────────────────────────────────────────────────
  // Body scroll lock. Prevents the underlying page from scrolling
  // behind the modal while it's open. Restores the original value on
  // unmount so multiple open/close cycles don't accumulate side-effects.
  // ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // ───────────────────────────────────────────────────────────────────
  // Escape key → close. Attached to window so it fires regardless of
  // focus position inside the modal. Cleaned up on unmount.
  // ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // ───────────────────────────────────────────────────────────────────
  // IntersectionObserver — fires when the sentinel scrolls into view
  // INSIDE the modal's scroll container. `root: scrollRef.current`
  // scopes the observation so it doesn't react to page-level scroll
  // (the underlying page is also locked via body overflow above, but
  // scoping the root is the correct safeguard regardless).
  //
  // The sentinel is conditionally rendered below — only mounted when
  // there's more to load (page < totalPages) — so this effect simply
  // re-attaches the observer whenever the sentinel comes/goes.
  // ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    // (2026-05-29) Single-item mode short-circuit. No sentinel is
    // rendered below in this mode, but cheap to bail here too — keeps
    // the effect logic obvious and prevents an IO from spinning up
    // for nothing if anything in the JSX gating ever changes.
    if (isSingleItemMode) return;
    const root = scrollRef.current;
    const sentinel = sentinelRef.current;
    if (!root || !sentinel) return;
    // Skip when nothing to load or a fetch is in flight.
    if (isLoading) return;
    if (totalPages !== null && page >= totalPages) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadPage(page + 1);
        }
      },
      {
        root,
        // Pre-trigger 100px before the sentinel enters view so the
        // next page is ready by the time the user reaches the end.
        // Avoids the "blank pause then jump" feel of a fire-on-contact
        // observer.
        rootMargin: "0px 0px 100px 0px",
        threshold: 0,
      }
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, [page, totalPages, isLoading, loadPage, isSingleItemMode]);

  // ───────────────────────────────────────────────────────────────────
  // Backdrop click handler — closes only when the user clicks the
  // backdrop itself, not when an event bubbles up from a child of the
  // modal panel. The `e.target === e.currentTarget` check is the
  // standard idiom for that.
  // ───────────────────────────────────────────────────────────────────
  const onBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const hasMore = totalPages !== null && page < totalPages;

  // (2026-07-15) Resolve the modal-title tag from the prop. Capitalized so
  // JSX treats it as a component. Default "h3" (see Props.headingLevel); a
  // caller may pass "h2" to override.
  const TitleTag = headingLevel === "h3" ? "h3" : "h2";

  return (
    // Backdrop (fixed, full-viewport).
    //   • z-50: above all page chrome.
    //   • bg color: rgba(15, 23, 41, 0.55) — exact Figma spec; used
    //     as an arbitrary Tailwind value because no project token
    //     captures this color yet.
    //   • Centered flex so the panel auto-centers on viewport.
    //   • px-4 py-6 reserves a small breathing margin on small screens
    //     so the panel doesn't touch the viewport edges.
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="latest-developments-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,23,41,0.55)] px-4 py-6 mb-0"
      onClick={onBackdropClick}
    >
      {/* Panel (Figma spec).
            rounded-2xl  → 16px corner radius
            bg-white     → solid white surface
            shadow       → 0 24px 48px 0 rgba(15,23,41,0.18)
                           (held inline because Tailwind's `shadow-*`
                           presets don't match this Y-offset/blur set)
            max-w-[860px] → leaves ~796px inner width @ px-8 padding,
                            matching the Figma item-separator width of 796px
            max-h-[85vh] + flex-col → header stays put, body scrolls */}
      <div
        className="relative bg-white rounded-2xl shadow-[0_24px_48px_0_rgba(15,23,41,0.18)] w-full max-w-[860px] max-h-[85vh] flex flex-col overflow-hidden"
      >
        {/* Header (Figma spec):
              px-8 (32) — modal-edge left/right padding
              pt-7 (28) — top padding above the title
              pb-6 (24) — bottom padding below the subtitle
              border-b 1px #E5EBF0 — header/body separator
            Title and subtitle sit in a left-aligned column; the close
            button is `items-start` so it aligns with the title, not
            visually drifting down to the subtitle. */}
        <div className="flex items-start justify-between gap-4 px-8 pt-7 pb-6 border-b border-[#E5EBF0]">
          <div className="flex flex-col gap-1 min-w-0">
            {/* Title (Figma):
                  Inter 24px / 700 / #141414 (--black-1)
                Was rendered as Lora 20/500 previously; updated to
                match the modal-specific spec the user provided
                (heavier weight, slightly larger size, sans-serif). */}
            {/* (2026-07-15) Tag is now dynamic (TitleTag) — resource-center
                renders <h3>, the RD pages keep <h2>. See Props.headingLevel.
                OLD (preserved per memory rule):
                  <h2
                    id="latest-developments-modal-title"
                    className="font-body text-2xl font-bold text-black-1"
                  >
                    {latestDevelopmentsLabel || "Latest Developments"}
                  </h2> */}
            <TitleTag
              id="latest-developments-modal-title"
              className="font-body text-2xl font-bold text-black-1"
            >
              {/* OLD (preserved per memory rule): Latest Developments */}
              {latestDevelopmentsLabel || "Latest Developments"}
            </TitleTag>
            {/* Subtitle (Figma):
                  Inter 14px / 400 / #667382
                `#667382` isn't a project token yet — held inline. If
                more surfaces need it, promote to `--text-muted-2` in
                globals.css. */}
            <p className="font-body text-sm font-normal text-[#667382]">
              {/* OLD (preserved per memory rule):
                    {productName ? `${productName} market — news, regulation and operational updates` : "News, regulation and operational updates"}
                  The trailing phrase is now localized via the `news_regulation_
                  operational_updates` static word; EN keeps the original casing
                  per branch (lowercase after "market —", capitalized standalone)
                  through the two `||` fallback literals. */}
              {productName
                ? `${productName} market — ${
                    newsUpdatesLabel ||
                    "news, regulation and operational updates"
                  }`
                : newsUpdatesLabel ||
                  "News, regulation and operational updates"}
            </p>
          </div>
          {/* Close button (Figma spec).
                border-radius 20px → using rounded-[20px] (matches the
                  Figma value verbatim; visually near-identical to a
                  pill on a ~40×40 button).
                background #F2F5F7
                w-10 h-10 → 40×40 click target (Figma shows ~40px circle).
              type="button" so an enclosing form can never accidentally
              submit it. aria-label since the bare × glyph isn't
              announced by screen readers. */}
          <Btn
            type="button"
            aria-label="Close"
            onClick={onClose}
            pressScale={0.9}
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-[20px] bg-[#F2F5F7] text-black-1 hover:bg-[#E5EBF0] transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 6l12 12M18 6l-12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </Btn>
        </div>

        {/* Scroll body. `ref` is the IO root. `overscroll-contain`
            keeps scroll chaining from bubbling to the underlying
            (already-locked) page — defense in depth. `px-8` matches
            the header's horizontal padding; no vertical padding here,
            items handle their own `py-6` (24px) per Figma spec. */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto overscroll-contain px-8"
        >
          {/* First-page loading state. Shown only when items is still
              empty AND we're loading — once the first batch lands,
              this disappears. No spinner library — a simple muted
              line keeps the bundle clean. */}
          {items.length === 0 && isLoading ? (
            <p className="font-body text-sm text-black-2 py-8 text-center">
              Loading latest developments…
            </p>
          ) : null}

          {/* Empty + non-loading state (endpoint returned no items).
              Distinct from the loading state above. */}
          {items.length === 0 && !isLoading && !errored ? (
            <p className="font-body text-sm text-black-2 py-8 text-center">
              No recent developments to show.
            </p>
          ) : null}

          {/* List of items. Each row: date pill, optional category
              badge, heading, description. Items separated by 1px
              #EBF0F5 line per Figma spec. */}
          <ul className="flex flex-col">
            {items.map((item, idx) => {
              const isLast = idx === items.length - 1;
              const dateLabel = formatModalDate(item.publish_date);
              const heading = item.heading ?? "";
              const description = item.description ?? "";

              return (
                // Item box (Figma SS3):
                //   py-6 = 24px top + 24px bottom internal padding
                //   border-b 1px #EBF0F5 on all but last
                <li
                  key={item.id ?? `latest-dev-modal-${idx}`}
                  className={`py-6 ${
                    isLast ? "" : "border-b border-[#EBF0F5]"
                  }`}
                >
                  {/* Top row: date pill. `mb-3` (12px) to the heading
                      per Figma SS3.
                      (Category badges — "SUPPLY ↑", "SUPPLY ↓",
                      "REGULATION" — were dropped 2026-05-28 per
                      product decision: badge data is not coming from
                      the API and won't be added. If that changes,
                      reinstate from git history.) */}
                  <div className="flex items-center flex-wrap gap-2 mb-3">
                    {dateLabel ? (
                      // Date pill (Figma spec):
                      //   bg #F0F2F7, text #4A5466, Inter 11px / 600,
                      //   uppercase. Rounded-full = 999px radius (Tailwind
                      //   uses 9999 internally; visually identical).
                      //   Letter-spacing intentionally not set
                      //   (consistent with the user note "ignore line
                      //   height and letter spacing for now").
                      <span className="inline-flex items-center font-body text-[11px] font-semibold uppercase text-[#4A5466] bg-[#F0F2F7] rounded-full px-3 py-1">
                        {dateLabel}
                      </span>
                    ) : null}
                  </div>

                  {/* Heading (Figma spec):
                        Lora 16px / 600 / #7847DC (--purple-1)
                      Larger and heavier than the card's title. `mb-2`
                      (8px) gap to the description. Rendered as plain
                      <p> until backend ships a per-item URL (source is
                      always null in the sample). */}
                  {heading ? (
                    <p className="font-heading text-base font-semibold text-purple-1 mb-2">
                      {heading}
                    </p>
                  ) : null}

                  {/* Description (Figma spec):
                        Inter 14px / 400 / #4A5466
                      `#4A5466` is the same value used for the date
                      pill text — held inline since it's not a project
                      token yet. */}
                  {description ? (
                    <p className="font-body text-sm font-normal text-[#4A5466] leading-relaxed">
                      {description}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>

          {/* Load-more sentinel — only rendered while there are more
              pages to fetch. IntersectionObserver above attaches to
              this element; when it enters the scroll viewport, the
              next page is requested. Once `page === totalPages`, the
              sentinel unmounts and the observer disconnects. */}
          {hasMore ? (
            <div
              ref={sentinelRef}
              className="py-6 text-center font-body text-xs text-black-2"
              aria-hidden="true"
            >
              {isLoading ? "Loading…" : ""}
            </div>
          ) : null}

          {/* Error retry. Shown when the latest fetch failed. Clicking
              re-triggers the same page that just errored, so the user
              never has to scroll back to the top. */}
          {errored ? (
            <div className="py-6 flex items-center justify-center">
              <Btn
                type="button"
                onClick={() => loadPage(page + 1 || 1)}
                pressScale={0.97}
                className="font-body text-sm text-purple-1 underline"
              >
                Couldn&apos;t load more — tap to retry
              </Btn>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default LatestDevelopmentsModal;
