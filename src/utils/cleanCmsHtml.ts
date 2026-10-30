/**
 * Cleans CMS-stored HTML (price-trend description / overview / FAQ / historical
 * blocks) of attributes the W3C validator rejects. See note 1 at bottom.
 */

// `bis_size` / `bis_skin_checked` are injected into the DOM by the Bitdefender
// browser extension and got copy-pasted into the stored CMS HTML.
const BIS_ATTR_RE = /\sbis_(?:size|skin_checked)=(?:"[^"]*"|'[^']*')/gi;

const TABLE_TAG_RE = /<table\b[^>]*>/gi;
const TABLE_LEGACY_ATTR_RE =
  /\s(border|cellpadding|cellspacing)=(?:"([^"]*)"|'([^']*)')/gi;

export function cleanCmsHtml(html: string | null | undefined): string {
  if (!html || typeof html !== "string") return "";
  // Cheap bail-out: most blocks carry none of these.
  if (!/bis_|<table/i.test(html)) return html;

  return html
    .replace(BIS_ATTR_RE, "")
    .replace(TABLE_TAG_RE, (tag) =>
      tag.replace(
        TABLE_LEGACY_ATTR_RE,
        (_m, name: string, dq?: string, sq?: string) => {
          const value = (dq ?? sq ?? "").trim();
          const attr = name.toLowerCase();
          // border="0" / empty = no border, nothing to preserve.
          if (attr === "border") {
            return /^\d+$/.test(value) && Number(value) > 0
              ? ` data-bordered="1"`
              : "";
          }
          return /^\d+$/.test(value) ? ` data-${attr}="${value}"` : "";
        },
      ),
    );
}

/*
 * NOTE 1 (2026-10-30): why data-* instead of plain deletion.
 *   `border`, `cellpadding`, `cellspacing` are obsolete (W3C error) but they are
 *   presentational hints the browser still honours. They are rewritten to
 *   data-bordered / data-cellpadding / data-cellspacing, and the matching CSS at
 *   the end of src/components/ui/sections/style.css reproduces the same look,
 *   so tables do not visibly change. Only <table> start tags are touched.
 */
