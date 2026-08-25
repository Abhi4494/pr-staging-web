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

/**
 * "Download Free Sample" — the resource-center / price-trend product CTA.
 * `title` is per-page (the product name), so this is a factory, not a constant.
 */
export function downloadFreeSampleConfig(
  productName: string,
): PopupFormV2Config {
  return {
    formIdPrefix: "download-free-sample",
    headerIcon: PdfDownloadBadge,
    headerGradient: V2_HEADER_GRADIENT,
    // Falls back to a generic label so an empty product name never renders a
    // blank header line.
    title: productName?.trim() || "Download Free Sample",
    subtitle: "Download Free Sample",
    queryTypePrefix: "Download Free Sample",
    submitText: "Submit",
    secureNote: "Your data is secure and never sold or shared.",
  };
}
