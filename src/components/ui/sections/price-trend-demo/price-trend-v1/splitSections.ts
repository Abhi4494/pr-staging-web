// Cuts a CMS HTML blob into per-heading chunks so each <h2>/<h3> topic can get
// its own anchor (the price-trend product API's OtherDescription already ships
// real headings like "About {Product}" / "{Product} Product Details" — this
// just stops collapsing them into one undifferentiated block).
export type ContentSection = {
  id?: string;
  label?: string;
  html: string;
};

const HEADING_RE = /<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi;

function toPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function splitIntoNamedSections(
  html: string,
  idPrefix: string,
): ContentSection[] {
  if (!html) return [];

  const headings = Array.from(html.matchAll(HEADING_RE));
  if (headings.length === 0) return [{ html }];

  const seenIds = new Set<string>();
  const sections: ContentSection[] = [];

  const firstStart = headings[0].index ?? 0;
  const preamble = html.slice(0, firstStart).trim();
  if (preamble) sections.push({ html: preamble });

  headings.forEach((match, i) => {
    const start = match.index ?? 0;
    const end = headings[i + 1]?.index ?? html.length;
    const chunk = html.slice(start, end).trim();
    if (!chunk) return;

    const label = toPlainText(match[2]);
    let id: string | undefined;
    if (label) {
      const base = `${idPrefix}-${toSlug(label)}`;
      let candidate = base || idPrefix;
      let n = 2;
      while (seenIds.has(candidate)) {
        candidate = `${base}-${n}`;
        n += 1;
      }
      seenIds.add(candidate);
      id = candidate;
    }
    sections.push({ id, label: label || undefined, html: chunk });
  });

  return sections;
}
