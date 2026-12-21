/**
 * Turns the CMS blobs of a PCR product (PCReportDescription, TableData) — originally written for the MCR report's three blobs — into the structures the v6 design renders.
 * Client-side only (DOMParser): all three arrive through the client fetch of the summary / TOC endpoints, so they are null during SSR.
 * Every function is defensive — malformed / empty input returns an empty structure and the caller falls back to the raw HTML or hides
 * the section, never throws.
 */

const hasDom = () => typeof window !== "undefined" && typeof DOMParser !== "undefined";

const toDoc = (html: string): Document | null => {
  if (!hasDom() || !html) return null;
  try {
    return new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
  } catch {
    return null;
  }
};

const clean = (s: string) => s.replace(/\u00a0/g, " ").replace(/\u00a0/g, " ").trim();

/* ------------------------------------------------------------------ overview (Description) */

export type OverviewTopic = { html: string };

/**
 * Splits the Report Description on <h3>: anything before the first <h3> is the intro, each <h3> starts a topic.
 * Tables get wrapped in `.ov-tw` and every <td> gets a `data-label` from its column header (the design's stacked mobile table needs it).
 * Scripts / iframes / inline event handlers are stripped (the HTML is CMS-authored, but it is injected with dangerouslySetInnerHTML).
 */
export function parseOverview(html: string, labels?: { parameter?: string; details?: string }): { intro: string; topics: OverviewTopic[]; closing: string } {
  const doc = toDoc(html);
  if (!doc) return { intro: "", topics: [], closing: "" };
  doc.querySelectorAll("script,style,iframe,object,embed").forEach((n) => n.remove());
  doc.body.querySelectorAll("*").forEach((el) => {
    [...el.attributes].forEach((a) => {
      if (/^on/i.test(a.name) || (/^(href|src)$/i.test(a.name) && /^\s*javascript:/i.test(a.value))) el.removeAttribute(a.name);
    });
  });
  // 2026-12-21 (see note A at the bottom): new CMS format = <h2> topics (+ <h3> sub-headings) instead of <h3> topics.
  const retag = (el: Element, tag: string) => {
    const n = doc.createElement(tag);
    [...el.attributes].forEach((a) => n.setAttribute(a.name, a.value));
    while (el.firstChild) n.appendChild(el.firstChild);
    el.replaceWith(n);
  };
  if (doc.body.querySelectorAll(":scope > h2").length >= 2) {
    doc.body.querySelectorAll(":scope > h3").forEach((h) => retag(h, "h4")); // sub-headings first, so the h2 -> h3 step below cannot collide with them
    doc.body.querySelectorAll(":scope > h2").forEach((h) => retag(h, "h3"));
  }
  doc.body.querySelectorAll("table").forEach((t) => {
    if (t.parentElement?.classList.contains("ov-tw")) return;
    // 2026-12-21 (note B): "row-header" table (every row = <th>label</th><td>text</td>, no <thead>) -> the design's Parameter | Details table
    const rows = [...t.querySelectorAll("tr")];
    if (!t.querySelector("thead") && rows.length && rows.every((r) => r.children.length >= 2 && r.children[0].tagName === "TH")) {
      const pLabel = labels?.parameter || "Parameter";
      const dLabel = labels?.details || "Details";
      rows.forEach((r) => {
        const th = r.children[0];
        const td = doc.createElement("td");
        td.setAttribute("data-label", pLabel);
        const strong = doc.createElement("strong");
        strong.textContent = clean(th.textContent || "");
        td.appendChild(strong);
        th.replaceWith(td);
        [...r.children].slice(1).forEach((c) => { if (c.tagName === "TD") c.setAttribute("data-label", dLabel); });
      });
      const thead = doc.createElement("thead");
      thead.innerHTML = `<tr><th scope="col"></th><th scope="col"></th></tr>`;
      thead.querySelectorAll("th")[0].textContent = pLabel;
      thead.querySelectorAll("th")[1].textContent = dLabel;
      t.insertBefore(thead, t.firstChild);
      const wrapRH = doc.createElement("div");
      wrapRH.className = "ov-tw";
      t.replaceWith(wrapRH);
      wrapRH.appendChild(t);
      return;
    }
    const heads = [...t.querySelectorAll("thead th, tr:first-child th")].map((h) => clean(h.textContent || ""));
    if (heads.length) {
      t.querySelectorAll("tbody tr, tr").forEach((tr) => {
        [...tr.children].forEach((cell, i) => {
          if (cell.tagName === "TD" && !cell.getAttribute("data-label") && heads[i]) cell.setAttribute("data-label", heads[i]);
        });
      });
    }
    const wrap = doc.createElement("div");
    wrap.className = "ov-tw";
    t.replaceWith(wrap);
    wrap.appendChild(t);
  });
  // the CMS opens with a <blockquote> ("Report by Procurement Resource thoroughly focuses…"); the design shows it as the closing note after the topics
  let closing = "";
  const bq = doc.body.querySelector(":scope > blockquote");
  if (bq) { closing = bq.innerHTML; bq.remove(); }
  let intro = "";
  const topics: string[] = [];
  let cur: string | null = null;
  [...doc.body.childNodes].forEach((node) => {
    const isH3 = node.nodeType === 1 && (node as Element).tagName === "H3";
    const out = node.nodeType === 1 ? (node as Element).outerHTML : node.nodeType === 3 ? clean(node.textContent || "") : "";
    if (isH3) {
      if (cur !== null) topics.push(cur);
      cur = out;
    } else if (cur === null) intro += out;
    else cur += out;
  });
  if (cur !== null) topics.push(cur);
  return { intro: clean(intro.replace(/<[^>]*>/g, "")) ? intro : "", topics: topics.map((h) => ({ html: h })), closing };
}

/** Where the two inline CTA strips go: [after topic index for "free sample", after topic index for "customization" | -1]. */
export function ctaSlots(topicCount: number): { sample: number; custom: number } {
  if (topicCount >= 6) return { sample: 4, custom: topicCount - 2 }; // after the 5th topic; before the last one
  if (topicCount >= 3) return { sample: Math.ceil(topicCount / 2) - 1, custom: -1 }; // one strip in the middle
  return { sample: -1, custom: -1 };
}

/* ------------------------------------------------------------------ key insights (TableData) */

export type KeyRow = { label: string; html: string };

/**
 * TableData = CMS table of "Particulars | Details" rows. Returns one row per particular. A Details cell that carries several
 * `<strong>Group:</strong> text` blocks (the old "Scope" cell) is expanded into one row per group, so the design's icon rows stay uniform.
 */
export function parseKeyInsights(html: string): KeyRow[] {
  const doc = toDoc(html);
  if (!doc) return [];
  const rows: KeyRow[] = [];
  doc.querySelectorAll("tr").forEach((tr) => {
    const cells = [...tr.children].filter((c) => c.tagName === "TD" || c.tagName === "TH");
    if (cells.length < 2) return;
    const label = clean(cells[0].textContent || "");
    if (!label || /^(particulars?|report features?|details?)$/i.test(label)) return; // header row
    const detail = cells[1].innerHTML.trim();
    const groups = [...detail.matchAll(/<(?:strong|b)>\s*([^<]{2,80}?)\s*:?\s*<\/(?:strong|b)>\s*:?\s*([\s\S]*?)(?=<(?:strong|b)>|$)/gi)];
    if (groups.length >= 2) {
      groups.forEach((g) => {
        const txt = g[2].replace(/^(\s|<br\s*\/?>)+|(\s|<br\s*\/?>)+$/gi, "").trim();
        if (clean(g[1]) && clean(txt.replace(/<[^>]*>/g, ""))) rows.push({ label: clean(g[1]), html: txt });
      });
    } else rows.push({ label, html: detail });
  });
  return rows;
}

/** Icon (sprite symbol id) for a key-insights row, picked by label; unknown labels get the generic file icon. */
export function keyRowIcon(label: string): string {
  const l = label.toLowerCase();
  if (/title/.test(l)) return "i-box";
  if (/preface/.test(l)) return "i-pen";
  if (/scope|method/.test(l)) return "i-compass";
  if (/executive/.test(l)) return "i-news";
  if (/market/.test(l)) return "i-globe";
  if (/process/.test(l)) return "i-cycle";
  if (/project details|requirement/.test(l)) return "i-factory";
  if (/variable/.test(l)) return "i-calc";
  if (/fixed/.test(l)) return "i-bars";
  if (/sales|admin/.test(l)) return "i-db";
  if (/economic/.test(l)) return "i-trend";
  if (/custom/.test(l)) return "i-sliders";
  if (/support|analyst/.test(l)) return "i-users";
  if (/deliver/.test(l)) return "i-download";
  return "i-file";
}

/* ------------------------------------------------------------------ table of contents (TableOfContent) */

export type TocLine = { num: string; depth: number; text: string };

/** One numbered line per entry ("1 Preface", "2.1 Methodology", "4.6.1 ..."). Returns [] when fewer than 2 numbered lines are found. */
export function parseToc(html: string): TocLine[] {
  const doc = toDoc(html);
  if (!doc) return [];
  doc.querySelectorAll("br").forEach((b) => b.replaceWith("\n"));
  doc.querySelectorAll("p,li,div,tr,h1,h2,h3,h4,h5,h6").forEach((e) => e.append("\n"));
  const text = (doc.body.textContent || "").replace(/\u00a0/g, " ");
  const out: TocLine[] = [];
  text.split("\n").forEach((raw) => {
    const m = clean(raw).match(/^(\d+(?:\.\d+)*)\.?\s+(.+)$/);
    if (m) out.push({ num: m[1], depth: m[1].split(".").length, text: m[2] });
  });
  return out.length >= 2 ? out : [];
}

export type TocChapter = { line: TocLine; subs: TocLine[] };

export function groupToc(lines: TocLine[]): TocChapter[] {
  const chapters: TocChapter[] = [];
  lines.forEach((l) => {
    if (l.depth === 1 || chapters.length === 0) chapters.push({ line: l, subs: [] });
    else chapters[chapters.length - 1].subs.push(l);
  });
  return chapters;
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * Why DOMParser and not regex: the CMS HTML is hand-edited and inconsistent; walking a parsed tree is far more reliable. The price is that
 * these functions only work in the browser (toDoc returns null on the server), so the client parses after mount (PCR: the raw HTML is rendered first, see Pcr6Content note 2).
 * Every function returns an EMPTY structure on bad input; callers then fall back to raw HTML or hide the section.
 *
 * parseOverview — the longest function:
 *   1. remove script/style/iframe/object/embed and any on* attribute or javascript: URL (the result goes into dangerouslySetInnerHTML);
 *   2. each <table>: copy its column header text onto every <td> as data-label (the mobile CSS stacks cells and shows that label) and
 *      wrap the table in div.ov-tw (horizontal scroll container);
 *   3. pull the first-level <blockquote> out as `closing`;
 *   4. walk body.childNodes once: an <h3> starts a new topic, everything after it is appended to that topic; text before the first <h3>
 *      is the intro. (Text nodes are kept via clean(); other node types are dropped.)
 * parseKeyInsights: reads each <tr>; if the Details cell contains several "<strong>Group:</strong> text" blocks (regex with lookahead for
 *   the next <strong>/<b>) it is exploded into one row per group so every row in the design has the same shape.
 * parseToc: replaces <br> with "\n", appends "\n" to block elements so each entry ends up on its own text line, then matches
 *   /^(\d+(?:\.\d+)*)\.?\s+(.+)$/ — "4.6.1 Title" -> num "4.6.1", depth 3.
 * keyRowIcon: first matching keyword wins (order matters: "project details" is tested before the generic words).
 */

/*
 * NOTE A (2026-12-21) — new CMS description format. The SAF + Portland descriptions now arrive as <h2> topics with <h3> sub-headings
 * (earlier reports used <h3> topics). When the body has >= 2 top-level <h2>, h3 -> h4 and h2 -> h3 are re-tagged BEFORE the split, so the
 * rest of parseOverview (split on <h3>) and the design CSS (`.ov-topic h3` / `h4`) are unchanged. < 2 <h2> = the old h3 path, untouched.
 * NOTE B (2026-12-21) — the Investment Snapshot table is <tr><th>label</th><td>text</td></tr> with no <thead>. It is rebuilt into the
 * sample's shape: <thead> Parameter | Details, first cell <td><strong>label</strong></td>, data-label on every cell, wrapped in .ov-tw.
 * Header labels come from the optional `labels` arg (Pcr6Overview passes tr() words). Tables WITH a header row still use the old code below.
 */

/*
 * NOTE 2 (2026-12-22, PCR v6): parseProductScope() / detailIcon() / emphasise() below were added for the PCR "Scope and Details" table.
 * Everything above this note is the unchanged MCR code (parseOverview is reused as-is: <h3> topics, <h2> topics, row-header tables).
 */

/* ------------------------------------------------------------------ PCR product details (TableData) */

export type DetailRow = { label: string; html: string; groups?: { n: string; title: string; items: string[] }[] };

/**
 * PCR `TableData` = "Particulars | Details" table. One DetailRow per CMS row. The "Scope" cell holds several `<strong>Group:</strong> a, b, c<br><br>`
 * blocks: they become numbered groups (01, 02 …) with one bullet per comma-separated item, like the design's `.st-list`. Any other row keeps its
 * cell HTML. Header row ("Particulars | Details") and malformed rows (fewer than two cells) are skipped. Returns [] without a DOM / on bad input.
 */
export function parseProductScope(html: string): DetailRow[] {
  const doc = toDoc(html);
  if (!doc) return [];
  doc.querySelectorAll("script,style,iframe,object,embed").forEach((n) => n.remove());
  const rows: DetailRow[] = [];
  doc.querySelectorAll("tr").forEach((tr) => {
    const cells = [...tr.children].filter((c) => c.tagName === "TD" || c.tagName === "TH");
    if (cells.length < 2) return;
    const label = clean(cells[0].textContent || "");
    if (!label || /^(particulars?|details?)$/i.test(label)) return;
    const detail = cells[1].innerHTML.trim();
    const parts = [...detail.matchAll(/<(?:strong|b)>\s*([^<]{2,80}?)\s*:?\s*<\/(?:strong|b)>\s*:?\s*([\s\S]*?)(?=<(?:strong|b)>|$)/gi)];
    if (/scope/i.test(label) && !/custom/i.test(label) && parts.length >= 2) {
      const groups = parts
        .map((g, i) => ({
          n: String(i + 1).padStart(2, "0"),
          title: clean(g[1]),
          items: g[2].replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, "").split(",").map((x) => clean(x)).filter(Boolean),
        }))
        .filter((g) => g.title);
      rows.push({ label, html: detail, groups });
    } else rows.push({ label, html: detail });
  });
  return rows;
}

/** Icon for a product-details row (PCR design: Product Name = box, Scope = layers, Currency = calculator, Customization = sliders, support = users, Delivery = download). */
export function detailIcon(label: string): string {
  const l = label.toLowerCase();
  if (/name|title/.test(l)) return "i-box";
  if (/custom/.test(l)) return "i-sliders";
  if (/scope/.test(l)) return "i-layers";
  if (/currency/.test(l)) return "i-calc";
  if (/support|analyst|post-?sale/.test(l)) return "i-users";
  if (/deliver|format/.test(l)) return "i-download";
  return "i-file";
}

/**
 * Light typography of the design's detail cells: the lead phrase is bold, the rest is body text, a trailing parenthetical becomes a muted
 * "pd-note". Plain-text cells only (a cell that already carries markup is returned untouched, so CMS formatting always wins).
 * Currency: "US$ (Data can…)" -> <b>US$</b> <note>; Post-sale: "10-12 weeks of …" -> <b>10-12 weeks</b> of …; Delivery: "PDF and Excel format …" -> <b>PDF and Excel</b> format ….
 */
export function emphasise(label: string, html: string): string {
  if (/<[a-z][^>]*>/i.test(html.replace(/<br\s*\/?>/gi, ""))) return html;
  let t = html.replace(/\(([^()]{1,200})\)/g, '<span class="pd-note">($1)</span>');
  const l = label.toLowerCase();
  if (/currency/.test(l)) t = t.replace(/^\s*([^<(]+?)\s*(?=<span|$)/, "<b>$1</b> ");
  else if (/post-?sale|support/.test(l)) t = t.replace(/^\s*(\d+\s*[-–]\s*\d+\s*\w+)/, "<b>$1</b>");
  else if (/deliver/.test(l)) t = t.replace(/^\s*(.+?)(\s+format\b)/i, "<b>$1</b>$2");
  return t.trim();
}
