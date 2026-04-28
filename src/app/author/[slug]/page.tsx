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
 *   - 502 / network / parse    → handler returns null → notFound()
 *   No fallback UI by design — matches the report-detail behaviour
 *   (open question in the pickup prompt; default chosen here for
 *   consistency with `/reports/[slug]` and `/cost-analysis/[slug]`).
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

// 7 existing section components — the dummy `app/author/page.tsx` already
// wires these up with hardcoded defaults. We pass real props sourced from
// the detail envelope; defaults only apply when a prop is undefined.
import AuthorBanner from "@/components/ui/sections/author/Banner";
import AuthorIntroduction from "@/components/ui/sections/author/Introduction";
import AreasOfExpertise from "@/components/ui/sections/author/AreasOfExpertise";
// PublishedReports requires a "reports by this author" endpoint that the
// backend has not yet shipped (see `dummy/docs/module.md` "Out of scope"
// note). Imported but commented; uncomment + wire when the endpoint lands.
// import PublishedReports from "@/components/ui/sections/author/PublishedReports";
import PastExperience from "@/components/ui/sections/author/PastExperience";
import Education from "@/components/ui/sections/author/Education";
import ContactCta from "@/components/ui/sections/author/ContactCta";

import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";
import { generateAuthorPersonSchema } from "@/lib/seo-data/authorSchema";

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
// Helpers — minimal HTML utilities. No external libs (codebase convention:
// 10+ existing dangerouslySetInnerHTML usages without sanitization, since
// trust is placed on backend output — see test-cases doc TC-C1).
// =========================================================================

// Strip all tags + collapse whitespace. Used for:
//   1) JSON-LD `description` (schema.org expects plain text)
//   2) Each paragraph extracted from the rich `description` HTML
function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

// Trim "visually empty" trailing content from rich-text HTML.
//
// Why this exists (2026-04-28):
//   The CKEditor / rich text editor output frequently leaves filler at
//   the end of the bio HTML — e.g.
//     "<p>...real content...</p>\r\n\r\n<p>&nbsp;</p>\r\n"
//   Rendered via dangerouslySetInnerHTML, the trailing empty <p> shows
//   up as a blank line below the bio (vertical-rhythm break + extra
//   whitespace before the next section). Editors keep adding these
//   blocks faster than we can ask them to clean drafts, so we strip
//   them frontend-side at the data boundary.
//
// What gets stripped (when at the very END of the string):
//   - Whitespace / newlines / \r\n
//   - <br> / <br/> / <br /> (any case)
//   - <p> blocks whose ONLY content is whitespace, &nbsp;, &#160;, or <br>
//   - Repeats of any of the above (loops until stable)
//
// What is preserved:
//   - Empty blocks in the MIDDLE of the HTML (intentional spacing).
//   - <p> blocks with real text — even if short ("<p>x</p>" stays).
//   - All inline formatting (<strong>, <em>, <a>, entities).
//
// Implementation: regex + loop. Cheap (string ops on <2KB bio HTML);
// runs once per SSR render; result is cached via createCachedHandler.
export function trimTrailingEmpty(html: string | null | undefined): string {
  if (!html) return "";
  // Pattern matches one OR MORE consecutive "trailing empty" tokens
  // anchored at end-of-string. The non-capturing group covers:
  //   whitespace | <br> variants | <p>...</p> with whitespace/&nbsp;/<br> only
  const trailing =
    /(?:\s+|<br\s*\/?\s*>|<p[^>]*>(?:\s|&nbsp;|&#160;|<br\s*\/?\s*>)*<\/p>)+\s*$/gi;
  let prev = "";
  let curr = html;
  // Loop because one pass of `replace` can expose new trailing empties
  // that weren't visible before (e.g. "<p><p>&nbsp;</p></p>" — pathological
  // but cheap to defend against).
  while (prev !== curr) {
    prev = curr;
    curr = curr.replace(trailing, "");
  }
  return curr;
}

// Convert the rich `description` HTML into a string[] suitable for
// `AuthorIntroduction`'s `paragraphs` prop. The component renders each entry
// as its own <p>. Strategy:
//   - If the HTML contains <p> tags → split into one entry per <p>, strip
//     inner tags so visual styling is consistent (inline <a>/<strong>/<em>
//     are lost — acceptable v1 trade-off; revisit if UX flags it).
//   - If no <p> tags → treat the whole string (stripped) as one paragraph.
//   - If empty → return [] so the consumer can hide the section.
//
// NOTE (2026-04-28): no longer called. Replaced by passing the raw HTML
// directly to AuthorIntroduction's `html` prop, which renders via
// dangerouslySetInnerHTML and preserves <br>/<strong>/<em>/<a> + entities.
// Kept here per the "never delete old code" repo rule — re-enable if a
// future caller needs string-array bio output.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function descriptionToParagraphs(html: string | null | undefined): string[] {
  if (!html) return [];
  // Match each <p>...</p> block (non-greedy; allows nested tags to survive
  // until stripHtml flattens them).
  const matches = html.match(/<p[^>]*>([\s\S]*?)<\/p>/gi);
  if (matches && matches.length > 0) {
    return matches.map((m) => stripHtml(m)).filter((s) => s.length > 0);
  }
  // No <p> blocks — fallback: treat the entire (stripped) string as one
  // paragraph. Handles cases where backend sends plain text or other HTML
  // tags without paragraph wrapping.
  const single = stripHtml(html);
  return single ? [single] : [];
}

// =========================================================================
// generateMetadata — populate <head> from the envelope's SEO fields.
// =========================================================================
// Uses the same fetchAuthorDetails call as the page below — Next.js's
// React.cache() (composed inside createCachedHandler) dedupes the two
// invocations within the same request, so this is FREE on warm cache.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const envelope = await fetchAuthorDetails(slug);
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
  const envelope = await fetchAuthorDetails(slug);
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
  const personSchema = generateAuthorPersonSchema(summaryAuthor, baseUrl);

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
          "@graph": [breadcrumbSchema, personSchema],
        }}
      />
      <div>
        <AuthorBanner
          authorName={data.author_name}
          description={data.short_description}
          breadcrumb={data.BreadCrumb || data.author_name}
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

        {/* Published reports — backend doesn't yet expose a "reports by
            author" endpoint (see `dummy/docs/module.md` Out of scope).
            Re-enable once that lands. Intentionally NOT deleted, per the
            "never delete old code" repo rule. */}
        {/* <PublishedReports /> */}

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
