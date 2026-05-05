"use client";
import React from "react";
import Link from "next/link";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
// Author byline pill — wrapper that handles the null/empty/1/N author
// cases. Renders nothing when `authors` is null/undefined/[], so the
// right-column collapses to just the yellow CTA in the no-author state
// (the resource-center authors API isn't wired yet — when it lands,
// the container threads `authors` through and this surface lights up
// automatically without any code change here).
import WrittenBySection from "../../common/WrittenBySection";
import type { Author } from "@/lib/author/api";

type Props = {
  productName?: string;
  heading?: string;
  seoData?: Record<string, string>;
  // `url` is the slug-without-`-price-trends` (already in
  // PriceTrendDetailContainer's context). Threaded in so the new
  // "Enquire for Regular Price" CTA can deep-link to the existing
  // /resource-center/{url}-price-trends/pricerequest route without
  // having to call useParams() / re-derive the slug here.
  url?: string;
  // Optional author array, same nullable contract as <WrittenBySection />:
  // null/undefined/[] → no byline rendered. Currently never passed (the
  // resource-center authors endpoint is not yet available); kept on the
  // prop surface so the future API wiring is a single thread-through
  // change in PriceTrendDetailContainer.
  authors?: Author[] | null;
};
const Banner = ({ productName, heading, seoData, url, authors=[] }: Props) => {
  // Build the pricerequest deep-link the same way <ProcurementBasement />
  // does it (`${url}-price-trends/pricerequest`) so the button lands on the
  // existing /resource-center/[slug]/pricerequest route. Falls back to "#"
  // when `url` is missing so the markup stays valid in degraded states.
  const pricerequestHref = url ? `/resource-center/${url}-price-trends/pricerequest` : "#";

  // Sticky pin lives on the wrapper in PriceTrendDetailContainer
  // (gated to `lg:`) — this section stays unstyled here so the same
  // Banner can be re-used in non-sticky contexts later.
  return (
    <section className="mb-0">
      <div className="stn-pad-x pr-gradient-1 py-[25px]">
        {/* Two-column layout on `lg+`: title/breadcrumb LEFT, byline pill +
            yellow CTA RIGHT. Below `lg` the columns stack vertically
            (title/breadcrumb on top, byline+CTA underneath).
            `lg:items-stretch` lets the right column inherit the full
            height of the left column on lg+, and the right column itself
            uses `justify-center` to vertically center the byline+CTA
            group within that height. */}
        <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between gap-4">
          {/* ---- LEFT: title + breadcrumb (unchanged) ---- */}
          <div>
            <h1 className="stn-h1 text-white">{`${productName} ${heading}`}</h1>
            <BreadCrumbs>
              <BreadCrumb
                name="Home"
                classes="text-gray-2/100"
                href="/"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb
                classes="text-gray-2/100"
                href={"/resource-center"}
                name="Resource Center"
                isCurrent={!(seoData?.BreadCrumb)}
              />
              <BreadCrumb name={productName??"Price trend Product Detail"} isCurrent={true} />
            </BreadCrumbs>
          </div>

          {/* ---- RIGHT: byline pill + "Enquire for Regular Price" CTA ----
              Stacks vertically (pill on top, CTA below) and aligns to the
              right edge of the banner on lg+ so it visually balances the
              h1/breadcrumb column. `justify-center` vertically centers
              the byline+CTA group inside the column (which inherits the
              left column's height via the parent's `lg:items-stretch`).
              `shrink-0` prevents the column from squeezing the pill on
              narrow desktop widths. */}
          <div className="flex flex-col items-start lg:items-end justify-center gap-3 shrink-0">
            {/* Author byline — <WrittenBySection /> handles the null/empty
                /1/N author cases internally. Currently `authors` is never
                threaded in by the container (resource-center authors API
                pending), so this renders nothing and the right column
                collapses to just the yellow CTA — exactly the desired
                fallback. When the API lands, the container passes
                `authors` through and the byline lights up with zero
                code change here.
                `reverse` flips the avatar/text order at lg+ ONLY (per
                Figma for this route); MCR/PCR banners leave it unset. */}
            <WrittenBySection authors={authors} reverse />

            {/* Yellow CTA. Pill-shaped, golden bg with dark text + trailing
                right-arrow glyph, matching the design spec screenshot.
                `inline-flex items-center gap-2` keeps the arrow aligned
                with the label baseline. `whitespace-nowrap` prevents the
                label from wrapping when the banner gets narrow. */}
            {/*
              Spec lock-in (per design handoff):
                background : #FFB83C
                color      : #06243A
                font       : Inter 14px / 700 / line-height: normal
                text-align : center
              Tailwind tokens chosen to match exactly:
                - bg-[#FFB83C]            → spec background
                - text-[#06243A]          → spec foreground
                - font-bold (700)         → matches weight 700 (NOT font-semibold/600)
                - text-sm (14px)          → matches 14px (no responsive bump — stays 14px on all viewports)
                - leading-normal          → CSS `line-height: normal` equivalent
                - text-center             → spec text-align
                - font-inter is the project default body font (set globally via
                  --font-inter), so no explicit family class is needed here.
            */}
            <Link
              href={pricerequestHref}
              className="inline-flex items-center justify-center gap-2 bg-[#FFB83C] hover:bg-[#FFC72C] text-[#06243A] font-bold text-sm leading-normal text-center px-5 py-3 rounded-full whitespace-nowrap transition-colors"
            >
              Enquire for Regular Price
              {/* Inline arrow icon — kept as raw SVG to avoid pulling in
                  another icon dependency for a single glyph. `currentColor`
                  inherits the dark text color so future theming works. */}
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
        </div>
      </div>
    </section>
  );
};

export default Banner;
