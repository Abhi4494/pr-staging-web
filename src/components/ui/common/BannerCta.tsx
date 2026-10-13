"use client";

// 2026-08-25 — the CTA no longer navigates when a page wires the in-banner
// popup: <BannerSampleTrigger/> renders the SAME `<Link href>` but intercepts a
// plain left click and opens the request-sample popup instead. With no
// BannerSamplePopupProvider above it, it falls through to the plain link — so
// this file's behaviour is unchanged for any caller that doesn't opt in.
// OLD (preserved per repo rule "never delete old code"):
//   import Link from "next/link";
import { BannerSampleTrigger } from "./BannerSamplePopup";
import { useLangCode } from "@/providers/LangCodeProvider";
import { ArrowRight } from "lucide-react";

// In-banner CTA designed to live INSIDE an RD-page banner, beneath the
// banner image in the right column. Visual treatment is richer than a
// plain pill — borrows the icon + label + arrow + caption layout from
// the reference design shared 2026-05-27:
//
//   ┌────────────────────────────────────┐
//   │ [icon-tile]  LABEL TEXT       →    │
//   └────────────────────────────────────┘
//      Trusted by 200+ Manufacturers
//
// Colour tokens match the site's existing yellow Request-Sample pill
// (`#FFB83C` / `#FF9800` / dark `#06243A` text) — used on the PCR
// report (cost-analysis) banner and the price-trends Enquire pill — so
// the three banner families read consistently.
//
// Width contract: the consumer pairs `w-full` on the wrapper with
// `min-w-[250px]` on the parent flex-col column to align the CTA's
// left/right edges with the banner image above. The caption inherits
// the same wrapper width so its left edge lines up with the CTA.
//
// SEO note: label/caption are real text rendered as <span>/<p>, NOT
// background images — fully indexable. Use descriptive labels
// ("Explore Plant Setup Costs", "Get Production Cost Insights") that
// double as semantically meaningful link anchor text.
type Props = {
  href: string;
  label: string;
  // Icon node (typically a lucide-react icon at `size={18}`). Rendered
  // inside a darker translucent tile to the left of the label.
  icon: React.ReactNode;
  // Optional trust-line rendered beneath the button. Default copy
  // ("Trusted by 200+ Manufacturers") matches the MCR/PCR banner
  // pass 2026-05-27. Pass an empty string or `null` to omit it.
  caption?: string | null;
  className?: string;
  // 2026-09-03 — PCR-product-only request: drop the breathing amber glow
  // (`.btn-highlighted`) on this button. Defaulted `true` so every other
  // caller (MCR banner, localized reports/[slug] layout) keeps the glow;
  // only preseability-report/Banner.tsx passes `pulse={false}`.
  pulse?: boolean;
  // 2026-09-03 — PCR-product-only request: force the label onto ONE
  // line instead of wrapping, WITHOUT widening the pill past the fixed
  // column it shares with the banner image above (that column is what
  // keeps the CTA's left/right edges flush with the image — widening
  // the pill to fit a nowrap label would break that alignment). Tightens
  // padding/gaps/icon-tile/arrow size and drops to a smaller, nowrap
  // label instead. Defaulted `false` so every other caller (MCR banner,
  // localized reports/[slug] layout) keeps the original sizing.
  dense?: boolean;
  // 2026-09-08 — PCR-product-only request: the arrow glyph was
  // overlapping/crowding the label once the copy grew to "Get a Free
  // Production Cost Sample" (longer than the old "Get Production Cost
  // Insights") inside this `dense` (nowrap, shrink-0) pill. Rather than
  // let the label wrap (breaks the one-line contract `dense` exists
  // for) or widen the column, the trailing arrow is simply omitted for
  // that caller. Defaulted `true` so every other caller (MCR banner)
  // keeps the arrow.
  showArrow?: boolean;
  // 2026-09-08 — MCR-only request: bump the dense label from 12px
  // (`text-xs`) to 14px (`text-sm`) without affecting the PCR-product
  // caller, which keeps the smaller size (it also has less room now
  // that `showArrow` is off there but the label is longer). Only
  // read when `dense` is true — the non-dense branch already uses
  // `text-sm` unconditionally.
  denseLabelSizeClass?: string;
};

function BannerCta({
  href,
  label,
  icon,
  caption = "Trusted by 200+ Clients",
  className = "w-full",
  pulse = true,
  dense: denseProp = false,
  showArrow = true,
  denseLabelSizeClass = "text-xs",
}: Props) {
  // 2026-10-13 — the one-line (`dense`) contract is tuned for the short English
  // copy; localized labels ("Explore los costos de instalación de la planta")
  // are longer and overflowed the pill. On the localized tree (LangCodeProvider
  // gives a non-empty code) the label wraps normally instead. EN is untouched.
  const isLocalized = useLangCode() !== "";
  const dense = denseProp && !isLocalized;
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {/* OLD (preserved per repo rule "never delete old code") — plain
          navigation, restored by swapping the two tag names back:
            <Link href={href} className="...same classes...">  …  </Link> */}
      {/* 2026-09-03 — team request: solid `#ffbc00` fill instead of the
          two-tone amber gradient, so this CTA and the Request Sample
          buttons (ExtLinks.tsx / AdditionalLinks.tsx / report-sample
          banner.tsx) all use the exact same colour.
          OLD (preserved per repo rule "never delete old code"):
            className="group flex items-center justify-between gap-3 w-full px-3 py-2.5 rounded-xl border border-white/20 bg-gradient-to-br from-[#FFB83C] to-[#FF9800] text-[#06243A] shadow-[0_4px_14px_rgba(255,184,60,0.35)] hover:shadow-[0_6px_18px_rgba(255,184,60,0.5)] hover:from-[#FFC72C] hover:to-[#FFA21F] transition-all btn-highlighted" */}
      {/* 2026-09-03 (round 3) — `btn-highlighted` (outer glow) swapped for
          `btn-highlighted-contained` (inset): this CTA renders inside
          preseability-report/Banner.tsx's `<section overflow-hidden>`
          (needed there for the decorative background pattern), which
          flat-clipped the outer glow whenever the CTA sat near the
          section's edge — see style.css for the full note + how to
          tune either variant.
          OLD (preserved per repo rule "never delete old code"):
            className="...bg-[#ffbc00] text-[#06243A] shadow-[0_4px_14px_rgba(255,188,0,0.35)] hover:shadow-[0_6px_18px_rgba(255,188,0,0.5)] hover:bg-[#FFCA33] transition-all btn-highlighted" */}
      {/* 2026-09-03 (round 4) — instant `hover:bg-[#FFCA33]` swapped for
          `.btn-fill-hover` (style.css): the same target colour now sweeps
          in left-to-right on hover instead of flipping instantly. */}
      {/* 2026-09-03 (round 5) — the `overflow-hidden` that used to be
          bolted on here (to stop the sweep poking past the rounded corner
          mid-transition) is now baked into `.btn-fill-hover` itself in
          style.css, so it doesn't need repeating at every call site.
          OLD (preserved per repo rule "never delete old code"):
            className="group overflow-hidden flex items-center ..." */}
      {/* 2026-09-08 — team request: recolour to a white bg / red text /
          red border pill, matching the price-trend RD page's CTA
          (price-trend-products/PriceCarousel.tsx `enquireCtaStyle` — same
          `#ff0000` border, white fill, red label, no hover-fill sweep).
          `.btn-fill-hover [--btn-fill-color:#FFCA33]` dropped along with
          it since the price-trend reference has no hover-fill sweep
          either — this is a flat pill, not a filling one. Icon tile tint
          swapped from navy (`#06243A`) to match the new red text.
          OLD (preserved per repo rule "never delete old code"):
            className={`group flex items-center justify-between gap-3 w-full ${dense ? "px-2.5 py-2" : "px-3 py-2.5"} rounded-xl border border-white/20 bg-[#ffbc00] text-[#06243A] shadow-[0_4px_14px_rgba(255,188,0,0.35)] hover:shadow-[0_6px_18px_rgba(255,188,0,0.5)] transition-all ${pulse ? "btn-highlighted" : ""} btn-fill-hover [--btn-fill-color:#FFCA33]`} */}
      <BannerSampleTrigger
        href={href}
        className={`group flex items-center justify-between gap-3 w-full ${dense ? "px-2.5 py-2" : "px-3 py-2.5"} rounded-xl border border-[#ff0000] bg-white text-red-500 shadow-[0_4px_14px_rgba(255,0,0,0.15)] hover:shadow-[0_6px_18px_rgba(255,0,0,0.25)] transition-all ${pulse ? "btn-highlighted" : ""}`}
      >
        <span className={`flex items-center min-w-0 ${dense ? "gap-2" : "gap-2.5"}`}>
          <span
            className={`flex items-center justify-center rounded-md bg-red-500/15 shrink-0 ${dense ? "w-7 h-7" : "w-8 h-8"}`}
            aria-hidden="true"
          >
            {icon}
          </span>
          <span
            className={`font-bold leading-tight ${dense ? `${denseLabelSizeClass} whitespace-nowrap tracking-tight shrink-0` : "text-sm whitespace-normal"}`}
          >
            {label}
          </span>
        </span>
        {showArrow && (
          <ArrowRight
            size={dense ? 16 : 18}
            aria-hidden="true"
            className="shrink-0 transition-transform group-hover:translate-x-0.5"
          />
        )}
      </BannerSampleTrigger>
      {caption && (
        <p className="text-[11px] leading-snug italic text-white/80 text-center">
          {caption}
        </p>
      )}
    </div>
  );
}

export default BannerCta;
