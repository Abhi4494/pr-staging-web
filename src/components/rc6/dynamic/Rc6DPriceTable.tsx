/**
 * "Latest Prices" table of the price snapshot — the NEW structure from the 2026-11-26 design:
 *   Product | Region | Incoterm Basis | Price (<current month>) | Price (<previous month>) | MoM Change (%)
 * one row per product + region + incoterm, instead of the legacy "Price | Last Updated Month" rows (one row per month).
 *
 * SEAMLESS SWITCH (the backend will send the new structure — with the MoM cell classes — in `pt_table_data` later):
 *   buildLatestPricesHtml(html) looks at the header row of the API table:
 *     - NEW structure already (>= 2 "Price …" headers + a "MoM" header) -> API HTML is used as-is (just wrapped in the scroll box).
 *       Nothing to change in code when the backend ships it.
 *     - LEGACY structure (one "Price" + a "Last Updated/Month" column) -> adapted here into the new structure; the MoM % is
 *       calculated here until the API sends it.
 *     - anything else (no table / unknown columns) -> returned untouched.
 *   When the API is fully on the new structure, `adaptLegacyTable` below can simply be deleted; nothing else depends on it.
 *
 * Cell classes written (and expected from the API): `chg up` (rise), `chg down` (fall), `chg na` (previous price missing -> dash).
 * Styling: rc6d.css (.snap-table td.chg*).
 *
 * Also usable as a plain component: <Rc6DPriceTable html={ptTableHtml} />.
 */

const MONTH_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const strip = (s: string) => s.replace(/<[^>]*>/g, "").replace(/&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim();
const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Trim CMS padding noise (<br>, &nbsp;, empty <p>) from paragraphs, so spacing comes only from CSS. */
const tidyParagraphs = (html: string) =>
  html
    .replace(/<p([^>]*)>([\s\S]*?)<\/p>/gi, (_m, attrs: string, inner: string) => {
      const t = inner.replace(/^(?:\s|<br\s*\/?>|&nbsp;|&#160;)+|(?:\s|<br\s*\/?>|&nbsp;|&#160;)+$/gi, "");
      return t.replace(/<[^>]*>/g, "").trim() || /<img/i.test(t) ? `<p${attrs}>${t}</p>` : "";
    })
    .trim();

type Row = { raw: string; isHead: boolean; cells: string[] };

function readRows(tableHtml: string): Row[] {
  const rows: Row[] = [];
  for (const m of tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...m[1].matchAll(/<(td|th)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((c) => strip(c[2]));
    rows.push({ raw: m[0], isHead: /<th\b/i.test(m[1]) && !/<td\b/i.test(m[1]), cells });
  }
  return rows;
}

/** Header row already in the NEW structure? (>= 2 "Price …" columns and a MoM column) */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function isNewStructure(head: string[]): boolean {
  return head.filter((c) => /^price/i.test(c)).length >= 2 && head.some((c) => /mom|month.on.month/i.test(c));
}

const priceOf = (s: string) => {
  const n = parseFloat((s.match(/[\d,]+(?:\.\d+)?/) || [""])[0].replace(/,/g, ""));
  return Number.isFinite(n) ? n : NaN;
};
const timeOf = (s: string) => Date.parse(`1 ${s}`);
const monthLabel = (t: number) => {
  const d = new Date(t);
  return `${MONTH_LONG[d.getMonth()]} ${d.getFullYear()}`; // local getters: timeOf() parses in local time, so UTC getters would shift the month
};

/** MoM cell: `chg up` / `chg down` / `chg na`. Sign + one decimal, like the design ("+1.0%", "-3.1%"). */
function momCell(cur: number, prev: number): string {
  if (!(cur > 0) || !(prev > 0)) return '<td class="chg na">–</td>';
  const r1 = Math.round(((cur - prev) / prev) * 1000) / 10;
  if (r1 > 0) return `<td class="chg up">+${r1.toFixed(1)}%</td>`;
  if (r1 < 0) return `<td class="chg down">${r1.toFixed(1)}%</td>`;
  return '<td class="chg na">0.0%</td>';
}

/**
 * LEGACY -> NEW. Legacy = one <tr> per (product, region, incoterm, month) with "Price" + "Last Updated Month" columns.
 * Returns the replacement <table>, or null when the legacy shape isn't recognised (caller then leaves the HTML alone).
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function adaptLegacyTable(tableHtml: string): string | null {
  const rows = readRows(tableHtml);
  const head = rows.find((r) => r.isHead);
  if (!head) return null;
  const col = (re: RegExp) => head.cells.findIndex((c) => re.test(c));
  const iProd = col(/product/i), iReg = col(/region/i), iInc = col(/incoterm/i), iPrice = col(/^price/i), iDate = col(/updated|month/i);
  if (iPrice < 0 || iDate < 0 || iReg < 0) return null;

  type Pt = { time: number; priceText: string; price: number };
  const groups = new Map<string, { prod: string; reg: string; inc: string; pts: Pt[] }>();
  for (const r of rows) {
    if (r.isHead || r.cells.length <= Math.max(iPrice, iDate, iReg)) continue;
    const key = [iProd >= 0 ? r.cells[iProd] : "", r.cells[iReg], iInc >= 0 ? r.cells[iInc] : ""].join("|").toLowerCase();
    const g = groups.get(key) ?? { prod: iProd >= 0 ? r.cells[iProd] : "", reg: r.cells[iReg], inc: iInc >= 0 ? r.cells[iInc] : "", pts: [] };
    g.pts.push({ time: timeOf(r.cells[iDate]), priceText: r.cells[iPrice], price: priceOf(r.cells[iPrice]) });
    groups.set(key, g);
  }
  if (groups.size === 0) return null;

  // latest first inside each group (parsed month when every date parses, else the API's own order = newest first)
  groups.forEach((g) => { if (g.pts.every((p) => Number.isFinite(p.time))) g.pts.sort((a, b) => b.time - a.time); });

  // header months: the newest month across groups, and the month before it
  const latestTimes = [...groups.values()].map((g) => g.pts[0].time).filter(Number.isFinite);
  const curT = latestTimes.length ? Math.max(...latestTimes) : NaN;
  const cd = Number.isFinite(curT) ? new Date(curT) : null;
  const prevT = cd ? new Date(cd.getFullYear(), cd.getMonth() - 1, 1).getTime() : NaN;
  const curHead = Number.isFinite(curT) ? `Price (${monthLabel(curT)})` : "Price";
  const prevHead = Number.isFinite(prevT) ? `Price (${monthLabel(prevT)})` : "Previous price";

  const body = [...groups.values()]
    .map((g) => {
      const cur = g.pts[0];
      const prev = g.pts[1];
      return `<tr><td>${escHtml(g.prod)}</td><td>${escHtml(g.reg)}</td><td>${escHtml(g.inc)}</td><td>${escHtml(cur.priceText)}</td><td>${prev ? escHtml(prev.priceText) : "–"}</td>${momCell(cur.price, prev ? prev.price : NaN)}</tr>`;
    })
    .join("");
  return `<table><thead><tr><th>Product</th><th>Region</th><th>Incoterm Basis</th><th>${escHtml(curHead)}</th><th>${escHtml(prevHead)}</th><th>MoM Change (%)</th></tr></thead><tbody>${body}</tbody></table>`;
}

/**
 * Final HTML for #snap-table. (2026-11-26, user spec) EVERYTHING the API sends is shown, in the order it came: heading, text before AND after
 * the table, lists, extra tables. Nothing is removed or moved. Only: (1) the first table in the legacy shape is adapted to the new structure,
 * (2) every table is wrapped in the sideways-scroll box, (3) empty CMS padding paragraphs (<p><br></p>, &nbsp;) are trimmed (they carry no content).
 * Old: dropped everything after the table -> `${tidyParagraphs(html.slice(0, m.index))}<div class="snap-scroll">${table}</div>`.
 */
export function buildLatestPricesHtml(html: string): string {
  if (!/<table\b/i.test(html)) return tidyParagraphs(html);
  // (2026-11-26, user spec) tables are shown EXACTLY as the API sends them — no legacy->new adaptation. Only wrapped for sideways scroll.
  // Old: the first table, if in the legacy shape, went through adaptLegacyTable(); adaptLegacyTable / isNewStructure stay above, unused (rollback).
  const withTables = html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (t) => `<div class="snap-scroll">${t}</div>`);
  return tidyParagraphs(withTables);
}

export default function Rc6DPriceTable({ html }: { html: string }) {
  if (!html) return null;
  return <div className="rich-text snap-table" id="snap-table" dangerouslySetInnerHTML={{ __html: buildLatestPricesHtml(html) }} />;
}
