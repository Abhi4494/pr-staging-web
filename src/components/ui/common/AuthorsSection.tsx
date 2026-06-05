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
   * Opt-IN, default `false`, so existing surfaces (MCR /reports/[slug], PCR
   * report /cost-analysis/[slug]) stay byte-identical unless they pass it.
   * Currently enabled only on the PCR product page (via Report.tsx) per the
   * design spec. `isVerified` is a designer choice, not a data field — every
   * author shown here has already passed `hasPublicProfile` (slug + LinkedIn),
   * so the badge reads as a genuine "verified profile" signal.
   */
  showVerifiedBadge?: boolean;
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
  showVerifiedBadge = false,
  staticWords,
}: AuthorsSectionProps) => {
  // Hard short-circuit. No skeleton, no shell, no min-height reservation —
  // SSR'd output has the section physically absent, so there's nothing to
  // shift in or out client-side. This is the safest CLS posture.
  if (!authors || authors.length === 0) return null;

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
    // Single <section> landmark wrapping N <article> cards — the correct
    // outline: one "Authors" region containing self-contained author units.
    <section
      className={`grid grid-cols-1 lg:grid-cols-2 gap-6 ${className || ""}`}
      // aria-label gives screen readers a single labelled landmark instead
      // of N independent "section" landmarks — important when the count > 1.
      aria-label={`Authors of this report (${authors.length})`}
    >
      {authors.map((author) => (
        <AuthorCard
          key={author.id}
          {...mapAuthorToCardProps(author)}
          readFullBioLabel={staticWords?.read_full_bio}
          isVerified={showVerifiedBadge}
          showTiltedDecor={false} // Multi-author layout uses a shared background, so hide the per-card decor.
        />
      ))}
    </section>
  );
};

export default AuthorsSection;
