// ─────────────────────────────────────────────────────────────────────────────
// PopupFormV2 config presets — 2026-08-25
//
// One preset per popup VARIANT. Keeping them here (rather than inline at the
// call-site) means the four popups can be made visually identical simply by
// pointing each at a preset from this file — which is the whole point of the
// EMR-parity ask.
//
// Colour policy: every value below resolves to an EXISTING design token from
// src/app/globals.css. No invented colours.
//   --dark-purple-2 #1E0143 · --purple-2 #5000b8 · --purple-1 #7847dc
//   --blue-1 #0029ff  (the submit button; matches EMR's blue almost exactly)
// ─────────────────────────────────────────────────────────────────────────────

// 2026-08-25 — the three migrated popups used to carry their own lucide
// glyph in the header (Sparkles / ChartColumn / ShoppingCart). Dropped on
// feedback: they read as generic AI-template icons. All four presets now show
// the same PdfDownloadBadge below, which is what makes the family look like
// one product. Import commented rather than deleted, per repo rule.
// import { ChartColumn, ShoppingCart, Sparkles } from "lucide-react";
import type { PopupFormV2Config } from "./PopupFormV2";

// Shared header gradient: deep indigo → purple, left to right. Matches the EMR
// modal's header treatment while staying inside the Procurement Resource
// palette. Raw CSS var() references so a token change propagates automatically.
export const V2_HEADER_GRADIENT =
  "linear-gradient(90deg, var(--dark-purple-2) 0%, var(--purple-2) 55%, var(--purple-1) 100%)";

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

// Trust line under the submit button. Identical on every variant — declared
// once so a copy change lands on all four popups at the same time.
const V2_SECURE_NOTE = "Your data is secure and never sold or shared.";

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
      headerIcon: PdfDownloadBadge,
      headerGradient: V2_HEADER_GRADIENT,
      subtitle: "Download Free Sample",
      queryTypePrefix: "Download Free Sample",
      submitText: "Submit",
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
      formId: crm.formId,
      headerIcon: PdfDownloadBadge,
      headerGradient: V2_HEADER_GRADIENT,
      subtitle: "Download Free Sample",
      // Kept for the fallback path only — `queryType` below overrides it.
      queryTypePrefix: "Download Free Sample",
      queryType: crm.queryType,
      submitText: "Submit",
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
      headerGradient: V2_HEADER_GRADIENT,
      subtitle: "Request Customisation",
      queryTypePrefix: "Request Customisation",
      submitText: "Submit",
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
      headerGradient: V2_HEADER_GRADIENT,
      subtitle: "Ask Our Analyst",
      queryTypePrefix: "Ask Our Analyst",
      submitText: "Submit",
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
      headerGradient: V2_HEADER_GRADIENT,
      subtitle: "Inquiry Before Buying",
      queryTypePrefix: "Inquiry Before Buying",
      submitText: "Submit",
      secureNote: V2_SECURE_NOTE,
    },
    "Inquiry Before Buying",
    productName,
    titleSuffix,
  );
}
