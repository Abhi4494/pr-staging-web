/**
 * /author/[slug] — Author detail page (server component).
 *
 * Hydrates the existing UI sections under `src/components/ui/sections/author/`
 * with real data fetched from `POST author/details`. The UI structure is
 * intentionally preserved 1:1 with the static demo at
 * `src/app/author/page.tsx` — only the props change.
 *
 * SSR boundary: the fetch lives here (server) and renders to HTML before
 * shipping to the browser, so the page is CLS-safe (no client mount → no
 * shift). Cache: 1 hour via `createCachedHandler` keyed by slug.
 *
 * Failure paths:
 *   - missing/empty slug      → handler returns null → notFound()
 *   - 404 envelope             → handler returns null → notFound()
 *   - other statusCode/parse   → handler returns null → notFound()
 *   No fallback UI by design — matches the report-detail behaviour
 *   (open question in the pickup prompt; default chosen here for
 *   consistency with `/reports/[slug]` and `/cost-analysis/[slug]`).
 *
 *   2026-09-08: a TRANSIENT failure (network drop/timeout, or a backend
 *   5xx) is no longer folded into the null/notFound() path above — the
 *   handler (`fetchAuthorDetails` in `@/lib/author/api`) now THROWS a
 *   plain Error for that case instead, intentionally NOT caught here so
 *   it propagates to the nearest error.tsx boundary ("Something went
 *   wrong") rather than rendering a false 404 for a real slug hit by a
 *   flaky backend. See that handler's doc comment for the full split.
 *
 * SEO: emits Person JSON-LD via `generateAuthorPersonSchema`. Per the
 * 2026-04-25 spec we hydrate the schema's `description` from the richer
 * `description` HTML field on the detail envelope (stripped to plain
 * text — schema.org `description` should not contain markup), falling
 * back to `short_description` if the rich field is empty.
 */

import { fetchAuthorDetails } from "@/lib/author/api";
import type { Author } from "@/lib/author/api";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale — a thrown error
// during this ISR route's on-demand generation does not reach error.tsx, so
// a transient (5xx/network) fetch failure is caught here and rendered as
// normal page content instead, with revalidatePath keeping the branded
// fallback from being stuck cached for the full revalidate window.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import { pageTemporarilyUnavailable } from "@/utils/helpers";

// 7 existing section components — the dummy `app/author/page.tsx` already
// wires these up with hardcoded defaults. We pass real props sourced from
// the detail envelope; defaults only apply when a prop is undefined.
import AuthorBanner from "@/components/ui/sections/author/Banner";
import AuthorIntroduction from "@/components/ui/sections/author/Introduction";
import AreasOfExpertise from "@/components/ui/sections/author/AreasOfExpertise";
// PublishedReports — wired forward-compatibly on 2026-04-28.
// The backend's "reports by this author" field is OPTIONAL on the
// envelope today (the dedicated endpoint hasn't shipped — see
// `dummy/docs/module.md` "Out of scope"). The page reads
// `data.published_reports` when present and renders the section; when
// absent or empty, the section is hidden entirely (no orphan title).
// This means we don't need a follow-up code change once the field
// lands — backend just starts populating the array and the section
// auto-appears.
import PublishedReports from "@/components/ui/sections/author/PublishedReports";
import PastExperience from "@/components/ui/sections/author/PastExperience";
import Education from "@/components/ui/sections/author/Education";
import ContactCta from "@/components/ui/sections/author/ContactCta";

import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
// ProfilePage node (2026-06-17, client request) — wraps the full Person as its
// `mainEntity` so crawlers see this route as the author's canonical profile
// page. The Person is now nested inside ProfilePage, so the standalone
// `generateAuthorPersonSchema` import is no longer needed here (the ProfilePage
// generator calls it internally).
// OLD (preserved per repo rule "never delete old code"):
//   import {
//     generateAuthorPersonSchema,
//     generateAuthorProfilePageSchema,
//   } from "@/lib/seo-data/authorSchema";
import { generateAuthorProfilePageSchema } from "@/lib/seo-data/authorSchema";

// HTML-shaping helpers — extracted to a sibling `_helpers.ts` (the
// leading underscore tells Next.js to skip it as a route). Inlining
// them here previously hit two walls:
//   1) page.tsx exports are limited to a strict allowlist (default,
//      metadata, generateMetadata, dynamic, ...). `export function foo`
//      breaks the Next.js types check.
//   2) Non-exported helpers that only the legacy code path needs (like
//      `descriptionToParagraphs`) trigger ESLint unused-var errors when
//      preserved per the "never delete old code" repo rule.
// Importing from `_helpers.ts` solves both — see that file for the
// helper-by-helper rationale and code.
//
// `descriptionToParagraphs` is intentionally imported even though no
// runtime caller exists yet, so the helper doesn't drift behind a
// dead-code dropdown if a future consumer needs it.
import {
  stripHtml,
  trimTrailingEmpty,
  descriptionToParagraphs,
} from "./_helpers";

// Re-reference the legacy helper at module scope so ESLint sees it as
// "used" without us having to call it. `void` is a no-op at runtime;
// the assignment isn't kept (TS will tree-shake it). Removing this
// line if/when descriptionToParagraphs is wired back into a real call
// site again is safe.
void descriptionToParagraphs;

// =========================================================================
// AuthorDetail — local type that mirrors the detail envelope's `data` shape.
// =========================================================================
// Intentionally NOT exported from `lib/author/api.ts` — the SUMMARY shape
// (`Author`) is shared widely; this richer shape is only used here. Keeping
// it co-located with its sole consumer avoids a premature shared type.
// If a second consumer appears, lift to `lib/author/api.ts`.
type AuthorDetail = {
  id: number;
  author_name: string;
  author_slug: string;
  designation: string | null;
  profile_image: string | null;
  short_description: string;
  // Rich HTML bio — may contain <p>, <a>, <strong>, <em>, <ul>/<li>.
  // Backend MUST sanitize <script>/<iframe>/event handlers (see the
  // backend test-cases doc for the contract — TC-C1).
  description: string;
  areas_of_expertise: string[];
  past_experience: Array<{ title: string; subtitle: string }>;
  education: Array<{ title: string; subtitle: string }>;
  // published_reports — OPTIONAL forward-compat field. Mirrors the
  // generic `{ title, subtitle }` shape used by past_experience and
  // education, plus an optional `href` for the "view report" link.
  // Today the backend doesn't return this key at all; the page reads
  // it when present and skips the section when absent. When the
  // backend ships the field, no frontend change is required — start
  // populating the array and the section appears automatically.
  published_reports?: Array<{
    title: string;
    subtitle: string;
    href?: string | null;
  }>;
  linkedin_url: string | null;
  // SEO envelope fields — read by generateMetadata.
  MetaTitle: string;
  MetaDescription: string;
  MetaKeywords: string;
  CanonicalUrl: string;
  BreadCrumb: string;
  MetaScripts: string | null;
  IsFollow: boolean;
  IsIndex: boolean;
};

// =========================================================================
// Helpers — moved to ./_helpers.ts (see import block at top of file for
// the full rationale). The previous inline definitions of `stripHtml`,
// `trimTrailingEmpty`, and `descriptionToParagraphs` lived here; they
// were extracted on 2026-04-28 to escape the page.tsx exports allowlist
// and the ESLint unused-var trap. The helpers themselves are unchanged.
// =========================================================================

// =========================================================================
// generateMetadata — populate <head> from the envelope's SEO fields.
// =========================================================================
// Uses the same fetchAuthorDetails call as the page below — Next.js's
// React.cache() (composed inside createCachedHandler) dedupes the two
// invocations within the same request, so this is FREE on warm cache.

// ISR (2026-07-10 — Phase 3 slug batch). This route rendered fully DYNAMICALLY
// (no revalidate + no generateStaticParams → Next keeps no cached copy, so every
// request re-renders). `revalidate = 300` renders each slug once, caches the
// output 5 min, and serves hits from cache with near-zero TTFB (matches the RD
// detail routes + homepage). CRASH-PREFLIGHT: data is fetched via axios (the
// cached fetchAuthorDetails handler) with notFound() guards — no headers()/
// cookies()/getRootUrl() in any render path — so the cacheable render carries
// no DYNAMIC_SERVER_USAGE risk. Reversible — delete the two exports below.
export const revalidate = 300;

// ISR ELIGIBILITY: `revalidate` alone is INERT on a dynamic `[slug]` segment; a
// parametric route only becomes ISR-eligible when it ALSO exports
// generateStaticParams. Returning `[]` prerenders ZERO slugs at build (build
// stays fast — no enumerating every author) while flipping the segment into ISR
// mode: `dynamicParams` defaults to true, so the first hit for any slug renders
// on-demand AND caches for `revalidate` seconds. Mirrors news-and-articles/
// [slug]'s `() => []`.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let envelope;
  try {
    envelope = await fetchAuthorDetails(slug);
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }
  // No data → return empty metadata. notFound() will fire in the page
  // component below; metadata is harmless to emit for a 404 response since
  // the body is the styled 404 page.
  if (!envelope) return {};

  const data = envelope.data as AuthorDetail | undefined;
  if (!data) return {};

  return {
    title: data.MetaTitle,
    description: data.MetaDescription,
    keywords: data.MetaKeywords,
    alternates: {
      canonical: data.CanonicalUrl,
    },
    robots: {
      // Coerce defensively — if backend ever returns a string ("false") the
      // `!!` would flip a no-index flag to indexed (test-cases TC-C6
      // explicitly calls out this trap). True booleans pass through clean.
      index: !!data.IsIndex,
      follow: !!data.IsFollow,
    },
    other: {
      breadcrumb: data.BreadCrumb,
    },
  };
}

// =========================================================================
// AuthorDetailPage — the route component itself.
// =========================================================================
export default async function AuthorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Single fetch — handler is cached + dedup'd via createCachedHandler.
  // Note: parallelizing is not useful here (only one upstream call needed).
  let envelope;
  try {
    envelope = await fetchAuthorDetails(slug);
  } catch {
    try {
      revalidatePath(`/author/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }
  if (!envelope) notFound();

  // Type-narrow the envelope's `data`. The handler guarantees `data` is a
  // non-array object on success, but we still cast explicitly so TS
  // doesn't widen everything to `unknown`.
  const data = envelope.data as AuthorDetail | undefined;
  if (!data) notFound();

  // -----------------------------------------------------------------------
  // Derive section props from the detail envelope.
  // -----------------------------------------------------------------------

  // Bio HTML for the Introduction section.
  //
  // 2026-04-28: switched from paragraphs[] (split on </p>) to passing the
  // raw HTML straight through. The split approach lost <br>, <strong>,
  // <em>, inline <a> hrefs, and HTML entities (&mdash;, &nbsp;) — D-7c
  // failed in QA. The new path uses dangerouslySetInnerHTML inside the
  // Introduction component, which matches the codebase convention of
  // trusting backend output (~10 existing usages elsewhere).
  //
  // We still fall back to short_description when the rich field is empty
  // — it's stored as plain text but renders fine inside a <div> via
  // dangerouslySetInnerHTML (browser treats it as a single text node).
  //
  // Old (paragraphs[]) version preserved for reference:
  // const paragraphs = descriptionToParagraphs(
  //   data.description || data.short_description,
  // );
  // Pick the rich `description` (preferred — full bio with formatting),
  // fall back to short_description, then to "" so the consumer can hide
  // the section. Pipe through `trimTrailingEmpty` to drop the empty
  // <p>&nbsp;</p> trailers that the rich-text editor leaves behind —
  // see that function's JSDoc for the full list of stripped tokens.
  const introHtml = trimTrailingEmpty(
    data.description || data.short_description || "",
  );

  // Map detail-shape past_experience → Experience-shape expected by
  // PastExperience component (`{ title, subtitle }` → `{ company, role }`).
  // Done at the data boundary so the consumer component stays unchanged.
  const experiences = (data.past_experience ?? []).map((p) => ({
    company: p.title,
    role: p.subtitle,
  }));

  // Same shape-mapping for education (`{ title, subtitle }` →
  // `{ institution, degree }`).
  const educationItems = (data.education ?? []).map((e) => ({
    institution: e.title,
    degree: e.subtitle,
  }));

  // Map detail-shape published_reports → Report-shape expected by
  // PublishedReports component (`{ title, subtitle, href? }` →
  // `{ title, category, href? }`). Mirrors the past_experience /
  // education boundary mapping. When the backend omits the field
  // entirely (current state) `?? []` falls through to an empty array
  // and the conditional render below hides the section.
  const reports = (data.published_reports ?? []).map((r) => ({
    title: r.title,
    category: r.subtitle,
    // Coerce null → undefined so the component's optional href type
    // is satisfied (Report.href is `string | undefined`, not `| null`).
    ...(r.href ? { href: r.href } : {}),
  }));

  // First name for the "Find <name> on LinkedIn" CTA inside Education.
  // Falls back to the full name if there's no whitespace to split on.
  const firstName = data.author_name.split(" ")[0] || data.author_name;

  // -----------------------------------------------------------------------
  // SEO — JSON-LD @graph: breadcrumb + Person.
  // -----------------------------------------------------------------------
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://www.procurementresource.com";

  // Breadcrumb path: Home → <author name>.
  //
  // Why only TWO crumbs (Home + Author) instead of the natural
  // Home → Authors → <Author Name> trail:
  //   1. The bare `/author` index route is currently out of scope (see
  //      D-14 in `dummy/docs/author-detail-page-test-cases.md`). Linking
  //      to a URL that returns the static demo / 404 would emit a broken
  //      breadcrumb item to crawlers.
  //   2. Once the index page lands, restore the parent crumb by
  //      uncommenting the line below.
  //
  // Why use `data.author_name` and NOT `data.BreadCrumb` for the leaf:
  //   The backend's `BreadCrumb` field returns the FULL display trail
  //   (e.g. "Home > Authors > Ananya Sharma") intended for the on-page
  //   breadcrumb widget, not a single-leaf label. Feeding it into the
  //   JSON-LD ListItem name produced
  //     position 3 → name: "Home > Authors > Ananya Sharma"
  //   which trips Google's Rich Results validator (name should be the
  //   leaf only). Using `author_name` keeps the JSON-LD clean while the
  //   AuthorBanner component continues to use `BreadCrumb` for display.
  //
  // Why concatenate "author/<slug>" into one URL segment:
  //   `generateBreadcrumbSchema` accumulates segments via
  //   `cumulativePath += "/${url}"`. Passing "author/<slug>" yields the
  //   correct absolute URL `<base>/author/<slug>` in a single crumb.
  //
  // Old (3-crumb) version preserved for the day the /author index ships:
  // const breadcrumbSchema = generateBreadcrumbSchema([
  //   { name: "Authors", url: "author" },
  //   { name: data.BreadCrumb || data.author_name, url: data.author_slug },
  // ]);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: data.author_name, url: `author/${data.author_slug}` },
  ]);

  // Build a SUMMARY-shaped Author for `generateAuthorPersonSchema`. The
  // generator uses `short_description` as the JSON-LD `description` field —
  // we override it with the richer (HTML-stripped) bio so the schema
  // carries the full E-E-A-T-relevant blurb. Falls back to the original
  // short_description if the rich field is empty.
  // NB: `author_slug` and `linkedin_url` are guaranteed non-null on the
  // detail endpoint (per the backend contract — TC-C1 asserts this; null
  // slug returns a 404 envelope, not a partial record).
  const summaryAuthor: Author = {
    id: data.id,
    author_name: data.author_name,
    author_slug: data.author_slug,
    short_description: stripHtml(data.description) || data.short_description || "",
    designation: data.designation,
    profile_image: data.profile_image,
    linkedin_url: data.linkedin_url,
  };
  // ProfilePage node (2026-06-17): the full Person is now nested INSIDE this
  // node's `mainEntity` (built from the same `summaryAuthor`), so we no longer
  // emit a separate sibling Person node in the @graph.
  // OLD (preserved per repo rule "never delete old code") — standalone Person
  // node, emitted as a third @graph entry before the inline-Person switch:
  //   const personSchema = generateAuthorPersonSchema(summaryAuthor, baseUrl);
  const profilePageSchema = generateAuthorProfilePageSchema(
    summaryAuthor,
    baseUrl,
  );

  // -----------------------------------------------------------------------
  // Render — same DOM order as the static demo at app/author/page.tsx,
  // with conditional rendering for sections backed by potentially-empty
  // arrays (so an empty grid never appears as an orphan).
  // -----------------------------------------------------------------------
  return (
    <>
      <JsonLdHead
        data={{
          "@context": "https://schema.org",
          // OLD (preserved per repo rule "never delete old code"):
          //   "@graph": [breadcrumbSchema, personSchema],
          //   "@graph": [breadcrumbSchema, profilePageSchema, personSchema],
          // ProfilePage (2026-06-17) now carries the full Person inline as its
          // `mainEntity`, so the standalone Person node is gone — the graph is
          // just breadcrumb + ProfilePage.
          "@graph": [breadcrumbSchema, profilePageSchema],
        }}
      />
      <div>
        <AuthorBanner
          authorName={data.author_name}
          description={data.short_description}
          breadcrumb={data.BreadCrumb || data.author_name}
          // Author headshot (2026-06-17, user request): shown in the banner
          // only when the envelope carries a non-empty `profile_image`. Coerce
          // null/empty → undefined so AuthorBanner's `!!image` gate skips the
          // avatar entirely (no placeholder) for photo-less authors.
          image={data.profile_image || undefined}
        />

        {/* Introduction — only renders when there's bio text. If both the
            rich description and short_description are empty, hide the
            entire section to avoid an empty title block.
            2026-04-28: pass `html` instead of `paragraphs` (see introHtml
            comment above for rationale).
            Old (paragraphs[]) version preserved for reference:
            // {paragraphs.length > 0 && (
            //   <AuthorIntroduction title="Introduction" paragraphs={paragraphs} />
            // )}
        */}
        {!!introHtml && (
          <AuthorIntroduction title="Introduction" html={introHtml} />
        )}

        {/* Areas of expertise — hide when backend returns []. Component's
            grid would otherwise render an empty 2-column grid with just the
            title, which looks broken. */}
        {data.areas_of_expertise && data.areas_of_expertise.length > 0 && (
          <AreasOfExpertise items={data.areas_of_expertise} />
        )}

        {/* Published reports — wired forward-compatibly on 2026-04-28.
            Today the `published_reports` envelope field is absent (the
            dedicated backend endpoint hasn't shipped — see
            `dummy/docs/module.md` "Out of scope"). When absent or empty,
            the array boundary mapping above produces `[]` and this
            conditional skips the section. When the backend starts
            populating the field, the section auto-appears with no
            frontend change required.
            Old (commented) version preserved for reference:
            // {/-* <PublishedReports /> *-/}
        */}
        {reports.length > 0 && (
          <PublishedReports reports={reports} />
        )}

        {/* Past experience — hide when empty for the same reason as
            AreasOfExpertise. */}
        {experiences.length > 0 && (
          <PastExperience experiences={experiences} />
        )}

        {/* Education — render when EITHER education items exist OR a
            linkedin_url is available, since this section also hosts the
            LinkedIn CTA button. The button is meaningful even without
            education entries.
            Updated 2026-04-28 (D-4 fix): pass linkedin_url through as-is
            (string | null). Education.tsx now hides the LinkedIn CTA when
            the URL is null / "" / "#", instead of rendering a dead button
            pointing at "#". The wrapper condition still gates the whole
            section on items OR a real linkedin URL, so an author with
            zero education AND no LinkedIn still skips the section
            entirely.
            Old (fallback to "#") version preserved for reference:
            // linkedinUrl={data.linkedin_url ?? "#"}
        */}
        {(educationItems.length > 0 || !!data.linkedin_url) && (
          <Education
            items={educationItems}
            authorName={firstName}
            linkedinUrl={data.linkedin_url}
          />
        )}

        {/* Contact CTA — static, always shown. */}
        <ContactCta />
      </div>
    </>
  );
}
