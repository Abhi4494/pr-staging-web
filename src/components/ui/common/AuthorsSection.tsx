/**
 * AuthorsSection
 * ----------------
 * Thin wrapper that takes the AUTHORS ARRAY returned by
 * `fetchMCRReportAuthors` / `fetchPCReportAuthors` (or any future
 * per-surface authors handler) and renders one `<AuthorCard />` per author.
 *
 * Why this wrapper exists (scalability posture — Option A, decided 2026-04-25):
 *   Today every report has a single author. Tomorrow reports may carry
 *   2-5+ authors. Wiring `<AuthorCard {...mapAuthor(authors[0])} />` directly
 *   into every consumer page means an N-touchpoint refactor the day backend
 *   starts returning multiples. Centralising the array→cards mapping here
 *   means the day-of-multi-author change is ZERO consumer churn — only
 *   this file (and its CSS layout grid) gets touched.
 *
 * Responsibilities:
 *   1. Null-safe input (`authors === null | undefined | []` → render nothing).
 *      The MCR/PCR layouts call this with the raw envelope.data, which can
 *      be `null` when the cached handler swallowed a 404/502/network error.
 *      Returning null here is the "no error UI, just disappear" pattern
 *      that keeps the page rendering even on partial backend failures.
 *
 *   2. Field mapping. Backend uses snake_case (`author_name`, `author_slug`,
 *      `profile_image`, `linkedin_url`); AuthorCard takes camelCase props.
 *      Translate once, here, so consumers never see the snake_case shape.
 *
 *   3. profileUrl rule. `author_slug` is nullable on legacy entries.
 *      When null → pass empty string to AuthorCard (which then hides the
 *      "Read Full Bio" CTA via its `!!profileUrl` guard). When present →
 *      build `/author/<slug>` to align with the API's CanonicalUrl pattern.
 *
 *   4. Layout strategy:
 *        - 1 author  → full-width card (current behaviour preserved)
 *        - 2 authors → 2-col grid on tablet+, stack on mobile
 *        - 3+        → wraps via grid-cols-2 on tablet+, single column mobile
 *      Decision (2026-04-25): keep it simple — a wrapping 2-col grid handles
 *      every count gracefully without needing a horizontal scroll variant.
 *      Revisit if/when product asks for a horizontal carousel for 4+ authors.
 *
 *   5. Lazy-loading hint: AuthorCard's <ImageComp> is `next/image` under the
 *      hood, which lazy-loads by default for below-fold images. The first
 *      card MAY be in viewport (depends on report length), but since author
 *      cards are below the report summary + FAQs, we accept the default
 *      lazy behaviour rather than priority-loading the first image.
 */

import React from "react";
import AuthorCard from "./AuthorCard";
import type { StaticWords } from "@/lib/localization/types";
import type { Author } from "@/lib/author/api";

/* -------------------------------------------------------------------------- */
/*                                   Props                                    */
/* -------------------------------------------------------------------------- */

interface AuthorsSectionProps {
  /**
   * Author list as returned by the backend. Accepts the loose shapes that
   * actually arrive in production:
   *   - `Author[]`  → render the cards
   *   - `[]`        → render nothing (handler returned an empty array)
   *   - `null`      → render nothing (handler swallowed an error)
   *   - `undefined` → render nothing (caller forgot to thread the prop)
   */
  authors?: Author[] | null;
  /** Optional localized label overrides for author-related UI */
  staticWords?: StaticWords<"read_full_bio">;

  /** Optional className appended to the outer wrapper for layout overrides. */
  className?: string;

  /**
   * Show the gold "verified" star badge on each author avatar (2026-06-04).
   * 2026-06-17 (user request): default flipped to `true` — the badge now shows
   * on EVERY RD page (MCR report, PCR report, PCR product, PT) unless a caller
   * explicitly opts out with `showVerifiedBadge={false}`. Previously opt-IN
   * (default `false`), enabled only on PT + PCR product. `isVerified` is a
   * designer choice, not a data field — every author shown here has already
   * passed `hasPublicProfile` (slug + LinkedIn), so the badge reads as a
   * genuine "verified profile" signal.
   */
  showVerifiedBadge?: boolean;

  /**
   * Override for the "About the Author" section H2 (2026-06-17, client
   * request). The heading is rendered ABOVE the author card(s) on every RD
   * page that mounts this component (MCR report, PCR report, PCR product, PT).
   *
   * No Figma was supplied for this, so the design follows the section's own
   * conventions: the repo's `stn-h2` heading scale + the brand purple already
   * used for the author NAME inside AuthorCard, left-aligned to the card/grid
   * edge so it reads as that section's title on each page's bg (bg-gray-1 on
   * MCR, bg-white on PCR/PT).
   *
   * Optional / falsy → falls back to a count-aware English default:
   *   1 author  → "About the Author"
   *   2+ authors → "About the Authors"
   * Exposed as a prop (mirroring `readFullBioLabel` / `writtenByLabel`) so the
   * localized RD routes can pass a translated string at the localization stage
   * WITHOUT another component change. EN callers stay default until then.
   */
  aboutAuthorLabel?: string;

  /**
   * Grid layout classes for the MULTI-author (2+) path (2026-06-19, news UI
   * feedback). Defaults to the original `grid grid-cols-1 lg:grid-cols-2 gap-6`
   * so EVERY existing RD-page consumer (MCR report, PCR report, PCR product,
   * PT) is byte-identical without passing it — they render full-width and flip
   * to 2-col at `lg` (1024px) exactly as before.
   *
   * Why expose it: on the news detail page the author block sits INSIDE the
   * narrow left `col-span-8` content column, not full page width, so the `lg`
   * 2-col breakpoint makes the two cards cramped between ~1024–1500px. That
   * route passes `grid grid-cols-1 min-[1500px]:grid-cols-2 gap-6` to keep the
   * cards stacked (single column) until 1500px and only go side-by-side once
   * there's genuinely room. No other surface is affected.
   *
   * Single-author path ignores this entirely (it's a full-width card, no grid).
   */
  gridClassName?: string;
}

/* -------------------------------------------------------------------------- */
/*                              Helper: mapping                               */
/* -------------------------------------------------------------------------- */

// Translate one snake_case backend Author into the camelCase props AuthorCard
// expects. Kept module-scoped (not inside the component) to avoid re-creation
// per render — pure function, no closures over props.
function mapAuthorToCardProps(author: Author) {
  return {
    name: author.author_name,
    designation: author.designation ?? "",
    bio: author.short_description ?? "",
    image: author.profile_image ?? "",
    linkedinUrl: author.linkedin_url ?? "",
    // Empty string when slug is null → AuthorCard hides the "Read Full Bio" CTA.
    // When present → align with the backend's CanonicalUrl pattern (/author/<slug>).
    profileUrl: author.author_slug ? `/author/${author.author_slug}` : "",
    // isVerified visual is a designer choice, not a data field — leave default.
  };
}

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

const AuthorsSection = ({
  authors,
  className = "",
  // 2026-06-17 (user request): default flipped false → true so the gold
  // verified star shows on EVERY RD page's author card by default, not just
  // the two surfaces (PT, PCR product) that opted in explicitly. MCR report +
  // PCR report now get it too without a call-site change. Every author shown
  // here has already passed `hasPublicProfile` (slug + LinkedIn), so the badge
  // is a genuine "verified profile" signal. Pass `showVerifiedBadge={false}`
  // to opt a surface back out.
  // OLD: showVerifiedBadge = false,
  showVerifiedBadge = true,
  staticWords,
  aboutAuthorLabel,
  // Multi-author grid classes (2026-06-19). Default preserves the prior
  // hardcoded layout so RD-page callers are byte-identical; news overrides it
  // with a `min-[1500px]` breakpoint (see prop JSDoc above).
  gridClassName = "grid grid-cols-1 lg:grid-cols-2 gap-6",
}: AuthorsSectionProps) => {
  // Hard short-circuit. No skeleton, no shell, no min-height reservation —
  // SSR'd output has the section physically absent, so there's nothing to
  // shift in or out client-side. This is the safest CLS posture.
  if (!authors || authors.length === 0) return null;

  // "About the Author(s)" section title (2026-06-17). Resolved AFTER the
  // null/empty early-return above, so `authors` is guaranteed non-empty and
  // the count check is safe. Prop override wins (localization); otherwise a
  // count-aware English default. Shared by both the single- and multi-author
  // render paths below so the wording stays in lock-step with the layout.
  const aboutHeading =
    aboutAuthorLabel ||
    (authors.length === 1 ? "About the Author" : "About the Authors");

  // Shared H2 element. `stn-h2` is the repo-wide section-heading scale (same
  // one the FAQ / pricing / manufacturing section titles use); `text-purple-1`
  // matches the author NAME colour inside AuthorCard so the heading reads as
  // part of the same visual family. `font-normal!` mirrors the other section
  // headings on these RD pages (they all override the scale's default weight).
  // Kept as a plain <h2> (not wrapped) so each path can position it against
  // its own card/grid container.
  const headingEl = (
    <h2 className="stn-h2 font-normal! text-purple-1 mb-6">{aboutHeading}</h2>
  );

  // Single-author path keeps the EXACT layout the page had with the
  // hardcoded card — full width, no grid wrapper. Avoids visual regressions
  // for the 99%-of-reports-today case.
  if (authors.length === 1) {
    return (
      // Single outer <section> is the one author landmark. Each AuthorCard
      // is now an <article> (not a <section>), so this is the only region.
      <section
        className={`${className} bg-gray-1 py-10`}
        aria-label="Author of this report"
      >
        {/* "About the Author" title (2026-06-17). Constrained to the same
            `max-w-6xl mx-auto` container AuthorCard uses internally so the
            heading's left edge lines up with the card edge on every page. */}
        <div className="max-w-6xl mx-auto">{headingEl}</div>
        <AuthorCard
          {...mapAuthorToCardProps(authors[0])}
          readFullBioLabel={staticWords?.read_full_bio}
          isVerified={showVerifiedBadge}
        />
      </section>
    );
  }

  // Multi-author path: 2-col grid on tablet+, stacked single column on mobile.
  // `gap-6` matches the breathing room between AuthorCard's own padding and
  // the surrounding sections. `grid-cols-1 tab-sm:grid-cols-2` reads
  // backwards because tab-sm in this repo is a max-width alias — see
  // tailwind.config.ts in HANDOVER §5. The `lg:` and beyond stay 2-col;
  // upgrade to 3-col only if backend starts returning 5+ authors regularly.
  return (
    // Single <section> landmark wrapping the heading + N <article> cards —
    // the correct outline: one "Authors" region containing self-contained
    // author units.
    //
    // 2026-06-17: the grid classes moved OFF this <section> and onto an inner
    // <div> so the new "About the Authors" H2 can sit ABOVE the grid (a
    // heading as a direct grid child would otherwise occupy a grid cell). The
    // caller's `className` (page padding / bg / margin, e.g. "stn-pad-x
    // bg-white my-[25px]") now lives on the section so it still wraps the
    // whole region; the grid layout itself is byte-identical, just nested.
    // OLD (preserved per repo rule "never delete old code"):
    //   <section
    //     className={`grid grid-cols-1 lg:grid-cols-2 gap-6 ${className || ""}`}
    //     aria-label={`Authors of this report (${authors.length})`}
    //   >
    //     {authors.map(...)}
    //   </section>
    <section
      className={className || ""}
      // aria-label gives screen readers a single labelled landmark instead
      // of N independent "section" landmarks — important when the count > 1.
      aria-label={`Authors of this report (${authors.length})`}
    >
      {/* "About the Authors" title — full-width within the section padding so
          it left-aligns with the grid below. */}
      {headingEl}
      {/* OLD (preserved per repo rule "never delete old code") — hardcoded
          grid; the column classes are now driven by the `gridClassName` prop
          (default is this exact string) so a narrow-column consumer like the
          news detail page can push the 2-col breakpoint out to 1500px.
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"> */}
      <div className={gridClassName}>
        {authors.map((author) => (
          <AuthorCard
            key={author.id}
            {...mapAuthorToCardProps(author)}
            readFullBioLabel={staticWords?.read_full_bio}
            isVerified={showVerifiedBadge}
            showTiltedDecor={false} // Multi-author layout uses a shared background, so hide the per-card decor.
          />
        ))}
      </div>
    </section>
  );
};

export default AuthorsSection;
