/** Splits the trailing "Bottom line..." paragraph (if any) off a CMS HTML block so it can be styled as a callout. */
export function splitBottomLine(html: string): { body: string; note: string } {
  if (!html) return { body: "", note: "" };
  const re = /<p\b[^>]*>(?:\s|&nbsp;|<[^>]+>)*Bottom\s*line\b[\s\S]*?<\/p>/gi;
  let last: RegExpExecArray | null = null;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) last = m;
  if (!last) return { body: html, note: "" };
  return { body: html.slice(0, last.index) + html.slice(last.index + last[0].length), note: last[0] };
}

/**
 * (2026-11-26) Wraps every <table> in <div class="cms-tbl"> so the table can be a REAL display:table (header + body columns share one
 * column grid) while the wrapper does the sideways scroll / card look. Previously the <table> itself was display:block with thead/tbody as
 * separate display:table blocks, so each sized its columns on its own and header cells never lined up with body cells.
 * Nothing is removed or moved — only wrapped. Idempotent for already-wrapped tables.
 */
export function wrapTables(html: string): string {
  if (!html || !/<table\b/i.test(html)) return html;
  return html.replace(/<table\b[\s\S]*?<\/table>/gi, (t) => `<div class="cms-tbl">${t}</div>`);
}

/** (2026-11-26) Keeps the "Bottom line..." paragraph IN PLACE (user spec: nothing is moved) and only tags it with a class for the callout look. */
export function markBottomLine(html: string): string {
  if (!html) return html;
  return html.replace(/<p\b([^>]*)>((?:\s|&nbsp;|<[^>]+>)*Bottom\s*line\b)/gi, (_m, attrs: string, lead: string) => {
    const withClass = /\bclass\s*=\s*"/i.test(attrs)
      ? attrs.replace(/\bclass\s*=\s*"/i, 'class="cms-bottom-line ')
      : `${attrs} class="cms-bottom-line"`;
    return `<p${withClass}>${lead}`;
  });
}
