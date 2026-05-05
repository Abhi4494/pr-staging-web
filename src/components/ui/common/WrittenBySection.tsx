/**
 * WrittenBySection
 * ------------------
 * Companion wrapper to <AuthorsSection />, but for the BANNER BYLINE strip
 * (the small dark "Written By <Name>" pill that lives inside the report
 * banner above the report title).
 *
 * Two distinct render shapes — explicitly chosen with the user on
 * 2026-04-25:
 *
 *   • 1 author  → render <WrittenByStrip image name /> as before.
 *                 The avatar is meaningful when there's only one face to show.
 *
 *   • 2+ authors → DROP the avatar entirely (no single image can represent
 *                  multiple authors fairly, and stacking 2-3 small avatars
 *                  in this dark pill looks crowded). Render the names joined
 *                  with commas + "and" before the last:
 *                    2 authors:  "Alice and Bob"
 *                    3 authors:  "Alice, Bob and Charlie"
 *                    4 authors:  "Alice, Bob, Charlie and Dave"
 *                  No Oxford comma — matches typical British/Indian editorial
 *                  style and is what the user requested verbatim.
 *
 * Why a wrapper and not a prop on WrittenByStrip:
 *   The single-author primitive (<WrittenByStrip />) already has an
 *   image-or-fallback contract baked in. Bolting a "many authors with no
 *   image" mode onto it would muddy that primitive. A sibling component
 *   keeps each piece coherent and lets <WrittenByStrip /> remain reusable
 *   in places where there's only ever one author by definition (e.g.
 *   future blog detail page).
 *
 * Failure mode:
 *   - `authors === null | undefined | []` → return null. Banner just shows
 *     no byline, no shift, no error UI. Same posture as AuthorsSection.
 */

import React from "react";
import WrittenByStrip from "./WrittenByStrip";
import type { Author } from "@/lib/author/api";

/* -------------------------------------------------------------------------- */
/*                                   Props                                    */
/* -------------------------------------------------------------------------- */

interface WrittenBySectionProps {
  /**
   * Author array from `fetchMCRReportAuthors` / `fetchPCReportAuthors`.
   * Same nullable contract as AuthorsSection — null/empty/undefined all
   * produce a no-op render.
   */
  authors?: Author[] | null;

  /**
   * Forwarded to <WrittenByStrip /> in the single-author case AND applied
   * to the wrapping div in the multi-author case. Lets the consumer (e.g.
   * MCR banner) layer on positional classes like `max-[1481px]:pt-10`.
   */
  className?: string;

  /**
   * Forwarded to <WrittenByStrip /> (single-author path) AND mirrored on
   * the multi-author pill. When true, flips the avatar/text order to
   * "text-LEFT, avatar-RIGHT" at lg+ ONLY (sub-lg keeps the default
   * order). Default false.
   *
   * Opted into by the resource-center [slug] banner per Figma; MCR/PCR
   * banners leave it unset.
   */
  reverse?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                          Helper: name list joiner                          */
/* -------------------------------------------------------------------------- */

// Pure helper. Joins:
//   ["A"]            → "A"          (caller handles the 1-author path elsewhere,
//                                    but defensive return for safety)
//   ["A", "B"]       → "A and B"
//   ["A", "B", "C"]  → "A, B and C"
// No Oxford comma per user's spec.
function joinNames(names: string[]): string {
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  // 3+ authors: comma-join all but last, then " and <last>".
  const allButLast = names.slice(0, -1).join(", ");
  const last = names[names.length - 1];
  return `${allButLast} and ${last}`;
}

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

const WrittenBySection = ({ authors, className = "", reverse = false }: WrittenBySectionProps) => {

  // No-op render when there's nothing to show. Banner stays clean —
  // this is the contract the resource-center banner relies on so the
  // yellow CTA can be the only right-column element until the
  // resource-center authors API is wired.
  if (!authors || authors.length === 0) return null;

  // ---- Single-author path: delegate entirely to the existing primitive. ----
  // Preserves the exact UX the page had with the hardcoded
  // <WrittenByStrip name="Corey Morris" /> — same dark pill, same avatar
  // size, same fallback to GenericUserIcon when image is empty. Zero
  // visual diff vs the hardcoded version (other than the actual name).
  // `reverse` is forwarded so the resource-center banner gets its
  // lg+-only avatar-on-right layout for a single author too.
  if (authors.length === 1) {
    const a = authors[0];
    return (
      <WrittenByStrip
        // `image` is optional on WrittenByStrip; empty string would still
        // hit the `image ?` truthy check inside the strip and try to render
        // <ImageComp src="" />. Pass undefined when the API returns null
        // so the strip falls back to its built-in GenericUserIcon SVG.
        image={a.profile_image || undefined}
        name={a.author_name}
        className={className}
        reverse={reverse}
      />
    );
  }

  // ---- Multi-author path: bespoke pill, no avatar, joined names. ----
  // Mirrors WrittenByStrip's outer pill styling (rounded-[10px], gap-3,
  // dark text on transparent bg) but drops the avatar column. Padding
  // (`pr-2 py-2`) matches WrittenByStrip's default so the strip sits at
  // the same vertical rhythm inside the banner regardless of count.
  // `reverse` adds `lg:items-end` so the joined names right-align at lg+
  // — visually consistent with the single-author flipped layout. Below
  // lg the names left-align (default), matching the strip's sub-lg
  // behavior.
  const joined = joinNames(authors.map((a) => a.author_name));

  return (
    // OLD (preserved per repo rule "never delete old code"):
    //   `overflow-hidden` mirrored WrittenByStrip's outer pill but was
    //   never needed here (this multi-author path has no decorative
    //   stripe). Same symptom as the strip: the cap of "W" in
    //   "Written By" was being clipped at non-100% browser zoom levels
    //   due to subpixel rounding pushing the glyph above the line-box.
    //   Removed in lockstep with WrittenByStrip.tsx.
    <div
      className={`relative inline-flex items-center gap-3 rounded-[10px] ${className || "pr-2 py-2"}`}
    >
      {/*
        Text block. Mirrors WrittenByStrip's right-hand "Written By" + name
        layout exactly so the multi-author pill reads as the same component
        family — only the leading avatar is removed. `lg:items-end` (when
        reverse is on) right-aligns both lines at lg+, matching the
        avatar-on-right Figma for the resource-center banner.
      */}
      <div className={`relative flex flex-col leading-tight ${reverse ? "lg:items-end" : ""}`}>
        <span
          className="text-white font-semibold text-xs capitalize"
          style={{ lineHeight: "9.34px" }}
        >
          Written By
        </span>
        <span className="text-white font-semibold text-base leading-normal mt-1">
          {joined}
        </span>
      </div>
    </div>
  );
};

export default WrittenBySection;
