/**
 * authorSchema — JSON-LD Person node generator for Author Module
 * --------------------------------------------------------------
 * Generates a schema.org `Person` JSON-LD object for ONE author. Designed
 * to be placed inside the report/article schema's `author` array AND/OR
 * as a standalone @graph entry that other nodes can reference by `@id`.
 *
 * Why a separate file:
 *   The other report/product/breadcrumb schema generators in this folder
 *   each handle one entity type. Following the same pattern keeps imports
 *   discoverable (`generateAuthorPersonSchema` lives next to
 *   `generateReportSchema` — easy to find when wiring a new surface).
 *
 * Why we only call this AFTER `hasPublicProfile` filtering:
 *   The predicate (see `src/lib/author/api.ts → hasPublicProfile`) already
 *   guarantees `author_slug` and `linkedin_url` are non-empty for any
 *   author that gets passed in. So this generator can assume both fields
 *   are present and skip null-guards on them. If you call it on a raw
 *   (unfiltered) author array, the URL/sameAs fields may be malformed —
 *   that's a caller bug, not a generator bug.
 *
 * SEO rationale:
 *   - `@type: "Person"` + `name` + `url` + `sameAs` is the canonical
 *     E-E-A-T signal Google looks for to attribute authorship.
 *   - `jobTitle` (from `designation`) lets the author's role surface in
 *     rich results when present.
 *   - `worksFor` ties the person to Procurement Resource so author pages
 *     don't appear "orphan" in the knowledge graph.
 *   - `description` (from `short_description`) is a brief bio snippet.
 *   - Stable `@id` of `<base>/author/<slug>#person` lets us reference the
 *     same person from multiple schemas (Report, Article, etc.) without
 *     redefining them — critical when one author writes multiple reports.
 */

import { SEO, seoLogo } from "@/data/seoConstants";
import type { Author } from "@/lib/author/api";

/**
 * Build a Person JSON-LD node for one author.
 *
 * @param author   Single author object — MUST have already passed
 *                 `hasPublicProfile` (so author_slug + linkedin_url are guaranteed).
 * @param baseUrl  Site root, e.g. `https://www.procurementresource.com`.
 *                 Used to construct the canonical author page URL + @id.
 */
export function generateAuthorPersonSchema(author: Author, baseUrl: string) {
  // Canonical author page URL. The `/author/<slug>` route pattern is set
  // by the backend's CanonicalUrl field on the author detail endpoint —
  // see dummy/docs/module.md "Routes" for the agreement.
  const authorUrl = `${baseUrl}/author/${author.author_slug}`;

  // `@id` MUST be stable across pages — that's how multiple schemas can
  // reference the same Person without duplicating its full definition.
  // The `#person` fragment distinguishes the entity from the page itself
  // (the page would be `<authorUrl>#webpage` or similar in a richer graph).
  const personId = `${authorUrl}#person`;

  return {
    "@type": "Person",
    "@id": personId,
    // Display name — required by schema.org Person.
    name: author.author_name,
    // Canonical URL of the author's profile page on our site.
    url: authorUrl,
    // `sameAs` — links the Person to their other identities on the open
    // web. LinkedIn is the most credible single signal for professional
    // author identity. Wrapped in an array so future fields (X/Twitter,
    // ORCID, GitHub) can be appended without reshaping the schema.
    //
    // Why the conditional spread (added 2026-04-28 during D-5 testing):
    //   The JSDoc above promises this generator only runs after
    //   `hasPublicProfile` filtering — which guarantees a non-empty
    //   linkedin_url. But the author DETAIL page (/author/[slug]) calls
    //   this on the raw envelope without that gate, so a null /
    //   empty-string linkedin_url leaked into JSON-LD as
    //     sameAs: [""]   or   sameAs: [null]
    //   Both are technically schema.org-invalid (sameAs items should be
    //   real URLs) and Google's Rich Results validator flags them.
    //   Defensive guard: emit `sameAs` only when there's a real URL.
    //
    // Old (always-emit) version preserved for reference:
    // sameAs: [author.linkedin_url],
    ...(author.linkedin_url && author.linkedin_url.trim()
      ? { sameAs: [author.linkedin_url] }
      : {}),
    // Optional: only emit jobTitle when the backend has a non-empty
    // designation. Empty string would clutter the schema with noise.
    ...(author.designation && author.designation.trim()
      ? { jobTitle: author.designation }
      : {}),
    // Optional: short_description as a brief bio snippet. Same null-guard
    // posture — only emit when meaningful.
    ...(author.short_description && author.short_description.trim()
      ? { description: author.short_description }
      : {}),
    // Optional: profile photo. Falls back to logo only if no photo
    // exists (rare for authors that pass the public-profile gate, but
    // possible since the gate doesn't require profile_image).
    ...(author.profile_image && author.profile_image.trim()
      ? {
          image: {
            "@type": "ImageObject",
            url: author.profile_image,
          },
        }
      : {}),
    // Tie the author to the publishing organisation — required for
    // rich-result eligibility on Article-style content.
    worksFor: {
      "@type": "Organization",
      name: SEO.ORG_NAME,
      url: SEO.BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: seoLogo(),
      },
    },
  };
}

/**
 * Build a `ProfilePage` JSON-LD node for one author's detail page
 * (`/author/<slug>`). Added 2026-06-17 (client request).
 *
 * Why ProfilePage + a Person `mainEntity`:
 *   schema.org models an author/profile page as a `ProfilePage` whose
 *   `mainEntity` IS the person the page is about. This is the canonical
 *   shape Google documents for author/creator pages and is a stronger
 *   E-E-A-T signal than a bare Person node, because it tells crawlers the
 *   page's PRIMARY subject (not just "a Person is mentioned here").
 *
 * Why `mainEntity` is the INLINE Person (not an `@id` reference):
 *   Per the client-provided spec (2026-06-17) the full Person object nests
 *   directly inside `mainEntity`, so the ProfilePage is self-contained — the
 *   page no longer emits a separate sibling Person node in the @graph. The
 *   Person still carries its own stable `<url>#person` `@id`, so other
 *   payloads (e.g. the RD-page Report/Article `author` refs) that point at
 *   that id keep resolving against the same logical entity.
 *
 *   (An earlier revision referenced the Person by `@id` and kept it as a
 *   sibling node; switched to inline to match the spec exactly.)
 *
 * `@id` choice:
 *   The ProfilePage `@id` is the bare author URL (no fragment) — it IS the
 *   page. The Person it describes uses the `#person` fragment to stay a
 *   distinct entity from the page. This mirrors the user-provided spec.
 *
 * @param author   Single author — MUST have passed `hasPublicProfile`
 *                 (so `author_slug` is guaranteed for the URL/@id).
 * @param baseUrl  Site root, e.g. `https://www.procurementresource.com`.
 */
export function generateAuthorProfilePageSchema(author: Author, baseUrl: string) {
  // Same URL construction as generateAuthorPersonSchema so the page `@id`
  // and the nested Person's URL/@id agree.
  const authorUrl = `${baseUrl}/author/${author.author_slug}`;

  return {
    "@type": "ProfilePage",
    // Bare URL `@id` — the page itself (distinct from the Person's `#person`).
    "@id": authorUrl,
    url: authorUrl,
    name: author.author_name,
    // Inline the FULL Person (name, jobTitle, image, sameAs, worksFor,
    // description) as the page's primary subject. Reuses the single-author
    // Person generator so the field set + null-guards stay identical to the
    // standalone Person node we emit everywhere else — no divergent copy.
    mainEntity: generateAuthorPersonSchema(author, baseUrl),
  };
}

/**
 * Convenience wrapper: build Person nodes for an entire authors array.
 * Returns an empty array on null/empty input so callers can spread the
 * result into a JSON-LD `@graph` unconditionally.
 *
 * @param authors  Pre-filtered authors (post-`hasPublicProfile`).
 * @param baseUrl  Site root.
 */
export function generateAuthorsPersonSchemas(
  authors: Author[] | null | undefined,
  baseUrl: string
) {
  if (!authors || authors.length === 0) return [];
  return authors.map((a) => generateAuthorPersonSchema(a, baseUrl));
}
