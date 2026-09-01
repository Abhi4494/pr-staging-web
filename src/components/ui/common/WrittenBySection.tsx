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
import Btn from "./Btn";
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

  /**
   * "Last Updated <date>" line rendered ABOVE the byline pill inside the
   * report banner (user spec 2026-05-18, MCR report route first). The
   * value is the API's pre-formatted `ModifiedDate` string (e.g.
   * "December, 2025") — rendered verbatim, NOT re-parsed/re-formatted,
   * because the backend already returns a human string and its exact
   * shape varies per report.
   *
   * null / undefined / blank → the line is omitted entirely (no "Last
   * Updated " dangling, no empty node, CLS-safe). When BOTH this and
   * `authors` are empty the whole component still returns null, exactly
   * as before — so non-MCR callers that never pass this prop are
   * byte-identical.
   */
  lastUpdated?: string | null;

  /**
   * Visibility toggle for the "Last Updated <date>" line (user spec
   * 2026-05-19, PCR cost-analysis banner ask via Akanksha). The
   * cost-analysis/[slug] banner has been redesigned so the date now
   * lives inside the PURPLE "Details : ..." slot beside the report
   * description — meaning the byline column at the bottom of the
   * banner must DROP its own "Last Updated" line to avoid showing the
   * exact same value twice. Default `true` so every other consumer
   * (MCR banner, resource-center banner, PCR product banner) renders
   * the line exactly as before — only the cost-analysis route opts
   * out with `showLastUpdated={false}`. When false, the line is
   * suppressed even if a non-empty `lastUpdated` was passed AND the
   * presence-check treats it as absent so the early-return guard
   * (no-authors + no-date → null) still fires correctly.
   */
  showLastUpdated?: boolean;

  /**
   * Translated label for the "Last Updated" prefix (added 2026-05-26 for
   * MCR localized routes). Optional — when omitted, undefined, or empty
   * the component falls back to the hardcoded English "Last Updated"
   * so every existing caller (EN MCR banner, PCR banner, resource-center
   * banner, price-trend banner) is byte-identical without passing the
   * prop. The localized MCR layout passes
   * `lastUpdatedLabel={staticWords?.last_updated}` so the line renders
   * as e.g. "Última actualización: May, 2026" in Spanish.
   */
  lastUpdatedLabel?: string;

  /**
   * Translated "Written By" label (2026-06-02, MCR localized routes). Optional
   * — falsy → hardcoded English "Written By" in BOTH the single-author
   * (forwarded to <WrittenByStrip />) and multi-author paths, so every existing
   * caller is byte-identical without passing it. The localized MCR banner
   * passes `writtenByLabel={staticWords?.written_by}` (e.g. "Escrito por").
   */
  writtenByLabel?: string;
}

/* -------------------------------------------------------------------------- */
/*                          Helper: name list joiner                          */
/* -------------------------------------------------------------------------- */

// OLD (preserved per repo rule "never delete old code") — string-only
// joiner used before 2026-06-17, when the multi-author byline was a single
// flat string with no per-author links. Superseded by `joinAuthorNodes`
// below, which preserves the IDENTICAL "A", "A and B", "A, B and C" grammar
// (no Oxford comma) but emits React nodes so each name can link to its own
// `/author/<slug>` page. Kept commented in case a plain-string byline is
// ever needed again.
//
// // Pure helper. Joins:
// //   ["A"]            → "A"          (caller handles the 1-author path elsewhere,
// //                                    but defensive return for safety)
// //   ["A", "B"]       → "A and B"
// //   ["A", "B", "C"]  → "A, B and C"
// // No Oxford comma per user's spec.
// function joinNames(names: string[]): string {
//   if (names.length === 0) return "";
//   if (names.length === 1) return names[0];
//   if (names.length === 2) return `${names[0]} and ${names[1]}`;
//   // 3+ authors: comma-join all but last, then " and <last>".
//   const allButLast = names.slice(0, -1).join(", ");
//   const last = names[names.length - 1];
//   return `${allButLast} and ${last}`;
// }

// Node-based joiner (2026-06-17, client request). Same grammar as the old
// string `joinNames` — "A", "A and B", "A, B and C", no Oxford comma — but
// returns React nodes so each author NAME links to their `/author/<slug>`
// detail page (matching the AuthorsSection card CTA + the single-author
// WrittenByStrip link). Separator strings between names are plain text and
// stay UN-linked, so the rendered byline reads e.g.
//   <a>Alice</a>, <a>Bob</a> and <a>Charlie</a>
//
// Per-author link rule mirrors AuthorsSection's `mapAuthorToCardProps`:
//   - `author_slug` present → link to `/author/<slug>`
//   - `author_slug` null/empty → render the bare name (no broken `/author/`)
// In practice every author reaching this component has already passed
// `hasPublicProfile` (slug + linkedin) upstream, so the no-slug branch is
// purely defensive against legacy/future callers that skip the filter.
function joinAuthorNodes(authors: Author[]): React.ReactNode {
  const out: React.ReactNode[] = [];
  authors.forEach((a, i) => {
    if (i > 0) {
      // Last separator is " and ", every earlier one is ", " — same
      // grammar the old `joinNames` produced.
      out.push(i === authors.length - 1 ? " and " : ", ");
    }
    const url = a.author_slug ? `/author/${a.author_slug}` : "";
    out.push(
      url ? (
        <Btn
          key={a.id}
          href={url}
          prefetch={false}
          pressScale={0.98}
          className="hover:underline focus-visible:underline"
        >
          {a.author_name}
        </Btn>
      ) : (
        <React.Fragment key={a.id}>{a.author_name}</React.Fragment>
      )
    );
  });
  return out;
}

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

const WrittenBySection = ({
  authors,
  className = "",
  reverse = false,
  lastUpdated = null,
  // Defaults to `true` so the prop is purely opt-OUT — every existing
  // caller (MCR banner, resource-center banner, PCR product banner)
  // keeps rendering the "Last Updated" line exactly as before. Only
  // the cost-analysis/[slug] PCR report banner currently passes
  // `false` (2026-05-19, client request via Akanksha) because the
  // date has been hoisted into the purple "Details : ..." slot beside
  // the report description and showing it again here would duplicate.
  showLastUpdated = true,
  // Localized "Last Updated" label (2026-05-26). Falsy → fall back to
  // the hardcoded English literal below so EN callers stay byte-identical.
  lastUpdatedLabel,
  // Localized "Written By" label (2026-06-02). Falsy → "Written By" in both
  // author paths (EN callers byte-identical).
  writtenByLabel,
}: WrittenBySectionProps) => {

  // Normalise the "Last Updated" value once. CMS/API-fed, so coerce
  // defensively: null/undefined → "", then trim so a whitespace-only
  // value also counts as "no date" and the line is dropped (no dangling
  // "Last Updated " label, CLS-safe — nothing renders rather than an
  // empty node that would later collapse).
  const lastUpdatedClean = String(lastUpdated ?? "").trim();
  // `showLastUpdated === false` short-circuits BEFORE the length check
  // so that an opted-out caller with a non-empty date is treated the
  // same as a caller that passed nothing at all — both the render-gate
  // below AND the no-op early return ("no authors AND no date → null")
  // see this as "no date present", which is the intended posture.
  const hasLastUpdated = showLastUpdated && lastUpdatedClean.length > 0;

  const hasAuthors = !!authors && authors.length > 0;

  // No-op render when there's nothing to show AT ALL. Banner stays clean
  // — this is the contract the resource-center banner relies on so the
  // yellow CTA can be the only right-column element until the
  // resource-center authors API is wired. NOTE: the early-return guard
  // is now "no authors AND no date" (was "no authors"): a report with a
  // ModifiedDate but no qualifying authors still surfaces the
  // "Last Updated" line on its own.
  if (!hasAuthors && !hasLastUpdated) return null;

  // ---- Build the byline element (author pill) — or null. ----
  // Extracted into a variable (was an early `return`) so it can sit
  // BELOW the new "Last Updated" line inside the shared column wrapper.
  let byline: React.ReactNode = null;

  if (hasAuthors && authors!.length === 1) {
    // Single-author path: delegate entirely to the existing primitive.
    // Preserves the exact UX the page had with the hardcoded
    // <WrittenByStrip name="Corey Morris" /> — same dark pill, same
    // avatar size, same GenericUserIcon fallback. `reverse` is forwarded
    // so the resource-center banner keeps its lg+-only avatar-on-right
    // layout. NOTE: `className` is NO LONGER forwarded here — it now sits
    // on the column wrapper below (see comment there) so the banner
    // positioning class (e.g. MCR's `max-[1481px]:pt-10`) moves the date
    // line + pill together as one block instead of only the pill. The
    // strip therefore falls back to its own default `pr-2 py-2` padding.
    const a = authors![0];
    byline = (
      <WrittenByStrip
        // OLD (preserved per repo rule "never delete old code"):
        //   className={className}  — pre-2026-05-18, before the
        //   "Last Updated" line wrapped the byline in a column and the
        //   positioning class was lifted to that wrapper.
        // `image` is optional on WrittenByStrip; empty string would still
        // hit the `image ?` truthy check inside the strip and try to
        // render <ImageComp src="" />. Pass undefined when the API
        // returns null so the strip falls back to its GenericUserIcon.
        image={a.profile_image || undefined}
        name={a.author_name}
        reverse={reverse}
        // 2026-06-17 (client request): link the byline name to the author's
        // `/author/<slug>` detail page (same target as the AuthorsSection
        // card CTA). Built exactly like AuthorsSection's `mapAuthorToCardProps`
        // — slug present → `/author/<slug>`, slug null/empty → undefined so
        // WrittenByStrip renders the bare name (no broken link). The upstream
        // `hasPublicProfile` filter guarantees a slug in practice; the
        // fallback is defensive only.
        profileUrl={a.author_slug ? `/author/${a.author_slug}` : undefined}
        // Forward the localized label; WrittenByStrip falls back to "Written
        // By" when it's falsy (EN unchanged).
        writtenByLabel={writtenByLabel}
      />
    );
  } else if (hasAuthors) {
    // Multi-author path: bespoke pill, no avatar, joined names.
    // Mirrors WrittenByStrip's outer pill styling (rounded-[10px],
    // gap-3, dark text on transparent bg) but drops the avatar column.
    // `pr-2 py-2` matches WrittenByStrip's default so the pill sits at
    // the same vertical rhythm regardless of author count. `reverse`
    // adds `lg:items-end` so the joined names right-align at lg+,
    // visually consistent with the single-author flipped layout.
    // OLD (preserved per repo rule "never delete old code") — pre-2026-06-17
    // plain-string join, rendered as un-linked text:
    //   const joined = joinNames(authors!.map((a) => a.author_name));
    // Replaced with linked nodes so each name points at its `/author/<slug>`
    // page (see joinAuthorNodes above). Same "A, B and C" grammar.
    const joined = joinAuthorNodes(authors!);

    byline = (
      // OLD (preserved per repo rule "never delete old code"):
      //   `overflow-hidden` mirrored WrittenByStrip's outer pill but was
      //   never needed here (no decorative stripe). Same symptom as the
      //   strip: the cap of "W" in "Written By" was clipped at non-100%
      //   browser zoom. Removed in lockstep with WrittenByStrip.tsx.
      //   ALSO previously: `${className || "pr-2 py-2"}` — the
      //   positioning class moved to the column wrapper on 2026-05-18,
      //   so this pill now always uses the default `pr-2 py-2`.
      <div className="relative inline-flex items-center gap-3 rounded-[10px] pr-2 py-2">
        {/*
          Text block. Mirrors WrittenByStrip's right-hand "Written By" +
          name layout exactly so the multi-author pill reads as the same
          component family — only the leading avatar is removed.
          `lg:items-end` (when reverse is on) right-aligns both lines at
          lg+, matching the avatar-on-right Figma for resource-center.
        */}
        <div className={`relative flex flex-col leading-tight ${reverse ? "lg:items-end" : ""}`}>
          <span
            className="text-white font-semibold text-xs capitalize"
            style={{ lineHeight: "9.34px" }}
          >
            {/* OLD (preserved per memory rule): Written By
                Resolved label — API `written_by` on the localized tree, else
                "Written By". Same fallback as the single-author strip. */}
            {writtenByLabel || "Written By"}
          </span>
          <span className="text-white font-semibold text-base leading-normal mt-1">
            {joined}
          </span>
        </div>
      </div>
    );
  }

  // ---- Column wrapper: "Last Updated" line stacked above the byline. ----
  // `className` (banner positioning, e.g. MCR's `max-[1481px]:pt-10`)
  // moved here from the inner strip/pill so the date line and the byline
  // travel together as one block. `inline-flex` keeps the wrapper
  // shrink-to-content (matches the old inline pill footprint) so it
  // doesn't stretch across the banner column. `gap-2` is the small
  // vertical rhythm between the date line and the pill seen in the
  // 2026-05-18 design. For callers that pass no className and no
  // lastUpdated (price-trend / report-sample banners) this is a single
  // child inside an inline-flex column — visually identical to the
  // pre-change bare strip, so those routes are unaffected.
  return (
    <div className={`inline-flex flex-col gap-2 ${className}`}>
      {hasLastUpdated && (
        // Spec (user 2026-05-18): Inter 12/500, line-height 20px, white
        // @ 0.63 opacity. Exact values via inline style (mirrors
        // WrittenByStrip's `style={{ lineHeight: "9.34px" }}` precedent)
        // so the design tokens aren't approximated by Tailwind scale
        // steps. `font-body` = the project's Inter face.
        <p
          className="font-body"
          style={{
            color: "#FFF",
            fontSize: "12px",
            fontWeight: 500,
            lineHeight: "20px",
            opacity: 0.63,
          }}
        >
          {/* Localized prefix (2026-05-26): use the API-translated label
              when one was passed in, falling back to the hardcoded English
              literal so every existing caller (EN MCR, PCR, resource-center,
              price-trend) keeps rendering "Last Updated" exactly as before.
              OLD (preserved per memory rule):
                Last Updated: {lastUpdatedClean}
          */}
          {lastUpdatedLabel || "Last Updated"}: {lastUpdatedClean}
        </p>
      )}
      {byline}
    </div>
  );
};

export default WrittenBySection;
