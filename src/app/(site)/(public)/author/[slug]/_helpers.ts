// =========================================================================
// /author/[slug]/_helpers.ts — local utilities for the author detail page.
// =========================================================================
//
// Why this file is named with a leading underscore:
//   Next.js App Router skips files / folders prefixed with `_` when
//   building routes. That lets us co-locate helpers next to the page
//   that uses them WITHOUT Next.js trying to register them as a
//   sub-route. Keeping helpers next to their sole consumer avoids
//   prematurely promoting them to a shared `lib/` module.
//
// Why not inline these in `page.tsx`:
//   `page.tsx` files in App Router only allow a strict allowlist of
//   exports (default / metadata / generateMetadata / dynamic / ...).
//   Any other named export breaks the Next.js types check
//   ("Property 'X' is incompatible with index signature: not assignable
//   to type 'never'"). Inlining the helpers as non-exported also fails
//   when ESLint flags them as unused (e.g. legacy code preserved per
//   the "never delete old code" repo rule).
//
//   Moving them here gives us:
//     - clean exports (no Next.js exports allowlist conflict)
//     - no eslint unused warnings (consumer imports → marks them used)
//     - obvious extension point if a second author surface needs them.
//
// Codebase convention reminder:
//   The repo trusts backend HTML output (~10 existing
//   `dangerouslySetInnerHTML` usages without sanitization) — see
//   CLAUDE.md and TC-C1 in the backend test cases. The helpers below
//   intentionally do NOT sanitize for security; they only
//   normalize / shape the markup for display.

// =========================================================================
// stripHtml — remove all tags, collapse whitespace, return plain text.
// =========================================================================
// Used for:
//   1) JSON-LD `description` (schema.org expects plain text)
//   2) Each paragraph extracted from the rich `description` HTML
//      (back when descriptionToParagraphs was the active code path)
export function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

// =========================================================================
// trimTrailingEmpty — strip "visually empty" trailing content.
// =========================================================================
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
export function trimTrailingEmpty(
  html: string | null | undefined,
): string {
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

// =========================================================================
// descriptionToParagraphs — split rich HTML into a string[] of paragraphs.
// =========================================================================
//
// Strategy:
//   - If the HTML contains <p> tags → split into one entry per <p>, strip
//     inner tags so visual styling is consistent (inline <a>/<strong>/<em>
//     are lost — acceptable v1 trade-off).
//   - If no <p> tags → treat the whole string (stripped) as one paragraph.
//   - If empty → return [] so the consumer can hide the section.
//
// NOTE (2026-04-28): no longer called by /author/[slug]/page.tsx.
// Replaced by passing the raw HTML directly to AuthorIntroduction's
// `html` prop, which renders via dangerouslySetInnerHTML and preserves
// <br>/<strong>/<em>/<a> + HTML entities. Kept here per the
// "never delete old code" repo rule — re-enable if a future caller
// needs string-array bio output.
export function descriptionToParagraphs(
  html: string | null | undefined,
): string[] {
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
