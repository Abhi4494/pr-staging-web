// ─────────────────────────────────────────────────────────────────────────────
// PopupFormV2 config presets — 2026-08-25
//
// One preset per popup VARIANT. Keeping them here (rather than inline at the
// call-site) means the four popups share one LAYOUT simply by pointing each at
// a preset from this file — which is the whole point of the EMR-parity ask.
//
// 2026-08-26 — they share the layout, NOT the colour: each preset now carries
// the accent gradient its popup had before the v2 migration (see the GRADIENTS
// block below), applied to both the header bar and the submit button.
//
// Colour policy: brand values resolve to EXISTING design tokens from
// src/app/globals.css. No invented colours — the only literal hexes are the
// three legacy gradients, carried over verbatim from the pre-v2 configs.
//   --dark-purple-2 #1E0143 · --purple-2 #5000b8 · --purple-1 #7847dc
// ─────────────────────────────────────────────────────────────────────────────

// 2026-08-25 — the three migrated popups used to carry their own lucide
// glyph in the header (Sparkles / ChartColumn / ShoppingCart). Dropped on
// feedback: they read as generic AI-template icons. All four presets now show
// the same PdfDownloadBadge below, which is what makes the family look like
// one product. Import commented rather than deleted, per repo rule.
// import { ChartColumn, ShoppingCart, Sparkles } from "lucide-react";
import type { PopupFormV2Config } from "./PopupFormV2";

// ─────────────────────────────────────────────────────────────────────────────
// GRADIENTS — 2026-08-26
//
// The v2 migration had flattened all four popups onto ONE shared gradient. That
// is reverted here on user feedback: each popup keeps the accent it had before
// the migration, so a returning visitor still recognises "Ask Our Analyst" by
// its colour. The gradient is now used TWICE per popup — the header bar AND the
// submit button — which is how the pre-v2 popups looked (../PopupForm.tsx put
// `accentGradient` on both the icon halo and the Send button).
//
// The three legacy values below are copied VERBATIM from the commented-out
// configs in ../RequestCustomisation.tsx, ../AskOurAnalyst.tsx and
// ../InquiryBeforeBuying.tsx — the literal hexes, not token approximations,
// because those popups shipped with exactly these colours.
// ─────────────────────────────────────────────────────────────────────────────

/** "Request Customisation" — blue → purple. From ../RequestCustomisation.tsx. */
export const V2_REQUEST_CUSTOMISATION_GRADIENT =
  "linear-gradient(135deg, #2B7FFF 0%, #9810FA 100%)";

/** "Ask Our Analyst" — indigo → purple → pink. From ../AskOurAnalyst.tsx. */
export const V2_ASK_ANALYST_GRADIENT =
  "linear-gradient(135deg, #615FFF 0%, #AD46FF 50%, #F6339A 100%)";

/** "Inquiry Before Buying" — purple → indigo. From ../InquiryBeforeBuying.tsx. */
export const V2_INQUIRY_GRADIENT =
  "linear-gradient(135deg, #AD46FF 0%, #8E51FF 50%, #615FFF 100%)";

// Request Sample / Download Free Sample is the one variant with NO pre-v2
// popup to inherit from (its CTAs used to navigate to a full page), so its
// theme is built from the Procurement Resource brand palette instead — deep
// brand purple, the same family as the site header and the primary #6B46C1.
// Raw var() references so a token change propagates automatically.
//   --dark-purple-2 #1E0143 · --purple-2 #5000b8 · --purple-1 #7847dc
//   --purple-3 #5e49ec
//
// OLD (pre-2026-08-26, when this was the SHARED gradient for all four popups;
// preserved per repo rule "never delete old code"):
//   export const V2_HEADER_GRADIENT =
//     "linear-gradient(90deg, var(--dark-purple-2) 0%, var(--purple-2) 55%, var(--purple-1) 100%)";
export const V2_HEADER_GRADIENT =
  "linear-gradient(135deg, var(--dark-purple-2) 0%, var(--purple-2) 55%, var(--purple-1) 100%)";

// Button variant of the brand gradient: starts where the header's mid-stop is
// so the CTA reads brighter than the bar above it, which is what the three
// legacy popups did naturally (their buttons ran the same ramp at 90deg).
export const V2_SUBMIT_GRADIENT =
  "linear-gradient(135deg, var(--purple-2) 0%, var(--purple-1) 55%, var(--purple-3) 100%)";

// PDF badge shown at the left of the header bar (EMR uses the same motif for a
// "Download Free Sample" CTA: a white sheet with a red PDF label + a down
// arrow). Inline SVG rather than a file so it needs no network request and
// inherits crisp rendering at any DPR.
export const PdfDownloadBadge = (
  <svg
    width="34"
    height="38"
    viewBox="0 0 34 38"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    {/* Sheet with a folded top-right corner */}
    <path
      d="M3 3.5A2.5 2.5 0 0 1 5.5 1h14L31 12.5v22a2.5 2.5 0 0 1-2.5 2.5h-23A2.5 2.5 0 0 1 3 34.5v-31Z"
      fill="#ffffff"
    />
    <path d="M19.5 1 31 12.5h-9a2.5 2.5 0 0 1-2.5-2.5V1Z" fill="#e6e6e6" />
    {/* Red "PDF" label block */}
    <rect x="1" y="16" width="22" height="12" rx="2.5" fill="#d90000" />
    <text
      x="12"
      y="24.8"
      textAnchor="middle"
      fontSize="8"
      fontWeight="700"
      fontFamily="Inter, Arial, sans-serif"
      fill="#ffffff"
    >
      PDF
    </text>
    {/* Download arrow on the sheet's lower-right */}
    <path
      d="M26 24v6m0 0-2.6-2.6M26 30l2.6-2.6"
      stroke="#d90000"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Excel badge — 2026-08-26.
//
// Price-trend popups deliver a SPREADSHEET sample, not a PDF, so the header
// badge on those popups is swapped for this one (user feedback). It is the same
// motif as the green Excel glyph already on the Enquire card in
// ../../../sections/price-trend-products/PriceCarousel.tsx
// (/price-trends/excel_download_green.webp) — that file is only ~20px wide in
// its own CTA and would look soft blown up to badge size, so this is an inline
// SVG built to the SAME 34x38 box as `PdfDownloadBadge` above. Keeping the box
// identical means the height-keyed tiers in globals.css (`.pv-icon > svg`, which
// shrink the badge on short viewports) keep working untouched.
export const ExcelDownloadBadge = (
  <svg
    width="34"
    height="38"
    viewBox="0 0 34 38"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    {/* Sheet with a folded top-right corner — identical geometry to the PDF
        badge so the two read as one family. */}
    <path
      d="M3 3.5A2.5 2.5 0 0 1 5.5 1h14L31 12.5v22a2.5 2.5 0 0 1-2.5 2.5h-23A2.5 2.5 0 0 1 3 34.5v-31Z"
      fill="#ffffff"
    />
    <path d="M19.5 1 31 12.5h-9a2.5 2.5 0 0 1-2.5-2.5V1Z" fill="#e6e6e6" />
    {/* Green "XLS" label block — Excel brand green (#107C41), the same family
        as the Enquire card's green glyph. */}
    <rect x="1" y="16" width="22" height="12" rx="2.5" fill="#107c41" />
    <text
      x="12"
      y="24.8"
      textAnchor="middle"
      fontSize="8"
      fontWeight="700"
      fontFamily="Inter, Arial, sans-serif"
      fill="#ffffff"
    >
      XLS
    </text>
    {/* Download arrow on the sheet's lower-right */}
    <path
      d="M26 24v6m0 0-2.6-2.6M26 30l2.6-2.6"
      stroke="#107c41"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Trust line under the submit button. Identical on every variant — declared
// once so a copy change lands on all four popups at the same time.
const V2_SECURE_NOTE = "Your data is secure and never sold or shared.";

const submitButtonText = "Send Request";
// ─────────────────────────────────────────────────────────────────────────────
// 2026-08-25 — HEADING = NAME + TRAILING SUFFIX (two separate inputs).
//
// Every preset below is a factory taking the SAME two arguments:
//   productName — the report / product name on its own ("Sugar").
//   titleSuffix — the trailing words that turn it into the page's own heading
//                 ("Price Trends" → "Sugar Price Trends", or the PCR API's
//                 `HeadingForProductionCost` → "Sugar Production Cost Report").
//
// They are kept APART rather than pre-joined by the caller so the popup header
// can render them independently later (different weight, wrap point, …) without
// every call site having to change again.
//
// The suffix is dropped whenever `productName` is blank: the title then falls
// back to the popup's own label, and "Request Customisation Price Trends" would
// be nonsense.
// ─────────────────────────────────────────────────────────────────────────────
function buildV2Config(
  base: Omit<PopupFormV2Config, "title" | "titleSuffix">,
  /** Label used when no product/report name is available. */
  fallbackTitle: string,
  productName?: string,
  titleSuffix?: string,
): PopupFormV2Config {
  const name = productName?.trim() || "";
  return {
    ...base,
    title: name || fallbackTitle,
    titleSuffix: name ? titleSuffix?.trim() || "" : "",
  };
}

/**
 * "Download Free Sample" — the resource-center / price-trend product CTA.
 *
 * OLD SIGNATURE (pre-2026-08-25, preserved per repo rule "never delete old
 * code"): `downloadFreeSampleConfig(productName)` — single argument, no suffix.
 * The new second argument is optional, so existing call sites still compile.
 */
export function downloadFreeSampleConfig(
  productName: string,
  titleSuffix?: string,
): PopupFormV2Config {
  return buildV2Config(
    {
      formIdPrefix: "download-free-sample",
      // 2026-08-26 — price-trend popups hand over a SPREADSHEET sample, so the
      // header badge is the Excel one, matching the green Excel glyph on the
      // Enquire card in PriceCarousel. This preset is used ONLY by the two
      // price-trend surfaces (PriceCarousel + BannerEnquireStrip), so the swap
      // does not touch the MCR/PCR banner popups — those go through
      // `requestSampleConfigV2` below and keep the PDF badge.
      // OLD (preserved per repo rule "never delete old code"):
      //   headerIcon: PdfDownloadBadge,
      headerIcon: ExcelDownloadBadge,
      // headerGradient: V2_HEADER_GRADIENT,
      // submitGradient: V2_SUBMIT_GRADIENT,
      headerGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      submitGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      subtitle: "Download Free Sample",
      queryTypePrefix: "Download Free Sample",
      showDesignation: true, // 2026-11-05
      submitText: submitButtonText,
      secureNote: V2_SECURE_NOTE,
    },
    "Download Free Sample",
    productName,
    titleSuffix,
  );
}

/**
 * "Download Free Sample", opened from an RD-page BANNER CTA — 2026-08-25.
 *
 * Visually identical to `downloadFreeSampleConfig` above (same badge, gradient,
 * subtitle), but it carries the Freshworks identity of the request-sample PAGE
 * the CTA used to navigate to.
 *
 * WHY: these CTAs stopped navigating and now open this popup. Per user spec
 * ("all freshworks inputs will be same, no changes") the CRM must not be able
 * to tell the difference — so the form id and `cf_query_type` are passed in
 * verbatim from the page's own <FormProviderV2 additionalData> instead of being
 * derived. The other two FW inputs already match without an override:
 * `cf_report_name` = resourceName and `cf_report_segment` = resourceCategory,
 * which the provider passes exactly as the page does.
 *
 * @param crm.formId    Page value of `additionalData.formId` — PopupFormV2
 *                      appends "-v2" just like FormV2 does.
 * @param crm.queryType Page value of `additionalData.queryType`, in full.
 */
export function requestSampleConfigV2(
  productName: string,
  titleSuffix: string | undefined,
  crm: { formId: string; queryType: string },
): PopupFormV2Config {
  return buildV2Config(
    {
      // Kept for the fallback path only — `formId` below overrides it.
      formIdPrefix: "download-free-sample",
      // 2026-10-16 — "-popup" marks the id as the banner popup's copy of the
      // page form. OLD: formId: crm.formId,
      formId: `${crm.formId}-popup`,
      headerIcon: PdfDownloadBadge,
      // headerGradient: V2_HEADER_GRADIENT,
      // submitGradient: V2_SUBMIT_GRADIENT,
      headerGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      submitGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      subtitle: "Download Free Sample",
      // Kept for the fallback path only — `queryType` below overrides it.
      queryTypePrefix: "Download Free Sample",
      queryType: crm.queryType,
      showDesignation: true, // 2026-11-05
      submitText: submitButtonText,
      secureNote: V2_SECURE_NOTE,
    },
    "Download Free Sample",
    productName,
    titleSuffix,
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// The three legacy popups, restated as v2 presets (2026-08-25).
//
// `formIdPrefix` and `queryTypePrefix` are carried over VERBATIM from the old
// ../RequestCustomisation.tsx / ../AskOurAnalyst.tsx / ../InquiryBeforeBuying.tsx
// configs — those two strings reach Freshworks (the DOM scrape keys off the form
// id, and `cf_query_type` is written straight from the prefix), so changing
// either would silently re-label existing leads.
//
// What DOES change is the presentation: the per-popup gradient is replaced by the
// shared V2 gradient and the title becomes the report/product name, with the old
// title demoted to the subtitle line — that is what makes all four popups look
// like one family. The original gradients live on in the legacy config files.
// ─────────────────────────────────────────────────────────────────────────────

/** "Request Customisation" — MCR / PCR detail pages. */
export function requestCustomisationConfigV2(
  productName?: string,
  titleSuffix?: string,
): PopupFormV2Config {
  return buildV2Config(
    {
      formIdPrefix: "request-customization",
      // OLD (preserved per repo rule "never delete old code"):
      //   headerIcon: <Sparkles className="text-white" size={26} />,
      headerIcon: PdfDownloadBadge,
      // 2026-08-26 — back to this popup's own pre-v2 accent (header + button).
      // OLD: headerGradient: V2_HEADER_GRADIENT,
      headerGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      submitGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      subtitle: "Request Customization", // was: "Request Customisation"
      queryTypePrefix: "Request Customisation",
      showDesignation: true, // 2026-11-05
      submitText: submitButtonText,
      secureNote: V2_SECURE_NOTE,
    },
    "Request Customisation",
    productName,
    titleSuffix,
  );
}

/** "Ask Our Analyst" — MCR / PCR detail pages. */
export function askOurAnalystConfigV2(
  productName?: string,
  titleSuffix?: string,
): PopupFormV2Config {
  return buildV2Config(
    {
      formIdPrefix: "ask-an-analyst",
      // OLD (preserved per repo rule "never delete old code"):
      //   headerIcon: <ChartColumn className="text-white" size={26} />,
      headerIcon: PdfDownloadBadge,
      // 2026-08-26 — back to this popup's own pre-v2 accent (header + button).
      // OLD: headerGradient: V2_HEADER_GRADIENT,
      // headerGradient: V2_ASK_ANALYST_GRADIENT,
      // submitGradient: V2_ASK_ANALYST_GRADIENT,
      headerGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      submitGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      subtitle: "Ask Our Analyst",
      queryTypePrefix: "Ask Our Analyst",
      showDesignation: true, // 2026-11-05
      submitText: submitButtonText,
      secureNote: V2_SECURE_NOTE,
    },
    "Ask Our Analyst",
    productName,
    titleSuffix,
  );
}

/** "Inquiry Before Buying" — MCR / PCR detail pages. */
export function inquiryBeforeBuyingConfigV2(
  productName?: string,
  titleSuffix?: string,
): PopupFormV2Config {
  return buildV2Config(
    {
      formIdPrefix: "inquiry-before-buying",
      // OLD (preserved per repo rule "never delete old code"):
      //   headerIcon: <ShoppingCart className="text-white" size={26} />,
      headerIcon: PdfDownloadBadge,
      // 2026-08-26 — back to this popup's own pre-v2 accent (header + button).
      // OLD: headerGradient: V2_HEADER_GRADIENT,
      // headerGradient: V2_INQUIRY_GRADIENT,
      // submitGradient: V2_INQUIRY_GRADIENT,
      headerGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      submitGradient: V2_REQUEST_CUSTOMISATION_GRADIENT,
      subtitle: "Inquiry Before Buying",
      queryTypePrefix: "Inquiry Before Buying",
      showDesignation: true, // 2026-11-05
      submitText: submitButtonText,
      secureNote: V2_SECURE_NOTE,
    },
    "Inquiry Before Buying",
    productName,
    titleSuffix,
  );
}
