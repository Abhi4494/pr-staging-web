/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, monthName, monthShort, type RcWords } from "@/lib/rc/tr";

import Rc6DPriceTable from "@/components/rc6/dynamic/Rc6DPriceTable";

/**
 * Dynamic price snapshot: the "Latest Prices" table is the API's pt_table_data HTML (hidden when empty).
 * The price-index CHART is still the design's dummy series — no API source for index data yet.
 */
/**
 * Demo series, oldest -> newest. Values stay dummy until the API serves index data; only the MONTH LABELS are live:
 * the last point = current month, the one before = previous month (drives the "Latest" figure + the green "vs" badge),
 * earlier points step back quarterly from there.
 */
const DEMO_INDEX = [100.0, 101.8, 103.9, 102.7, 100.6, 101.4, 103.5, 105.3, 106.7, 108.0, 109.0, 110.4, 111.4, 112.9, 114.1, 116.6, 117.8];
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept (old English-only list), replaced by monthShort()
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept (old English-only list), replaced by monthName()
const MONTH_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function demoRows(now: Date, w?: RcWords) {
  const idx = now.getUTCFullYear() * 12 + now.getUTCMonth(); // absolute month index of "now"
  const n = DEMO_INDEX.length;
  return DEMO_INDEX.map((v, i) => {
    // last = now, second-last = now-1, then every 3 months further back
    const off = i === n - 1 ? 0 : i === n - 2 ? 1 : 1 + 3 * (n - 2 - i);
    const m = idx - off;
    return { label: `${monthShort(w, m % 12)} ${Math.floor(m / 12)}`, v }; // Old: MON[m % 12]
  });
}

/**
 * MoM column (user spec 2026-11-25): when a product/region/incoterm has prices for 2 months in the API table, add a "MoM Change (%)" column.
 * The API sends one <tr> per (region, month), header row = <th> cells inside <tbody>. For each group (product + region + incoterm) with >= 2 priced
 * rows, the LATEST month's row gets ▲/▼ + % vs the previous month, every other row gets "–". No group with 2 months -> table returned untouched.
 */
// Old (2026-11-26): legacy-structure MoM column, superseded by Rc6DPriceTable (new 6-column structure; adapts legacy HTML, passes the API's new HTML through). Kept for rollback.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function addMomColumn(html: string): string {
  const tableM = html.match(/<table\b[^>]*>[\s\S]*?<\/table>/i);
  if (!tableM) return html;
  const strip = (s: string) => s.replace(/<[^>]*>/g, "").replace(/&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim();
  const rowRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
  const cellRe = /<(td|th)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  type Row = { raw: string; isHead: boolean; cells: string[] };
  const rows: Row[] = [];
  for (const m of tableM[0].matchAll(rowRe)) {
    const cells = [...m[1].matchAll(cellRe)].map((c) => strip(c[2]));
    rows.push({ raw: m[0], isHead: /<th\b/i.test(m[1]) && !/<td\b/i.test(m[1]), cells });
  }
  const head = rows.find((r) => r.isHead);
  if (!head) return html;
  const col = (re: RegExp) => head.cells.findIndex((c) => re.test(c));
  const iProd = col(/product/i), iReg = col(/region/i), iInc = col(/incoterm/i), iPrice = col(/^price/i), iDate = col(/updated|month/i);
  if (iPrice < 0 || iDate < 0 || iReg < 0) return html;

  const priceOf = (s: string) => { const n = parseFloat((s.match(/[\d,]+(?:\.\d+)?/) || [""])[0].replace(/,/g, "")); return Number.isFinite(n) ? n : NaN; };
  const timeOf = (s: string) => Date.parse(`1 ${s}`);
  const groups = new Map<string, number[]>();
  rows.forEach((r, i) => {
    if (r.isHead || r.cells.length <= Math.max(iPrice, iDate, iReg) || !(priceOf(r.cells[iPrice]) > 0)) return;
    const key = [iProd >= 0 ? r.cells[iProd] : "", r.cells[iReg], iInc >= 0 ? r.cells[iInc] : ""].join("|").toLowerCase();
    groups.set(key, [...(groups.get(key) ?? []), i]);
  });
  const mom = new Map<number, string>(); // row index -> cell HTML (only rows that carry a change)
  groups.forEach((idx) => {
    if (idx.length < 2) return;
    // latest first: by parsed month when every date parses, else the API's own order (newest first)
    const sorted = idx.every((i) => Number.isFinite(timeOf(rows[i].cells[iDate]))) ? [...idx].sort((a, b) => timeOf(rows[b].cells[iDate]) - timeOf(rows[a].cells[iDate])) : idx;
    const cur = priceOf(rows[sorted[0]].cells[iPrice]), prev = priceOf(rows[sorted[1]].cells[iPrice]);
    const pct = ((cur - prev) / prev) * 100;
    const r1 = Math.round(pct * 10) / 10;
    mom.set(sorted[0], r1 > 0 ? `<td class="mom up">▲ +${r1.toFixed(1)}%</td>` : r1 < 0 ? `<td class="mom down">▼ ${r1.toFixed(1)}%</td>` : `<td class="mom flat">0.0%</td>`);
  });
  if (mom.size === 0) return html;

  // regroup like the design: each product/region/incoterm's months sit together, latest first; groups keep the order they first appear in the API
  const cellsOf = (r: Row, i: number) => (r.isHead ? "<th>MoM Change (%)</th>" : mom.get(i) ?? '<td class="mom none">–</td>');
  const withCell = (i: number) => rows[i].raw.replace(/<\/tr>\s*$/i, `${cellsOf(rows[i], i)}</tr>`);
  const order: number[] = [];
  const done = new Set<number>();
  rows.forEach((r, i) => {
    if (r.isHead || done.has(i)) return;
    const key = [iProd >= 0 ? r.cells[iProd] : "", r.cells[iReg], iInc >= 0 ? r.cells[iInc] : ""].join("|").toLowerCase();
    const g = groups.get(key);
    if (!g || !g.includes(i)) { order.push(i); done.add(i); return; }
    const sorted = g.every((k) => Number.isFinite(timeOf(rows[k].cells[iDate]))) ? [...g].sort((x, y) => timeOf(rows[y].cells[iDate]) - timeOf(rows[x].cells[iDate])) : g;
    sorted.forEach((k) => { order.push(k); done.add(k); });
  });
  const firstRaw = rows[0].raw, lastRaw = rows[rows.length - 1].raw;
  const from = tableM[0].indexOf(firstRaw), to = tableM[0].lastIndexOf(lastRaw) + lastRaw.length;
  const headIdx = rows.findIndex((r) => r.isHead);
  let out = tableM[0].slice(0, from) + [headIdx, ...order].map(withCell).join("\n") + tableM[0].slice(to);
  out = out.replace(/<table\b/i, '<table data-mom="1"');
  return html.replace(tableM[0], out);
}

// Old (kept per repo rule, replaced by buildSnapshotHtml) — /** Trim stray <br>/&nbsp;/empty <p> the CMS leaves around the text AFTER the table, so the gap below the table is ONE fixed CSS value for every product. */
// function splitAfterTable(html: string): [string, string] {
//   const i = html.toLowerCase().lastIndexOf("</table>");
//   if (i < 0) return [html, ""];
//   const head = html.slice(0, i + 8);
//   const tail = html
//     .slice(i + 8)
//     .replace(/<p([^>]*)>([\s\S]*?)<\/p>/gi, (_m, attrs: string, inner: string) => {
//       const t = inner.replace(/^(?:\s|<br\s*\/?>|&nbsp;|&#160;)+|(?:\s|<br\s*\/?>|&nbsp;|&#160;)+$/gi, "");
//       return t.replace(/<[^>]*>/g, "").trim() || /<img/i.test(t) ? `<p${attrs}>${t}</p>` : "";
//     })
//     .replace(/^(?:\s|<br\s*\/?>|&nbsp;|&#160;)+/i, "")
//     .trim();
//   return [head, tail];
// }

/** Drop CMS padding noise (<br>, &nbsp;, empty <p>) from every paragraph, so spacing comes only from CSS. */
const tidyParagraphs = (html: string) =>
  html
    .replace(/<p([^>]*)>([\s\S]*?)<\/p>/gi, (_m, attrs: string, inner: string) => {
      const t = inner.replace(/^(?:\s|<br\s*\/?>|&nbsp;|&#160;)+|(?:\s|<br\s*\/?>|&nbsp;|&#160;)+$/gi, "");
      return t.replace(/<[^>]*>/g, "").trim() || /<img/i.test(t) ? `<p${attrs}>${t}</p>` : "";
    })
    .trim();

/**
 * Final HTML of the "Latest Prices" block: [heading + any text BEFORE the table] + [table in a scroll wrapper]. Text AFTER the table is dropped
 * (user spec 2026-11-25). Text before the table is kept (it may appear in future) — paragraph noise trimmed, styled by `.snap-table > p` in CSS.
 * The scroll wrapper lets the table scroll sideways on narrow screens (scrollbar hidden in CSS).
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function buildSnapshotHtml(html: string): string {
  const withMom = addMomColumn(html);
  const m = withMom.match(/<table\b[^>]*>[\s\S]*?<\/table>/i);
  if (!m) return withMom;
  const before = withMom.slice(0, m.index);
  return `${tidyParagraphs(before)}<div class="snap-scroll">${m[0]}</div>`;
}

/** Price-index chart (demo data) — hidden until the API supplies graph data.
 *  2026-12-15 (user/team): while hidden, the heading of the API price-table HTML (e.g. "Soda Ash Price Today: Market Overview and Snapshot")
 *  is shown under the "Price Snapshot" eyebrow instead of the index heading, and removed from the card body.
 *  ROLLBACK when graph data exists: set SHOW_INDEX_CHART = true (index heading + chart return, table heading stays inside the card, CSS reverts by itself). */
const SHOW_INDEX_CHART = false;

/** Pull the FIRST <h1-h4> out of the API HTML: returns its plain text and the HTML without it. */
function splitTableHeading(html: string): { heading: string; rest: string } {
  const m = html ? html.match(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/i) : null;
  if (!m || m.index === undefined) return { heading: "", rest: html };
  const heading = m[2].replace(/<[^>]*>/g, "").replace(/&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim();
  if (!heading) return { heading: "", rest: html };
  return { heading, rest: html.slice(0, m.index) + html.slice(m.index + m[0].length) };
}

export default function Rc6DPriceSnapshot({ ptTableHtml, name, w }: { ptTableHtml: string; name: string; w?: RcWords }) {
  const now = new Date();
  const rows = demoRows(now, w);
  const monthYear = `${monthName(w, now.getUTCMonth())} ${now.getUTCFullYear()}`; // Old: MONTH_LONG[...]
  const jan = monthName(w, 0);
  const { heading: tableHeading, rest: tableRest } = SHOW_INDEX_CHART ? { heading: "", rest: ptTableHtml } : splitTableHeading(ptTableHtml);
  // Old: const [tableHtml, afterHtml] = splitAfterTable(addMomColumn(ptTableHtml));
  // Old: const tableHtml = buildSnapshotHtml(ptTableHtml); -> <div className="rich-text snap-table" id="snap-table" dangerouslySetInnerHTML=… />
  return (
    <>
      
    <section id="snapshot" className={SHOW_INDEX_CHART ? undefined : "no-chart"}>
      <div className="section-head">
        <span className="eyebrow">{tr(w, "price_snapshot", "Price Snapshot")}</span>
        {/* Old: hardcoded "SAPDMA (Stearamidopropyl Dimethylamine) Price Index November 2026" */}
        {SHOW_INDEX_CHART && <h2>{name} {tr(w, "price_index", "Price Index")} <span id="idx-month">{monthYear}</span></h2>}
        {!SHOW_INDEX_CHART && tableHeading && <h2>{tableHeading}</h2>}
      </div>
      <div className={`chart-card${SHOW_INDEX_CHART ? "" : " no-chart"}`} id="snap-card">
        {/* 2026-12-15 (user): price-index chart hidden — the API has no graph data yet (it was demo data). Flip SHOW_INDEX_CHART to bring it back.
            rc6d-interactions.ts guards on #idx-chart/#idx-data being absent, so nothing else needs to change. */}
        {SHOW_INDEX_CHART && (
          <>
            <div className="idx-head">
              <div>
                <p className="note"><span className="demo-tag">{tr(w, "demo_data", "Demo data")}</span>{/* 2026-12-04 (user): removed the text " {jan} 2023 = 100, US FOB basis. Hover or tap for values." — the caption below still states the base month. */}</p>
              </div>
              <div className="idx-stats" id="idx-stats" aria-live="polite"></div>
            </div>
            <div className="idx-host" id="idx-chart"></div>
            <table className="idx-data" id="idx-data">
              <caption>{name} {tr(w, "price_index", "Price Index")}, {jan} 2023 = 100</caption>
              <thead><tr><th>{tr(w, "month", "Month")}</th><th>{tr(w, "index", "Index")}</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}><td>{r.label}</td><td>{r.v.toFixed(1)}</td></tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* New table structure (Product | Region | Incoterm | Price cur | Price prev | MoM) — swaps to the API's own HTML automatically once the backend sends it */}
        <Rc6DPriceTable html={tableRest} />
        {/* Old: text under the price table ("Stay updated with the latest … prices") rendered here. Removed 2026-11-25 (user: not needed).
        {afterHtml ? <div className="rich-text snap-after" dangerouslySetInnerHTML={{ __html: afterHtml }} /> : null} */}
        <div className="chart-cta">
          <span><b style={{ color: "#fff" }}>{tr(w, "latest_prices_forecast", "Want the latest prices and next-quarter forecast?")}</b><br />{tr(w, "update_from_analysts", "Get the update directly from our analysts.")}</span>
          <a href="#get-report" data-open-popup className="btn btn-primary" data-cta="chart">{tr(w, "request_latest_prices", "Request Latest Prices")}</a>
        </div>
      </div>
    </section>

    
    </>
  );
}
