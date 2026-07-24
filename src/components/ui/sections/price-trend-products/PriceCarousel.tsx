"use client";
import React from "react";
// import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import { pathForPriceTrendProduct } from "@/lib/price-trends/lang";
import ImageComp from "../../common/defaults/ImageComp";
// "Latest Developments" card (2026-05-28): new right-column block
// rendered between the dark Enquire CTA card and the Our Clients
// carousel. SSR-rendered, text-only, gates on `.length > 0` for empty-
// state — see component file header for the full CWV contract.
//
// 2026-07-24 REDESIGN — this right-column card is RETIRED on resource-center
// (removed from the right column below). The "Latest Development" block now
// lives INLINE in the left analytical-description column, injected at a
// `[latest_development]` shortcode via the new LatestDevelopmentInline
// component (see the description-split render block below). Import kept
// (commented) per repo rule "never delete old code" — restore it together with
// the right-column `<LatestDevelopments />` block to revert.
//   import LatestDevelopments from "./LatestDevelopments";
import LatestDevelopmentInline from "./LatestDevelopmentInline";
// `Link` (next/link) — required for the new "Enquire for the latest <product>
// price" CTA card (2026-05-12) inserted above the "Our Clients" block in the
// sticky right column. Uses the same pricerequest deep-link pattern as
// Banner.tsx so the CTA lands on /resource-center/{url}-price-trends/pricerequest.
// next/link gives us prefetch-on-hover for free with zero INP cost (no new
// click listener on our side — handled internally by the router).
import Link from "next/link";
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

// ─────────────────────────────────────────────────────────────────────────────
// "Latest Development" shortcode (2026-07-24) — SINGLE SOURCE OF TRUTH.
// ─────────────────────────────────────────────────────────────────────────────
// The API `AnalyticsDescription` HTML carries this token, wrapped in DOUBLE
// CURLY BRACES → `{{LATEST_DEVELOPMENT_PRICE_TREND}}`, to mark where the inline
// <LatestDevelopmentInline /> block should render. If the backend ever renames
// it, change ONLY this constant — the matching regex below is derived from it,
// so nothing else needs editing.
const LATEST_DEVELOPMENT_SHORTCODE = "LATEST_DEVELOPMENT_PRICE_TREND";

// Escape any regex-special chars in the token so the constant above can be
// ANYTHING (defensive — the current token is [A-Z_] only, but this keeps a
// future rename from silently breaking the pattern).
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Derived matcher for the SPECIFIC latest-development token: `{{ TOKEN }}`,
// case-insensitive, whitespace-tolerant, and also swallows a CMS-added
// `<p>…</p>` wrapper around it so no orphaned empty paragraph is left behind.
// Built once at module load from the constant above. Used on the EN route to
// find the injection point.
const SHORTCODE_RE = new RegExp(
  `<p>\\s*\\{\\{\\s*${escapeRegExp(LATEST_DEVELOPMENT_SHORTCODE)}\\s*\\}\\}\\s*<\\/p>` +
    `|\\{\\{\\s*${escapeRegExp(LATEST_DEVELOPMENT_SHORTCODE)}\\s*\\}\\}`,
  "i",
);

// GENERIC shortcode stripper — matches ANY `{{ … }}` token (not just the
// latest-development one), optionally wrapped in `<p>…</p>`. Used ONLY on
// non-English routes: the inline block is English-only, so on a localized page
// we remove EVERY `{{…}}` shortcode from the description (the latest-development
// one AND any other) so none can leak through as literal text. Global + case-
// insensitive; `[^}]*` keeps it from greedily spanning across separate tokens.
const ANY_SHORTCODE_RE_GLOBAL =
  /<p>\s*\{\{[^}]*\}\}\s*<\/p>|\{\{[^}]*\}\}/gi;

type Props = {
  description?: string | TrustedHTML;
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
const PriceCarousel = ({ description }: Props) => {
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

  const isLeftSectionOnDisplay = !!description;

  // Language of the rendering route (2026-07-24). EN page omits `langCode`
  // (→ undefined); the localized /{lang}/resource-center page passes a code.
  // The inline "Latest Development" block is ENGLISH-ONLY per stakeholder ask,
  // so we only inject it when this is the EN route.
  const { langCode } = usePriceTrendProduct();
  const isEnglishRoute = !langCode || langCode === "EN";

  const newDescription = wrapTagWithContainer(
    (!!description ? description : "") as string,
    "table",
  );

  // "Latest Development" inline injection (2026-07-24 redesign).
  //
  // The API `AnalyticsDescription` HTML will (once the backend ships it) carry
  // the `LATEST_DEVELOPMENT_SHORTCODE` token (see the module-level constant +
  // derived `SHORTCODE_RE` above) marking where the new Latest Development block
  // should render INSIDE the description flow (replacing the old right-column
  // card). We split the HTML on that shortcode and render:
  //   <div .price-trend-analytic-description = beforeHtml />
  //   <LatestDevelopmentInline />
  //   <div .price-trend-analytic-description = afterHtml />
  // so both HTML halves keep the existing style.css scope (h2/p/ul/table rules).
  // Only the FIRST occurrence is used as the injection point.
  //
  // GRACEFUL NO-OP: when the shortcode is absent (current prod state — backend
  // hasn't added it yet), `hasShortcode` is false and the description renders as
  // a single blob exactly as before. The inline component ALSO self-gates to
  // null on no news data, so a shortcode with an empty news list is harmless.
  //
  // ENGLISH-ONLY: on a localized route we never inject — and we STRIP EVERY
  // `{{…}}` shortcode (the latest-development one AND any other type) via the
  // generic global stripper, so no shortcode can render as literal text on a
  // localized page regardless of what the translated description contains.
  const shortcodeMatch = isEnglishRoute
    ? newDescription.match(SHORTCODE_RE)
    : null;
  const hasShortcode = !!shortcodeMatch;
  const beforeHtml = hasShortcode
    ? newDescription.slice(0, shortcodeMatch!.index)
    : isEnglishRoute
      ? newDescription
      : newDescription.replace(ANY_SHORTCODE_RE_GLOBAL, "");
  const afterHtml = hasShortcode
    ? newDescription.slice(shortcodeMatch!.index! + shortcodeMatch![0].length)
    : "";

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
      {!!description && (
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
            {/* 2026-07-24 REDESIGN — description split around the
                `[latest_development]` shortcode so the new Latest Development
                block renders INLINE here (replacing the old right-column card).
                When no shortcode is present (`hasShortcode` false), `beforeHtml`
                === the full `newDescription` and the after-div + inline block
                are skipped → identical to the pre-redesign single-blob render.

                OLD (preserved per repo rule "never delete old code") — single
                blob, no inline injection:
                  <div
                    className="price-trend-analytic-description"
                    dangerouslySetInnerHTML={{ __html: newDescription }}
                  /> */}
            <div
              className="price-trend-analytic-description"
              dangerouslySetInnerHTML={{ __html: beforeHtml }}
            />
            {hasShortcode ? <LatestDevelopmentInline /> : null}
            {hasShortcode && afterHtml ? (
              <div
                className="price-trend-analytic-description"
                dangerouslySetInnerHTML={{ __html: afterHtml }}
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
  const { clientLogos, testimonials, productName, url, staticWords, langCode } =
    usePriceTrendProduct();

  const needLatestText = staticWords?.need_latest || "Need latest";
  const priceText = staticWords?.prices || "price";
  const priceInsights =
    staticWords?.priceInsights ||
    "Get real-time price assessments, periodic trends, forecasts and price driver insights across key global markets.";
  const unlockPriceInsightsNowText = staticWords?.unlock_price_insights_now || "Unlock Price Insights Now";

  const ourClientsText = staticWords?.our_clients || "Our Clients";

  // Build the pricerequest deep-link the same way Banner.tsx and
  // ProcurementBasement do. Falls back to "#" when `url` is missing so the
  // markup stays valid in degraded states (same contract as Banner.tsx).
  //
  // ORIGINAL (EN-only — pointed at the English pricerequest page even on a
  // localized route):
  //   const enquireHref = url
  //     ? `/resource-center/${url}-price-trends/pricerequest`
  //     : "#";
  // Now: localize via the shared PT URL builder when a langCode is present; EN
  // is the default (un-prefixed). The "-price-trends" suffix is added by the
  // builder, so we pass the bare `url`.
  const enquireHref = url
    ? pathForPriceTrendProduct(url, langCode || "EN", "pricerequest")
    : "#";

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
  const enquireCtaStyle: React.CSSProperties = {
    borderRadius: "999px",
    background: "#FFB83C",
    boxShadow:
      "0 0 0 1px rgba(255, 255, 255, 0.40) inset, 0 8px 24px -6px rgba(61, 39, 0, 0.80), 0 0 28px 0 rgba(61, 39, 0, 0.50)",
    color: "#06243A",
    fontFamily: "Inter",
    fontSize: "14px",
    fontWeight: 700,
    lineHeight: "normal",
    textAlign: "center",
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
        <h3 style={enquireHeadingStyle}>
          {needLatestText || "Need latest"} {productName ?? ""}{" "}
          {priceText || "prices"}?
        </h3>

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
        <Link
          href={enquireHref}
          style={enquireCtaStyle}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 mt-1 whitespace-nowrap"
        >
          {unlockPriceInsightsNowText || "Unlock Price Insights Now"}
          {/* Inline arrow glyph — kept inline (raw SVG, currentColor)
              to match Banner.tsx's CTA and avoid pulling in another
              icon dep for a single glyph. */}
          <svg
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
          </svg>
        </Link>
      </div>

      {/* "Latest Developments" card (2026-05-28) — RETIRED 2026-07-24.
          Moved OUT of the sticky right column and INTO the left analytical-
          description column, injected inline at the `[latest_development]`
          shortcode via <LatestDevelopmentInline /> (see PriceCarousel's left
          section above). New UI (no card box, larger purple heading, inline
          View More/View Less — no modal). Preserved (commented) per repo rule
          "never delete old code" — restore this line + the `LatestDevelopments`
          import to bring the right-column card back.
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
