/**
 * WrittenByStrip Component
 *
 * A compact dark strip displaying an author avatar with an optional badge,
 * a "Written By" label, and the author's name.
 *
 * Typically used as a byline header on blog detail, case study, or report pages.
 *
 * Props:
 *   - name: Author's full name (displayed in large text)
 *   - image: Optional avatar image URL. Falls back to a generic user icon SVG
 *   - badge: Optional small badge text/number shown on the avatar (e.g., "10")
 *   - className: Optional extra classes appended to the outer container
 */

import React from "react";
import ImageComp from "./defaults/ImageComp";
import Btn from "./Btn";

interface WrittenByStripProps {
  /** Author's full name */
  name: string;
  /** Optional profile image URL */
  image?: string;
  /** Optional small badge shown on the avatar (e.g., article count) */
  badge?: string | number;
  /** Optional extra classes for the outer container */
  className?: string;
  /**
   * Reverse the visual order so the avatar sits to the RIGHT of the
   * "Written By / <name>" text block (text-on-left, image-on-right) —
   * but ONLY at the `lg` breakpoint and above. Below `lg`, the default
   * avatar-left/text-right layout is preserved (matches Figma's mobile
   * & tablet spec for the resource-center banner: avatar-left on small
   * screens, avatar-right on desktop).
   *
   * Default false — leaves the original avatar-on-left layout used by
   * the MCR/PCR banners and every other consumer untouched at every
   * breakpoint. Opted into by the price-trend product detail banner
   * per design handoff (2026-05-05).
   *
   * Implementation: adds `lg:flex-row-reverse` to the outer pill and
   * `lg:items-end` (cross-axis right-alignment, lg+ only) to the inner
   * text column so "Written By" + the name right-align with the avatar's
   * left edge on desktop, and left-align beside the avatar on mobile.
   */
  reverse?: boolean;
  /**
   * Translated "Written By" label (2026-06-02, MCR localized routes). Optional
   * — omitted / undefined / empty → falls back to the hardcoded English
   * "Written By", so every existing caller is byte-identical without passing
   * the prop. The localized MCR banner passes
   * `writtenByLabel={staticWords?.written_by}` (e.g. "Escrito por").
   */
  writtenByLabel?: string;
  /**
   * Author-detail page URL (2026-06-17, client request). When supplied, the
   * author NAME becomes a link to their `/author/<slug>` page — same target
   * the AuthorsSection card's "Read Full Bio" CTA points at, so the banner
   * byline and the bottom-of-page author card now agree.
   *
   * Optional / falsy → the name renders as plain text exactly as before, so
   * every existing caller that doesn't pass it is byte-identical (and legacy
   * authors with no slug stay un-linked rather than pointing at a broken
   * `/author/` URL). The link is `prefetch={false}` because a banner byline
   * is an incidental nav target, not a primary CTA — no need to warm the
   * route on every report view.
   */
  profileUrl?: string;
}

/* Generic user icon used when no author image is supplied */
const GenericUserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="37"
    height="37"
    viewBox="0 0 37 37"
    fill="none"
    aria-hidden="true"
  >
    <g opacity="0.9" clipPath="url(#wbs_clip)">
      <path
        d="M18.5 37C28.7173 37 37 28.7173 37 18.5C37 8.28273 28.7173 0 18.5 0C8.28273 0 0 8.28273 0 18.5C0 28.7173 8.28273 37 18.5 37Z"
        fill="#C0C6D1"
      />
      <path
        d="M18.5027 16.4039C21.8632 16.4039 24.5874 13.6797 24.5874 10.3191C24.5874 6.95862 21.8632 4.23438 18.5027 4.23438C15.1421 4.23438 12.4179 6.95862 12.4179 10.3191C12.4179 13.6797 15.1421 16.4039 18.5027 16.4039Z"
        fill="#F6F7F8"
      />
      <path
        d="M18.5031 32.7623C16.2675 32.7623 14.092 32.0386 12.3019 30.6995C10.5117 29.3605 9.20309 27.478 8.57161 25.3334C7.48184 21.6327 10.2561 17.9219 14.1144 17.9219H22.8918C26.75 17.9219 29.5243 21.6313 28.4345 25.332C27.8033 27.4768 26.4948 29.3596 24.7046 30.6989C22.9144 32.0383 20.7388 32.7622 18.5031 32.7623Z"
        fill="white"
      />
    </g>
    <defs>
      <clipPath id="wbs_clip">
        <rect width="37" height="37" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const WrittenByStrip = ({
  name,
  image,
  badge="",
  className = "",
  reverse = false,
  // Falsy → hardcoded English "Written By" below (EN callers byte-identical).
  writtenByLabel,
  // Falsy → name renders as plain text (no link), byte-identical to the
  // pre-2026-06-17 byline. Truthy → name links to the author detail page.
  profileUrl,
}: WrittenByStripProps) => {
  return (
    // OLD (preserved per repo rule "never delete old code"):
    //   `overflow-hidden` was on this outer div to clip a decorative
    //   diagonal stripe (see commented JSX at the bottom of this file).
    //   The stripe is no longer rendered, so the only thing
    //   `overflow-hidden` was clipping was the rendered text itself —
    //   specifically the cap of "W" in "Written By" got clipped at
    //   non-100% browser zoom levels (e.g. 90%) due to subpixel
    //   rounding pushing the glyph 1px above the line-box. Removed.
    //   If the diagonal stripe is ever re-enabled, restore `overflow-hidden`
    //   here AND add explicit padding (`pt-1` or similar) to give the
    //   text breathing room above the line-box.
    //
    // `reverse` (opt-in, default false) toggles the avatar/text order
    // via `lg:flex-row-reverse` — applied at lg+ ONLY so below lg the
    // default avatar-left/text-right order is preserved (matches the
    // resource-center Figma's mobile/tablet spec). Sits OUTSIDE the
    // `className || "pr-2 py-2"` ternary so callers passing a custom
    // className (e.g. the MCR banner's `max-[1481px]:pt-10`) can still
    // combine it with reverse without losing the responsive flip. Only
    // one consumer (resource-center [slug] banner) uses reverse today;
    // every other consumer gets the avatar-on-left layout at every
    // breakpoint.
    <div
      className={`relative inline-flex items-center gap-3 rounded-[10px] ${reverse ? "lg:flex-row-reverse" : ""} ${className || "pr-2 py-2"}`}
    >

      {/* ---- Avatar ---- */}
      <div className="relative shrink-0">
        <div className="w-[37px] h-[37px] rounded-full overflow-hidden bg-[#C0C6D1] flex items-center justify-center">
          {image ? (
            <ImageComp
              src={image}
              fallbackSrc="/generic_user_icon.webp"
              alt={`${name} profile photo`}
              width={37}
              height={37}
              customImageClassName="w-full h-full object-cover rounded-full"
            />
          ) : (
            <GenericUserIcon />
          )}
        </div>
        {badge !== undefined && badge !== "" && (
          <span
            className="absolute -bottom-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#7847DC] text-white text-[9px] font-semibold leading-none flex items-center justify-center border border-[#0E0B1F]"
            aria-hidden="true"
          >
            {badge}
          </span>
        )}
      </div>

      {/* ---- Text ----
          When `reverse` is on AT LG+, the text column sits to the LEFT
          of the avatar; to match the Figma (both lines hugging the
          avatar's left edge), cross-axis-align the children to the end
          of the column via `lg:items-end`. Below `lg` the text stays
          naturally left-aligned beside the avatar (default layout, no
          alignment override). */}
      <div className={`relative flex flex-col leading-tight ${reverse ? "lg:items-end" : ""}`}>
        <span
          className="text-white font-semibold text-xs capitalize"
          style={{ lineHeight: "9.34px" }}
        >
          {/* OLD (preserved per memory rule): Written By
              Now driven by the resolved label (API `written_by` on the
              localized tree, else "Written By"). */}
          {writtenByLabel || "Written By"}
        </span>
        {/* Author name. 2026-06-17 (client request): when a `profileUrl` is
            supplied the name links to the author's `/author/<slug>` detail
            page (same target as the AuthorsSection card CTA). The <span>
            wrapper + its classes are kept untouched so the layout/typography
            is byte-identical to the pre-link byline; only the inner text is
            optionally wrapped in a <Link>. `hover:underline` /
            `focus-visible:underline` give the affordance without changing
            resting-state appearance (no CLS, no colour shift). When
            `profileUrl` is falsy the bare name renders exactly as before.
            OLD (preserved per repo rule "never delete old code"):
              <span className="text-white font-semibold text-base leading-normal mt-1">
                {name}
              </span>
        */}
        <span className="text-white font-semibold text-base leading-normal mt-1">
          {profileUrl ? (
            <Btn
              href={profileUrl}
              prefetch={false}
              pressScale={0.98}
              className="hover:underline focus-visible:underline"
            >
              {name}
            </Btn>
          ) : (
            name
          )}
        </span>
      </div>
    </div>
  );
};

export default WrittenByStrip;

      {/* Diagonal stripe decoration on the right */}
      {/* <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2"
        style={{
          background:
            "repeating-linear-gradient(135deg, rgba(120,71,220,0.22) 0 2px, transparent 2px 8px)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, #000 55%, #000 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, #000 55%, #000 100%)",
        }}
      /> */}