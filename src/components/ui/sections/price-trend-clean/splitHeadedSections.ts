// ============================================================================
// splitHeadedSections — cut a CMS HTML blob into per-heading chunks
// ----------------------------------------------------------------------------
// Round 3 (2026-09-15): the price-trend product API's `OtherDescription`
// already contains several genuine, keyword-rich <h2>/<h3> headings
// ("About {Product}", "{Product} Product Details", "{Product} Production
// Processes", "Methodology" — confirmed via raw-payload inspection across
// multiple real products) but the page dumps all of it into ONE
// dangerouslySetInnerHTML block under a single anchor. This utility splits
// that blob at each top-level heading boundary so every topic can get its
// own anchor + nav entry (matches expertmarketresearch.com's pattern of many
// separately-headed, anchor-linked sections instead of one undifferentiated
// wall of prose).
//
// Regex-based, same class of approach as the existing `wrapTagWithContainer`
// helper (`src/utils/helpers.ts`) — no HTML parser dependency needed since we
// only ever cut on top-level <h2>/<h3> tags. Each returned chunk KEEPS its
// own leading heading tag verbatim in `bodyHtml` (no re-rendering/restyling
// risk — `.pt-clean-prose` already styles h2/h3 correctly).
// ============================================================================

export type HeadedSection = {
  /** Slugified anchor id, e.g. "pt-sec-about-coal". Undefined for the
   * unanchored preamble chunk (content before the first heading, if any) or
   * when a heading has no usable text. */
  id?: string;
  /** Plain-text heading, stripped of tags/entities — used as the nav label.
   * Undefined for the unanchored preamble chunk. */
  label?: string;
  /** Original HTML for this chunk, heading tag included. */
  bodyHtml: string;
};

const HEADING_RE = /<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi;

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function splitHeadedSections(html: string): HeadedSection[] {
  if (!html) return [];

  const matches = Array.from(html.matchAll(HEADING_RE));
  if (matches.length === 0) {
    // No real headings — caller keeps its current single-block behavior.
    return [{ bodyHtml: html }];
  }

  const sections: HeadedSection[] = [];
  const usedIds = new Set<string>();

  const firstIndex = matches[0].index ?? 0;
  if (firstIndex > 0) {
    const preamble = html.slice(0, firstIndex).trim();
    if (preamble) sections.push({ bodyHtml: preamble });
  }

  matches.forEach((match, i) => {
    const start = match.index ?? 0;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? html.length) : html.length;
    const bodyHtml = html.slice(start, end).trim();
    if (!bodyHtml) return;

    const rawHeadingText = match[2].replace(/<[^>]+>/g, "");
    const label = decodeEntities(rawHeadingText);

    let id: string | undefined;
    if (label) {
      let slug = `pt-sec-${slugify(label)}`;
      if (!slug || slug === "pt-sec-") {
        id = undefined;
      } else {
        let suffix = 2;
        const base = slug;
        while (usedIds.has(slug)) {
          slug = `${base}-${suffix}`;
          suffix += 1;
        }
        usedIds.add(slug);
        id = slug;
      }
    }

    sections.push({ id, label: label || undefined, bodyHtml });
  });

  return sections;
}
