"use client";
import React from "react";
// import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
// import { pathForPriceTrendProduct } from "@/lib/price-trends/lang";
import ImageComp from "../../common/defaults/ImageComp";
import Image from "next/image";
import Btn from "../../common/Btn";
// 2026-08-25 — EMR-parity popup for the "Download Free Sample" CTA below.
// PriceRequestModal (the 2026-08-24 original) is untouched on disk at
// ./subscribe/PriceRequestModal — only this import is commented out, because an
// unused import fails `next lint`. Restore this line together with the
// commented <PriceRequestModal/> render block near the CTA to roll back. The
// new shell + form live in src/components/ui/common/popups/v2/.
//   import PriceRequestModal from "./subscribe/PriceRequestModal";
import PopupModalV2 from "../../common/popups/v2/PopupModalV2";
import { downloadFreeSampleConfig } from "../../common/popups/v2/configs";
// 2026-09-03 — trailing circular arrow bullet on the green CTA below (see
// `enquireCtaStyle` + the `<Btn>` render). Already a project dependency
// (BannerCta.tsx uses the same icon at the same size). RETIRED round 7
// (same day, see the `<Btn>` render below) — the only usage is now inside
// a preserved OLD-code comment block, so the import itself is otherwise
// unused; disabled rather than removed per repo rule "never delete old
// code" — restore the lint check when that block is ever uncommented.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { ArrowRight } from "lucide-react";
// "Latest Developments" card (2026-05-28) — RETIRED on resource-center
// 2026-07-24. This right-column bordered card (opened a modal) is REPLACED by
// the new inline <LatestDevelopmentInline/> block rendered in the LEFT
// analytical-description column (between the `pt_table_data` and
// `AnalyticsDescription` API params — see the left-section render below). Import
// kept (commented) per repo rule "never delete old code" — restore it together
// with the right-column `<LatestDevelopments />` block to bring the card back.
//   import LatestDevelopments from "./LatestDevelopments";
// New inline Latest Development block (2026-07-24 redesign) — no card box, new
// Figma typography, inline View More / View Less (no modal). Self-gates to null
// on empty news, so rendering it unconditionally (EN route) is safe.
import LatestDevelopmentInline from "./LatestDevelopmentInline";
// `Link` (next/link) — required for the new "Enquire for the latest <product>
// price" CTA card (2026-05-12) inserted above the "Our Clients" block in the
// sticky right column. Uses the same pricerequest deep-link pattern as
// Banner.tsx so the CTA lands on /resource-center/{url}-price-trends/pricerequest.
// next/link gives us prefetch-on-hover for free with zero INP cost (no new
// click listener on our side — handled internally by the router).
import { useCallback, useState } from "react";
// `formatDate` is the project-standard date formatter (see
// src/utils/helpers.ts:546). It outputs "Mon DD, YYYY" via
// `toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })`
// — used here for the "Last Updated" badge under the first H2 in the
// left-side description column. Reusing the existing helper (rather than
// inlining `new Date().toLocaleDateString(...)`) keeps the badge format
// consistent with the rest of the site if/when other RD pages add the
// same badge (MCR / PCR-report / PCR-product detail pages — pending).
// OLD (preserved per repo rule "never delete old code") — `formatDate`
// was used by the in-column "Last Updated" badge, commented out
// 2026-05-18 in favour of the shared <WrittenBySection lastUpdated>
// banner line (route consistency with MCR / PCR / cost-analysis /
// preseability). `formatDate` is no longer referenced in this file, so
// it's dropped from the import to keep eslint (no-unused-vars) clean.
// Restore it together with the badge block + context read below.
//   import { wrapTagWithContainer, formatDate } from "@/utils/helpers";
import { wrapTagWithContainer } from "@/utils/helpers";
import { cleanCmsHtml } from "@/utils/cleanCmsHtml";

type Props = {
  description?: string | TrustedHTML;
  // `ptTableData` (2026-07-24 redesign): the NEW `pt_table_data` API param.
  // The product-detail payload now splits the old single description into two:
  //   • pt_table_data       — the regional-overview / price-table block
  //   • AnalyticsDescription — the rest (passed as `description` above)
  // Rendered FIRST in the left column (null/empty → skipped), then the inline
  // <LatestDevelopmentInline/> block, then `description`. May be undefined on
  // legacy products / products the backend hasn't populated — the empty check
  // in the body short-circuits it (no empty div, no CLS).
  ptTableData?: string | TrustedHTML;
  // NOTE (2026-05-12): the `top` prop that previously let callers
  // override the sticky-right-column offset has been removed alongside
  // the banner-sticky revert. The right column now uses the original
  // `sticky top-0` offset (see CustomCarouselProduct below).
};

// const clientLogos = [
//   { src: "/price-trend-products/ecolab.webp", alt: "Ecolab" },
//   { src: "/price-trend-products/logo.webp", alt: "Nestle" },
//   { src: "/price-trend-products/uniliver.webp", alt: "Unilever" },
//   { src: "/price-trend-products/danfoss.webp", alt: "Danfoss" },
// ];

// const paragraphContent = [
//   [
//     "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable.",
//     "CFO",
//     "Uniliver",
//   ],
//   [
//     "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable.",
//     "CFO",
//     "Uniliver",
//   ],
//   [
//     "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable.",
//     "CFO",
//     "Uniliver",
//   ],
// ];

// main===com===
const PriceCarousel = ({ description, ptTableData }: Props) => {
  // `modifiedDate` (2026-05-12): pulled from context so we can render the
  // "Last Updated" badge under the first H2 in the left description column.
  // The value originates on the server (see resource-center/[slug]/page.tsx
  // — `ModifiedDate` on the price-trend product payload) and is threaded
  // through PriceTrendDetailContainer's context provider. May be undefined
  // (legacy products) or empty string — both short-circuit rendering below.
  // Only `modifiedDate` is needed at this top level now (drives the
  // "Last Updated" badge in the left column). `clientLogos` and
  // `testimonials` USED to be read here to compute
  // `isRightSectionOnDisplay`, but with the unconditional right-column
  // gate (see below) we no longer need them here — and
  // `CustomCarouselProduct` already reads them itself via its own
  // `usePriceTrendProduct()` call (search: `const { clientLogos,
  // testimonials, productName, url } = usePriceTrendProduct();`).
  //
  // ORIGINAL — preserved per project memory rule:
  //   const { clientLogos, testimonials, modifiedDate } = usePriceTrendProduct();
  //
  // 2026-05-18: the in-column "Last Updated" badge was retired in favour
  // of the shared <WrittenBySection lastUpdated> line rendered in
  // Banner.tsx, so this route's "Last Updated" treatment now matches the
  // MCR / PCR / cost-analysis / preseability report routes. `modifiedDate`
  // is therefore no longer consumed in this component — Banner.tsx reads
  // the same value off the same context directly. This hook call was its
  // only consumer here, so it's commented out to avoid an unused binding
  // (CustomCarouselProduct still has its own usePriceTrendProduct() call).
  // Restore together with the badge block below + the `formatDate` import.
  //   const { modifiedDate } = usePriceTrendProduct();

  // Right column visibility (2026-05-12 update):
  //
  // Originally gated on `clientLogos.length > 0 || testimonials.length > 0`
  // so the column would collapse on PT products that had neither. With the
  // new "Enquire for the latest <product> price" CTA card added at the top
  // of the right column (see CustomCarouselProduct below), the right
  // column ALWAYS has content to show on this route — so we set this to
  // `true` unconditionally per stakeholder ask.
  //
  // The clients and testimonials blocks inside CustomCarouselProduct
  // retain their own internal `.length > 0` gates, so empty states for
  // those individual blocks still don't render — only the Enquire card
  // is the new always-on element.
  //
  // Layout side-effect: on PT products that previously had no
  // clients/testimonials, the left description column now becomes
  // narrower (`xl:w-7/10 lg:w-6/10` instead of full width). This change
  // is established at SSR/initial paint, so it does NOT contribute to
  // CLS (no post-paint reflow). The narrower description column matches
  // the layout PT products with clients/testimonials already use.
  //
  // ORIGINAL — preserved per project memory rule (never delete old code):
  //   const isRightSectionOnDisplay =
  //     (clientLogos && clientLogos.length > 0) ||
  //     (testimonials && testimonials.length > 0);
  const isRightSectionOnDisplay = true;

  // 2026-08-13 FIX (JA table-data missing): the left column must also show
  // when the product has ONLY `pt_table_data` and an empty
  // `AnalyticsDescription` — the backend ships some localized products (e.g.
  // /ja/resource-center/manganese-sulfate-price-trends) with ALL content in
  // `pt_table_data` and `AnalyticsDescription: ""`. The old description-only
  // gate predates the 2026-07-24 pt_table_data split and silently dropped the
  // whole column (table included) for that shape.
  // OLD (preserved per repo rule "never delete old code"):
  //   const isLeftSectionOnDisplay = !!description;
  const isLeftSectionOnDisplay = !!description || !!ptTableData;

  // Language of the rendering route (2026-07-24). The EN page omits `langCode`
  // (→ undefined); the localized /{lang}/resource-center page passes a code.
  // The inline "Latest Development" block is ENGLISH-ONLY per stakeholder ask,
  // so we only render it when this is the EN route. `pt_table_data` and the
  // description itself are NOT language-gated (they're localized content).
  const { langCode } = usePriceTrendProduct();
  const isEnglishRoute = !langCode || langCode === "EN";

  const newDescription = wrapTagWithContainer(
    cleanCmsHtml((!!description ? description : "") as string) as string,
    "table",
  );

  // `pt_table_data` (2026-07-24 redesign) — the new API param rendered ABOVE
  // the Latest Development block and the main description. Run through the same
  // `wrapTagWithContainer(..., "table")` pass as the description so any `<table>`
  // it carries gets the horizontal-scroll wrapper (no-op when it has none —
  // e.g. products whose block is just a heading + blockquote). Empty string
  // when the param is null/absent → the render below skips the div entirely
  // (no empty `.price-trend-analytic-description` node, no CLS).
  const newPtTableData = wrapTagWithContainer(
    cleanCmsHtml((ptTableData ? ptTableData : "") as string) as string,
    "table",
  );

  // "Last Updated" badge — 2026-05-12.
  //
  // ATTEMPT 2 — HTML INJECTION into the dangerouslySetInnerHTML payload
  //   (commented out per user request 2026-05-12; rolled back to ATTEMPT 1
  //   below).
  //
  //   This approach found the first `</h2>` in the API HTML string and
  //   inserted a `<p>` (originally `<div>`) badge directly after it via
  //   `.replace(/<\/h2\s*>/i, ...)`. Kept the badge inside the SSR HTML
  //   pass (no client JS, no hydration shift). Preserved here as a
  //   one-flip revert path if the React-sibling placement (ATTEMPT 1)
  //   needs to change again.
  //
  // const badgeHtml = modifiedDate
  //   ? `<p class="text-sm text-gray-6 mt-2 mb-4">Last Updated: ${formatDate(modifiedDate)}</p>`
  //   : "";
  // const descriptionWithBadge = badgeHtml
  //   ? newDescription.replace(/<\/h2\s*>/i, `</h2>${badgeHtml}`)
  //   : newDescription;

  return (
    <section
      className={`${
        isLeftSectionOnDisplay || isRightSectionOnDisplay ? "" : "hidden"
      } w-full price-clients-carousel xl:gap-8 gap-4 bg-gray-1 border-b border-gray-4 px-4 stn-pad-x py-[25px] lg:flex-row  flex flex-col xl:flex-row`}
    >
      {/* Left Section */}
      {/* 2026-08-13 FIX (JA table-data missing): gate widened from
          `!!description` to `isLeftSectionOnDisplay` (= description OR
          ptTableData) — see the const above. Localized products whose whole
          body lives in `pt_table_data` (empty AnalyticsDescription) previously
          lost the ENTIRE left column, table included, because this gate only
          looked at the description.
          OLD (preserved per repo rule "never delete old code"):
            {!!description && ( */}
      {isLeftSectionOnDisplay && (
        <>
          {/* ATTEMPT 1 — ACTIVE (rolled back to 2026-05-12).
              Wrapper-split + React-rendered badge sibling at the bottom
              of the left description column.

              Structure:
                outer wrapper  (layout: width / flex / justify)
                inner html div (CSS scope: .price-trend-analytic-description
                                — keeps all the existing style.css rules
                                for h2/p/ul/table/etc. applying unchanged)
                badge          (sibling of the inner html div — sits below
                                the entire description content, right-aligned)

              The badge node lives OUTSIDE the
              `.price-trend-analytic-description` CSS scope, so the
              scope's `p { @apply text-justify }` rule doesn't fight the
              badge's `text-right`.

              Visibility gate: only renders when `modifiedDate` is truthy.
              Typography: `text-sm text-gray-6` mirrors the small-muted
              pattern already used in this file (testimonial designation
              line). No new design tokens introduced. */}
          <div
            className={`md:w-full h-fit flex flex-col justify-center ${
              isRightSectionOnDisplay ? "xl:w-7/10 lg:w-6/10" : ""
            }`}
          >
            {/* ── 2026-08-12 REORDER: Latest Development moves to the TOP of the
                left column (per stakeholder ask). New fixed order:
                  1. <LatestDevelopmentInline/> — the inline Latest Development
                     block (EN route only), a SIBLING of the scoped description
                     divs so the `.price-trend-analytic-description` CSS scope
                     (h2/p/ul/table rules) can't bleed onto its styling. Its
                     heading is now "[productName] Latest Development" styled to
                     match the description h2s (see LatestDevelopmentInline.tsx).
                  2. `pt_table_data`          — regional-overview / table block
                     (skipped when empty).
                  3. `AnalyticsDescription`   — the rest (unchanged).
                CWV: order is established at SSR/first paint — no post-paint
                reflow, so the reorder is CLS-neutral.
                OLD (2026-07-24 redesign order, preserved per repo rule "never
                delete old code" — the block sat BETWEEN the two description
                params): 1. pt_table_data → 2. LatestDevelopmentInline →
                3. AnalyticsDescription. Earlier still, the block was injected at
                a `{{…}}` shortcode inside the description HTML; that
                string-splitting is RETIRED — position is a fixed slot. */}
            {/* 1. Latest Development inline block — EN route only. Self-gates to
                   null on empty news, so this is a no-op on news-less products. */}
            {isEnglishRoute ? <LatestDevelopmentInline /> : null}
            {/* 2. pt_table_data — only when the param has content. */}
            {newPtTableData ? (
              <div
                className="price-trend-analytic-description"
                dangerouslySetInnerHTML={{ __html: newPtTableData }}
              />
            ) : null}
            {/* OLD placement (pre-2026-08-12) — LatestDevelopmentInline rendered
                HERE, between pt_table_data and AnalyticsDescription:
                  {isEnglishRoute ? <LatestDevelopmentInline /> : null} */}
            {/* 3. AnalyticsDescription — the main description body (unchanged).
                OLD (pre-redesign) — this was the ONLY div in this wrapper:
                  <div
                    className="price-trend-analytic-description"
                    dangerouslySetInnerHTML={{ __html: newDescription }}
                  /> */}
            {/* 2026-08-13: now that the column can render on ptTableData
                alone (empty AnalyticsDescription), skip this div when the
                description is empty — no empty `.price-trend-analytic-
                description` node (same pattern as the pt_table_data gate
                above; no CLS, content decided at SSR).
                OLD (preserved per repo rule "never delete old code" —
                rendered unconditionally because the old column gate
                guaranteed a non-empty description):
                  <div
                    className="price-trend-analytic-description"
                    dangerouslySetInnerHTML={{ __html: newDescription }}
                  /> */}
            {newDescription ? (
              <div
                className="price-trend-analytic-description"
                dangerouslySetInnerHTML={{ __html: newDescription }}
              />
            ) : null}
            {/* "Last Updated" badge — COMMENTED OUT 2026-05-18.
                Retired in favour of the shared <WrittenBySection
                lastUpdated> line rendered in the banner (Banner.tsx) so
                the resource-center/[slug] route's "Last Updated"
                treatment is consistent with the MCR / PCR / cost-analysis
                / preseability report routes. Preserved verbatim per repo
                rule (never delete old code) — restore this block, the
                `const { modifiedDate } = usePriceTrendProduct();` read,
                and the `formatDate` import together to bring the
                in-column badge back. */}
            {/* {modifiedDate ? (
              <p className="text-sm text-gray-6 text-right mt-4">
                Last Updated: {formatDate(modifiedDate)}
              </p>
            ) : null} */}
          </div>

          {/* ATTEMPT 2 — COMMENTED OUT (per user request 2026-05-12).
              Single div carrying both the
              `.price-trend-analytic-description` CSS scope AND the
              dangerouslySetInnerHTML payload, where the payload had the
              badge already injected (see the commented-out
              `descriptionWithBadge` build above). Kept commented as the
              one-flip revert path if we later decide we want the badge
              positioned directly under the H2 inside the content flow
              again. */}
          {/* <div
            className={`price-trend-analytic-description md:w-full h-fit  flex flex-col justify-center ${
              isRightSectionOnDisplay ? "xl:w-7/10 lg:w-6/10" : ""
            }`}
            dangerouslySetInnerHTML={{ __html: descriptionWithBadge }}
          ></div> */}

          {/* ORIGINAL — COMMENTED OUT (pre-badge baseline, preserved per
              memory rule). Single div, raw `newDescription`, no badge at
              all. This is the structure as it shipped before 2026-05-12. */}
          {/* <div
            className={`price-trend-analytic-description md:w-full h-fit  flex flex-col justify-center ${
              isRightSectionOnDisplay ? "xl:w-7/10 lg:w-6/10" : ""
            }`}
            dangerouslySetInnerHTML={{ __html: newDescription }}
          ></div> */}
        </>
      )}

      {/* Right Section - Swiper */}
      {isRightSectionOnDisplay && (
        <div
          className={`md:w-full ${
            isLeftSectionOnDisplay ? "xl:w-3/10 lg:w-4/10" : ""
          }`}
        >
          <CustomCarouselProduct fullWidth={isLeftSectionOnDisplay} />
        </div>
      )}
    </section>
  );
};

export default PriceCarousel;
// main comp end ===

// ======sub===comp1 ====
const CustomCarouselProduct = ({ fullWidth }: { fullWidth: boolean }) => {
  // `productName` + `url` (2026-05-12): pulled from context so the new
  // "Enquire for the latest <product> price" CTA card (rendered above
  // the Our Clients block below) can build the same pricerequest
  // deep-link that Banner.tsx already uses. The slug already comes
  // through context (mirror of Props.url in PriceTrendDetailContainer),
  // so no extra prop-drilling is needed.
  // 2026-08-25 — `url`, `langCode` and `seoData` were only ever read by the old
  // <PriceRequestModal/> render block (now commented out below), so they are
  // commented out here too — an unused destructured binding fails `next lint`.
  // Restore these three keys alongside that block to roll back.
  //   const { clientLogos, testimonials, productName, url, staticWords,
  //           langCode, id, seoData } = usePriceTrendProduct();
  const { clientLogos, testimonials, productName, staticWords, id } =
    usePriceTrendProduct();
  const [isPriceRequestOpen, setIsPriceRequestOpen] = useState(false);
  const closePriceRequest = useCallback(
    () => setIsPriceRequestOpen(false),
    [],
  );

  const needLatestText = staticWords?.need_latest || "Need latest";
  const priceText = staticWords?.prices || "price";
  const priceInsights =
    staticWords?.priceInsights ||
    "Get real-time price assessments, periodic trends, forecasts and price driver insights across key global markets.";
  const unlockPriceInsightsNowText =
    staticWords?.unlock_price_insights_now || "Unlock Price Insights Now";

  const ourClientsText = staticWords?.our_clients || "Our Clients";

  //   // Build the pricerequest deep-link the same way Banner.tsx and
  // // ProcurementBasement do. Falls back to "#" when `url` is missing so the
  // // markup stays valid in degraded states (same contract as Banner.tsx).
  // //
  // // ORIGINAL (EN-only — pointed at the English pricerequest page even on a
  // // localized route):
  // //   const enquireHref = url
  // //     ? `/resource-center/${url}-price-trends/pricerequest`
  // //     : "#";
  // // Now: localize via the shared PT URL builder when a langCode is present; EN
  // // is the default (un-prefixed). The "-price-trends" suffix is added by the
  // // builder, so we pass the bare `url`.
  // const enquireHref = url
  //   ? pathForPriceTrendProduct(url, langCode || "EN", "pricerequest")
  //   : "#";

  const style = {
    background:
      "var(--grDIENT, linear-gradient(180deg, #000 17.6%, #2C0065 97.83%))",
  };

  // ─────────────────────────────────────────────────────────────────────
  // "Enquire for the latest <product> price" card — styles (2026-05-12)
  // ─────────────────────────────────────────────────────────────────────
  // The design uses layered gradients (two radial + one linear), a
  // glow text-shadow, and a multi-layer inset+drop box-shadow on the
  // CTA. Tailwind cannot express these compactly, so we lift them into
  // small named style objects below and apply via `style={...}`. This
  // keeps the JSX scannable AND keeps the spec values pixel-accurate
  // from the design handoff (verbatim from the user's CSS dump).
  //
  // CWV-safety: all values are static — no runtime calculation, no
  // image requests, no font swap. Renders synchronously on first paint
  // with the rest of the right column, so it contributes zero to CLS.
  const enquireCardStyle: React.CSSProperties = {
    borderRadius: "12px",
    background:
      "radial-gradient(141.42% 141.42% at 0% 0%, rgba(61, 39, 0, 0.45) 0%, rgba(61, 39, 0, 0.00) 55%), radial-gradient(141.42% 141.42% at 100% 100%, rgba(61, 39, 0, 0.30) 0%, rgba(61, 39, 0, 0.00) 55%), linear-gradient(152deg, #061427 0%, #062234 55%, #684508 100%)",
  };
  // Top pill badge — "REGULAR PRICE · ON DEMAND". Spec values are
  // tight: 10px / 700 / 1.6px tracking / uppercase / amber-on-dark.
  // 2026-06-01 — badge span commented out in the JSX below; its style
  // object is commented out in lockstep to avoid an unused-var lint error.
  // Preserved (not deleted) per the never-delete-old-code rule so the badge
  // is a one-step uncomment-both away if it's reinstated.
  // const enquireBadgeStyle: React.CSSProperties = {
  //   borderRadius: "999px",
  //   border: "1px solid rgba(61, 39, 0, 0.40)",
  //   background: "rgba(173, 110, 0, 0.18)",
  //   color: "#FCD692",
  //   fontFamily: "Inter",
  //   fontSize: "10px",
  //   fontWeight: 700,
  //   lineHeight: "17.05px",
  //   letterSpacing: "1.6px",
  //   textTransform: "uppercase",
  // };
  // Bold white heading with a soft amber glow text-shadow.
  const enquireHeadingStyle: React.CSSProperties = {
    color: "#FFF",
    textShadow: "0 0 24px rgba(61, 39, 0, 0.40)",
    fontFamily: "Inter",
    fontSize: "16px",
    fontWeight: 800,
    lineHeight: "normal",
  };
  // Muted white-72% description paragraph.
  const enquireDescriptionStyle: React.CSSProperties = {
    color: "rgba(255, 255, 255, 0.72)",
    fontFamily: "Inter",
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "18px",
  };
  // CTA button. NOTE on the spec mismatch: the user's CSS dump has
  //   background: rgba(255, 255, 255, 0.00);
  // (transparent) paired with `color: #06243A` (dark navy) — that
  // would render as invisible dark text on a dark gradient card. The
  // accompanying screenshot clearly shows a SOLID YELLOW pill, and
  // the existing Banner.tsx Enquire CTA (Banner.tsx:293) is locked
  // to `#FFB83C` for exactly this token. Resolving the contradiction
  // in favour of the visible-screenshot version + Banner.tsx parity
  // keeps the two CTAs visually consistent on the page. The spec's
  // box-shadow layers (inset white-40% + amber drop + amber bloom)
  // are honored verbatim.
  //
  // 2026-09-03 — team request (round 1): restyle to a solid `#FFB83C`/navy
  // pill was tried, then REVERTED (round 2) — the ask was never the fill
  // color, it was the pulsing/glowing border used on price-watch.ai's
  // buy-now buttons (`.subsPlan { border: 2px solid #ffbc00; animation:
  // 1.5s infinite pulse-border; }`). Colour/background restored to the
  // original white/red pill; the pulsing amber border is added separately
  // via the `.pt-pulse-border` class (style.css) on the Btn below.
  // ROUND-1 ATTEMPT (preserved per repo rule "never delete old code"):
  //   const enquireCtaStyle: React.CSSProperties = {
  //     borderRadius: "999px",
  //     background: "#FFB83C",
  //     boxShadow:
  //       "0 0 0 1px rgba(255, 255, 255, 0.40) inset, 0 8px 24px -6px rgba(61, 39, 0, 0.80), 0 0 28px 0 rgba(61, 39, 0, 0.50)",
  //     color: "#06243A",
  //     fontFamily: "Inter",
  //     fontSize: "17px",
  //     fontWeight: 700,
  //     lineHeight: "normal",
  //     textAlign: "center",
  //   };
  // 2026-09-03 — swapped white/red pill for the GREEN CTA from the reference
  // screenshot (row 2, right button): white fill, green border, bold green
  // label, trailing green circular arrow bullet (added in the JSX below).
  // The old `boxShadow` is dropped — `.btn-highlighted`'s animated glow
  // (still applied via className) draws the outer glow and was already
  // overriding this static value at runtime (CSS animations win over
  // inline box-shadow), so it was dead weight. Glow colour retinted to
  // green via the `--btn-glow-color` custom property (default amber, see
  // style.css).
  // OLD (preserved per repo rule "never delete old code"):
  //   const enquireCtaStyle: React.CSSProperties = {
  //     borderRadius: "999px",
  //     background: "#fff",
  //     boxShadow:
  //       "0 0 0 1px rgba(255, 255, 255, 0.40) inset, 0 8px 24px -6px rgba(61, 39, 0, 0.80), 0 0 28px 0 rgba(61, 39, 0, 0.50)",
  //     color: "#ff0000",
  //     fontFamily: "Inter",
  //     fontSize: "17px",
  //     fontWeight: 700,
  //     lineHeight: "normal",
  //     textAlign: "center",
  //   };
  // 2026-09-03 (round 4) — `background` shorthand swapped for
  // `backgroundColor`: the shared `.btn-fill-hover` hover sweep (style.css)
  // adds a `background-image`, and a `background` SHORTHAND in an inline
  // style resets `background-image` to `none` — inline styles always win
  // over a stylesheet class, so the shorthand was silently killing the
  // sweep on this one button. `backgroundColor` only touches its own
  // sub-property, leaving `background-image` free for the class to set.
  // Also added: `--btn-fill-color` (the green the border/text already use)
  // and `--btn-fill-text` (flips the label to white once the sweep covers
  // it) — see style.css for the full contract.
  //
  // 2026-09-03 (round 5) — `color` REMOVED from this object for the exact
  // same reason `background` was: an inline style ALWAYS wins over a
  // stylesheet rule, pseudo-class or not, so `.btn-fill-hover-invert:hover
  // { color: var(--btn-fill-text) }` (style.css) could never have applied
  // while `color` lived here — the label stayed green forever, which
  // against the now-solid-green hover fill made the text disappear
  // entirely (user-reported bug, screenshot: icon and arrow visible, no
  // text). The idle green is now applied as the `text-[#16A34A]` Tailwind
  // class on the <Btn> below instead, which the hover rule (higher
  // specificity: class + pseudo) can legitimately override.
  // 2026-09-03 (round 6) — `fontSize` switched from a fixed `17px` to a
  // `clamp()` so the label shrinks on its own down to 320px viewports
  // instead of forcing the button (and the whole sticky card) wider than
  // its container. Fixed 17px + the two 28px icon chips + gap/padding left
  // only ~136px for "Download Free Sample" at 320px — nowhere near enough,
  // so the button's own text pushed past the card edge and off the right
  // side of the viewport (user-reported, screenshot at 320px). `clamp()`
  // still resolves to the exact `17px` from before everywhere the card has
  // room (tab-lg and up); it only steps down on narrow phones. Paired with
  // the `mob-lg:`/`mob-sm:` padding+gap trims and `w-full` below so the
  // button can't overflow its card at any width in between.
  const enquireCtaStyle: React.CSSProperties = {
    borderRadius: "999px",
    backgroundColor: "#fff",
    // border: "1.5px solid #16A34A",
    border: "1px solid #ff0000",
    fontFamily: "Inter",
    fontSize: "clamp(13px, 4.2vw, 17px)",
    fontWeight: 700,
    lineHeight: "normal",
    textAlign: "center",
    // ["--btn-glow-color" as string]: "22, 163, 74",
    // ["--btn-fill-color" as string]: "#16A34A",
    // ["--btn-fill-text" as string]: "#fff",
    ["--btn-glow-color" as string]: "255, 0, 0",
    // ["--btn-fill-color" as string]: "#ff0000",
    // ["--btn-fill-text" as string]: "#fff",
  };

  return (
    // Sticky right column: pre-existing behavior — pins the right column
    // to the top of the viewport while the long left-side description
    // scrolls past it. Offset reverted from `top-[140px]` back to
    // `top-0` (2026-05-12) when the lg+ sticky-banner orchestration was
    // removed — the 140px was a clearance for the banner pin, which no
    // longer exists.
    <div className="main-swiper space-y-8 sticky top-0">
      {/* ──────────────────────────────────────────────────────────────
          "Enquire for the latest <product> price" CTA card (2026-05-12)
          ──────────────────────────────────────────────────────────────
          Sits ABOVE the Our Clients block (per design handoff). Always
          renders on this route: `isRightSectionOnDisplay` upstream in
          PriceCarousel is now hardcoded `true` (2026-05-12 — see the
          comment on that const), so the sticky right column always
          mounts regardless of whether clientLogos/testimonials are
          present, and therefore this card always renders too. The
          clients/testimonials blocks below keep their own `.length > 0`
          gates, so only this card is the always-on element. The CTA
          href degrades to "#" when `url` is missing, matching the same
          defensive contract Banner.tsx uses. */}
      <div style={enquireCardStyle} className="p-5 md:p-6 flex flex-col gap-3">
        {/* Top pill badge — self-start so the badge hugs its own
            content width (doesn't stretch to fill the card). */}
        {/* <span
          style={enquireBadgeStyle}
          className="self-start inline-flex items-center px-3 py-1"
        >
          LATEST PRICE TRENDS &middot; EXPERT MARKET ANALYSIS
        </span> */}

        {/* Heading. Rendered as <h4> to keep below the page's H1 (in
            Banner) and the H2s in the analytics description — avoids
            heading-level inversion in the document outline. The
            product name comes from the same context source the Banner
            uses, so the two surfaces always agree. Falls back to an
            empty string (no "undefined" leak) if productName is null. */}
        {/* <h4 style={enquireHeadingStyle}>
          Need latest {productName ?? ""} prices?
        </h4> */}
        {/* 2026-07-24: rendered as <p> (was <h3>) per stakeholder ask — this
            CTA is a call-to-action label, not a document-outline heading.
            OLD (preserved per repo rule "never delete old code"):
              <h3 style={enquireHeadingStyle}>
                {needLatestText || "Need latest"} {productName ?? ""}{" "}
                {priceText || "prices"}?
              </h3> */}
        <p style={enquireHeadingStyle}>
          {needLatestText || "Need latest"} {productName ?? ""}{" "}
          {priceText || "prices"}?
        </p>

        {/* Static description copy — matches the design handoff
            verbatim. No i18n in this codebase, so the string lives
            inline (same approach as Banner.tsx's CTA label). */}
        <p style={enquireDescriptionStyle}>
          {priceInsights ||
            `Get real-time price assessments, periodic trends, forecasts and price driver insights across key global markets.`}
        </p>

        {/* CTA — uses the same pricerequest deep-link as Banner.tsx
            and ProcurementBasement so all three CTAs on the page route
            to the same destination. `mt-1` gives a touch of breathing
            room above the button without breaking the card's overall
            vertical rhythm. */}
        {/* 2026-09-03 (round 1) — `.pt-pulse-border` (style.css) added a
            pulsing amber ring without touching this button's existing
            fill/text colour. RETIRED round 2 same day — team review
            called it "near invisible"; swapped for the unified
            `.btn-highlighted` glow (style.css) used on every
            Request-Sample CTA site-wide.
            OLD (preserved per repo rule "never delete old code"):
              className="pt-pulse-border inline-flex items-center justify-center gap-2 px-5 py-3 mt-1 whitespace-nowrap" */}
        {/* 2026-09-03 (round 6) — 320px overflow fix: `whitespace-nowrap`
            dropped (the label can wrap to a second line under the icon row
            instead of forcing the button wider than its card) and `w-full`
            added so the button's own box can never exceed the card's
            content width in the first place — previously it was shrink-
            to-fit (`inline-flex`, no width class), so on narrow phones the
            unbreakable one-line label pushed the whole button past the
            card edge and off the right side of the viewport. `gap-2 px-5`
            step down to `gap-1.5 px-3` at `mob-lg` (≤576px) and further to
            `px-2` at `mob-sm` (≤320px) — see the matching icon-chip
            shrink below and the `fontSize: clamp(...)` in
            `enquireCtaStyle` above; all three trims target the same
            320px failure. */}
        {/* 2026-09-03 (round 7) — Enquire CTA accent swapped green
            (`#16A34A`) → red (matches the Ext links accent swap on the
            same day, see ExtLinks.tsx round 4). `--btn-fill-color` /
            `--btn-fill-text` are commented out (not repointed to a red
            fill) and `btn-fill-hover`/`btn-fill-hover-invert` dropped
            from the className, so this button now renders a flat red
            outline/text with the `.btn-highlighted` glow only — no
            hover-fill sweep, unlike every other red/amber CTA in this
            repo. That's intentional for this instance, not an
            oversight. OLD (preserved per repo rule "never delete old
            code"):
              style: --btn-glow-color: 22, 163, 74; --btn-fill-color: #16A34A; --btn-fill-text: #fff
              className="btn-highlighted overflow-hidden btn-fill-hover btn-fill-hover-invert text-[#16A34A] inline-flex items-center justify-center text-center gap-2 mob-lg:gap-1.5 px-5 mob-lg:px-3 mob-sm:px-2 py-3 mt-1 w-full" */}
        {/* 2026-09-08 — user request: drop the pulsing/blinking glow border
            on the price-trend RD page's "Enquire" CTA (same ask as the
            mobile BannerEnquireStrip). `.btn-highlighted` was the ONLY
            thing driving the blink (style.css keyframe animation) — the
            flat red outline/text/fill from round 7 above is untouched.
            OLD (preserved per repo rule "never delete old code"):
              className="btn-highlighted overflow-hidden text-red-500 inline-flex items-center justify-center text-center gap-2 mob-lg:gap-1.5 px-5 mob-lg:px-3 mob-sm:px-2 py-3 mt-1 w-full" */}
        {/* 2026-09-08 — `overflow-hidden` dropped: it was only ever needed to
            clip `.btn-fill-hover`'s sweep pseudo-element, which round 7 above
            already removed from this button (flat outline, no hover-fill).
            Left in place it was DEAD WEIGHT that also happened to be clipping
            the pill's own 1px `border` — `overflow: hidden` on a fully-round
            (`border-radius: 999px`) box makes the browser compute its own
            clip curve independently of the border-paint curve, and on this
            button's flex-derived (non-round-number) height the two curves
            didn't quite agree, so the bottom edge's hairline got shaved off
            (visible: solid border on top/sides, faint-to-missing on the
            bottom straight edge). Removing the class removes the competing
            clip path — the border now paints as one continuous 1px ring.
            OLD (preserved per repo rule "never delete old code"):
              className="overflow-hidden text-red-500 inline-flex items-center justify-center text-center gap-2 mob-lg:gap-1.5 px-5 mob-lg:px-3 mob-sm:px-2 py-3 mt-1 w-full" */}
        <Btn
          type="button"
          onClick={() => setIsPriceRequestOpen(true)}
          pressScale={0.97}
          style={enquireCtaStyle}
          className="text-red-500 inline-flex items-center justify-center text-center gap-2 mob-lg:gap-1.5 px-5 mob-lg:px-3 mob-sm:px-2 py-3 mt-1 w-full"
        >
          {/* 2026-09-03 (round 4) — the icon itself is a green document
              glyph; once `.btn-fill-hover` sweeps a SOLID GREEN fill
              across the button on hover, the green-on-green icon nearly
              vanished (user-reported bug, screenshot). Wrapping it in a
              small permanent white chip guarantees contrast in both the
              idle (white button) and hovered (green-filled) states,
              matching the icon-tile treatment BannerCta.tsx already uses
              for its own leading icon. */}
          <span
            className="flex items-center justify-center w-7 h-7 mob-lg:w-6 mob-lg:h-6 rounded-full bg-white shrink-0"
            aria-hidden="true"
          >
            {/* W3C: ImageComp wraps the <img> in a <div>, invalid inside this
                <span> (and the <button> around it). Plain next/image emits a
                bare <img>; same 20px width / contain fit as before.
                OLD (preserved per repo rule "never delete old code"):
                  <ImageComp
                    src={"/price-trends/excel_download_green.webp"}
                    alt="Excel download"
                    width={50}
                    height={50}
                    customClassName="w-[20px]"
                    defaultImageClassName = "object-contain w-full h-full"
                  /> */}
            <Image
              src={"/price-trends/excel_download_green.webp"}
              alt="Excel download"
              width={50}
              height={50}
              className="w-[20px] h-auto object-contain"
            />
          </span>
          {/* {unlockPriceInsightsNowText || "Unlock Price Insights Now"} */}
          {unlockPriceInsightsNowText || "Download Free Sample"}
          {/* Inline arrow glyph — kept inline (raw SVG, currentColor)
              to match Banner.tsx's CTA and avoid pulling in another
              icon dep for a single glyph. */}
          {/* <svg
            width="16"
            height="16"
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
          </svg> */}
          {/* 2026-09-03 — trailing circular arrow bullet, matching the green
              CTA reference (row 2, right button): solid green circle, white
              chevron. Replaces the plain-text-only trailing edge above.
              RETIRED round 7 (same day) alongside the green→red accent
              swap above — a solid green bullet no longer matched the
              button's new red accent, and no red replacement was
              requested, so the trailing bullet is dropped rather than
              recoloured. Preserved per repo rule "never delete old
              code". */}
          {/* <span
            className="flex items-center justify-center w-7 h-7 mob-lg:w-6 mob-lg:h-6 rounded-full bg-[#16A34A] text-white shrink-0"
            aria-hidden="true"
          >
            <ArrowRight size={16} />
          </span> */}
        </Btn>
      </div>

      {/* ──────────────────────────────────────────────────────────────
          "Download Free Sample" popup — 2026-08-25
          ──────────────────────────────────────────────────────────────
          Swapped from PriceRequestModal to the new EMR-parity PopupModalV2.
          Same trigger (`isPriceRequestOpen`), same close handler, and the same
          API contract the old modal used: endpoint "requestpt" with the product
          id sent as `ProductId`, and resourceName / resourceCategory driving the
          hidden Freshworks CRM fields — so no lead-routing behaviour changes.

          ORIGINAL (preserved per repo rule "never delete old code" — restore by
          re-enabling this block and removing the <PopupModalV2/> below; the
          PriceRequestModal import above is deliberately left in place):
            {isPriceRequestOpen && (
              <PriceRequestModal
                id={id ?? 0}
                productName={productName ?? ""}
                slug={url ?? ""}
                seoData={
                  seoData as Parameters<typeof PriceRequestModal>[0]["seoData"]
                }
                langCode={langCode ?? undefined}
                staticWords={staticWords ?? undefined}
                onClose={closePriceRequest}
              />
            )}
      */}
      <PopupModalV2
        isOpen={isPriceRequestOpen}
        onClose={closePriceRequest}
        // 2026-08-25 — heading is built from TWO parts: the product name and a
        // trailing suffix. Price trend has no suffix field in its API payload,
        // and the page's own heading convention is "<Product> Price Trends", so
        // it is supplied literally here.
        //   OLD: config={downloadFreeSampleConfig(productName ?? "")}
        config={downloadFreeSampleConfig(productName ?? "", "Price Trends")}
        apiEndPoint="requestpt"
        ProductId={String(id ?? "")}
        resourceName={productName ?? ""}
        resourceCategory="Price Trend Product"
      />

      {/* "Latest Developments" card (2026-05-28) — RETIRED 2026-07-24.
          Moved OUT of the sticky right column and INTO the left analytical-
          description column as <LatestDevelopmentInline /> (see PriceCarousel's
          left section above), rendered between the `pt_table_data` and
          `AnalyticsDescription` API params. New UI (no card box, larger purple
          heading, inline View More/View Less — no modal). Preserved (commented)
          per repo rule "never delete old code" — restore this line + the
          `LatestDevelopments` import to bring the right-column card back.
            <LatestDevelopments /> */}

      {clientLogos && clientLogos.length > 0 && (
        <div
          style={style}
          className="bg-white h-fit border rounded-xl  p-2 md:p-4 border-gray-4"
        >
          <div className="flex items-center justify-between w-full mb-4">
            {/* <h3 className="text-2xl md:text-3xl  font-light text-white">
              Our Clients
            </h3> */}
            <p className="text-2xl md:text-3xl  font-light text-white font-heading">
              {ourClientsText || "Our Clients"}
            </p>
            {/* Custom Pagination */}
            <div className="w-[40%] sm:w-[50%] md:w-[45%] lg:w-[50%] 2xl:w-[60%]">
              <div className="custom-pagination-new flex items-center justify-end space-x-2 bg-new-bor rounded-full" />
            </div>
          </div>

          <Swiper
            spaceBetween={20}
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={2}
            className="w-full"
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 4,
              },
              1024: {
                slidesPerView: !fullWidth ? 5 : 2,
              },
              1280: {
                slidesPerView: !fullWidth ? 8 : 3,
              },
            }}
            pagination={{
              el: ".custom-pagination-new",
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} w-2.5 h-2.5 rounded-full transition-colors duration-300"></span>`;
              },
            }}
            navigation={false}
          >
            {/* Loop through client logos */}
            {clientLogos.map((logo, index) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center items-center min-h-[60px]">
                  <ImageComp
                    src={logo.Image as string}
                    alt={logo.Name ?? "No Image Available"}
                    width={163}
                    height={101}
                    // className="object-contain"
                    defaultClassName="flex justify-center items-center h-[60px]"
                    defaultImageClassName="w-full h-full object-contain"
                    customClassName="sepia saturate-[700%] hue-rotate-[235deg] brightness-[90%]"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {testimonials && testimonials.length > 0 && (
        <div className="bg-white h-fit border rounded-lg  p-2 md:p-4 border-gray-4">
          <Swiper
            spaceBetween={8}
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 1,
              },
              1024: {
                slidesPerView: !fullWidth ? 3 : 1,
              },
              1280: {
                slidesPerView: !fullWidth ? 3 : 1,
              },
            }}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{
              el: ".custom-pagination-new-caro-2",
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} w-2.5 h-2.5 rounded-full transition-colors duration-300"></span>`;
              },
            }}
            navigation={false}
            className="w-full"
          >
            {/* Loop through the paragraph content */}

            {testimonials.map((content, index) => {
              const { Name, Content, Designation } = content;
              return (
                <SwiperSlide key={index} className="relative">
                  <div
                    className="w-full h-full bg-cover bg-center rounded-lg"
                    style={{
                      backgroundImage: `url('/price-trend-products/quotation.webp')`,
                    }}
                  >
                    <div className="absolute inset-0 opacity-5"></div>{" "}
                    {/* Dark overlay */}
                    <div className="relative z-10 flex justify-center flex-col items-center w-full h-full lg:h-[350px] xl:h-[300px] ">
                      <p className="text-black-1 md:text-base leading-relaxed text-base p-4 text-center">
                        <span className="line-clamp-5 overflow-hidden">
                          {Content}
                        </span>
                      </p>
                      <span className="text-gray-6 text-sm leading-relaxed  text-center">
                        {Designation}
                      </span>
                      <span className="text-black-1 md:text-lg leading-relaxed text-base text-center">
                        {Name}
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <div className="flex items-center justify-center w-full mt-4">
            <div className="w-[40%] sm:w-[50%] md:w-[45%] lg:w-[50%] 2xl:w-[60%]">
              <div className="custom-pagination-new-caro-2 flex items-center justify-center space-x-2 rounded-full" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// =======sub comp===2 ==
// const PriceTable = () => {
//   return (
//     <div className="bg-white border border-gray-4 rounded-md w-full mt-5 md:mt-10">
//       <h3 className="text-xl font-medium px-4 py-3">Acetion Price Trend</h3>

//       <div className="overflow-x-auto">
//         <table className="min-w-[600px] w-full text-left border-collapse">
//           <thead>
//             <tr className="bg-gray-4 text-purple-2 text-sm md:text-base">
//               <th className="px-4 py-2 font-medium whitespace-nowrap">
//                 Product
//               </th>
//               <th className="px-4 py-2 font-medium whitespace-nowrap">
//                 Category
//               </th>
//               <th className="px-4 py-2 font-medium whitespace-nowrap">
//                 Region
//               </th>
//               <th className="px-4 py-2 font-medium whitespace-nowrap">Price</th>
//               <th className="px-4 py-2 font-medium whitespace-nowrap">
//                 Time Period
//               </th>
//             </tr>
//           </thead>
//           <tbody className="text-sm md:text-base text-gray-800">
//             <tr>
//               <td className="px-4 py-2 whitespace-nowrap">Acetion</td>
//               <td className="px-4 py-2 whitespace-nowrap">Chemicals</td>
//               <td className="px-4 py-2 whitespace-nowrap">China</td>
//               <td className="px-4 py-2 whitespace-nowrap">1183 USD/MT</td>
//               <td className="px-4 py-2 whitespace-nowrap">January 2024</td>
//             </tr>
//             <tr>
//               <td className="px-4 py-2 whitespace-nowrap">Acetion</td>
//               <td className="px-4 py-2 whitespace-nowrap">Chemicals</td>
//               <td className="px-4 py-2 whitespace-nowrap">China</td>
//               <td className="px-4 py-2 whitespace-nowrap">1183 USD/MT</td>
//               <td className="px-4 py-2 whitespace-nowrap">January 2024</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };
