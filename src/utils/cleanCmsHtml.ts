/**
 * Cleans CMS-stored HTML (price-trend description / overview / FAQ / historical
 * blocks) of attributes the W3C validator rejects. See note 1 at bottom.
 */

// `bis_size` / `bis_skin_checked` are injected into the DOM by the Bitdefender
// browser extension and got copy-pasted into the stored CMS HTML.
const BIS_ATTR_RE = /\sbis_(?:size|skin_checked)=(?:"[^"]*"|'[^']*')/gi;

// Stray empty `x=""` attribute on p / li / ul / strong in some CMS entries
// (editor artefact, e.g. acetone-price-trends) — invalid on every element.
const START_TAG_WITH_X_RE = /<[a-z][^>]*\sx=(?:""|'')[^>]*>/gi;
const X_ATTR_RE = /\sx=(?:""|'')/gi;

const TABLE_TAG_RE = /<table\b[^>]*>/gi;
const TABLE_LEGACY_ATTR_RE =
  /\s(border|cellpadding|cellspacing)=(?:"([^"]*)"|'([^']*)')/gi;

export function cleanCmsHtml(html: string | null | undefined): string {
  if (!html || typeof html !== "string") return "";
  // Cheap bail-out: most blocks carry none of these.
  if (!/bis_|<table|\sx=/i.test(html)) return html;

  return html
    .replace(BIS_ATTR_RE, "")
    .replace(START_TAG_WITH_X_RE, (tag) => tag.replace(X_ATTR_RE, ""))
    .replace(TABLE_TAG_RE, (tag) => tag.replace(TABLE_LEGACY_ATTR_RE, ""));
}

/*
 * NOTE 1 (2026-10-30): `border`, `cellpadding`, `cellspacing` are obsolete (W3C
 *   error) and are now removed outright (no data-* replacement, per request).
 *   Only <table> start tags are touched. The look they produced (cell borders)
 *   is intentionally NOT reproduced in CSS for now (per request).
 */
