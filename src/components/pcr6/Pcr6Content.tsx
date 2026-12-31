"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ctaSlots, emphasise, parseOverview, parseProductScope } from "@/components/pcr6/cmsParse";
import { usd } from "@/components/pcr6/pricingUtil";
import { tr } from "@/lib/pcr/tr";
import type { PcrWords } from "@/lib/pcr/tr";
import type { Pcr6Data } from "@/components/pcr6/types";

const Ic = ({ id }: { id: string }) => <svg className="ic" aria-hidden="true"><use href={`#${id}`} /></svg>;

function Cta({ label, title, text, btn, kind, outline, analyst }: { label: string; title: string; text: string; btn: string; kind: string; outline?: boolean; analyst?: boolean }) {
  return (
    <aside className="ov-cta" aria-label={label}>
      <div className="ov-tx"><b>{title}</b><span>{text}</span></div>
      {analyst
        ? <a className="pay-help" href="#get-report" data-open-popup data-popup-kind={kind}><Ic id="i-users" />{btn}</a>
        : <a href="#get-report" data-open-popup data-popup-kind={kind} className={"btn " + (outline ? "btn-outline" : "btn-primary")}>{btn}</a>}
    </aside>
  );
}

/** Report Overview (PCReportDescription): intro + one <article> per topic, the two inline CTA strips between them. See note 2. */
export function Pcr6Overview({ html, productName, w }: { html: string | null; productName: string; w?: PcrWords }) {
  // SSR + first client render = the raw CMS HTML (crawlable, no empty section); parsed into the design's topics after mount.
  const [parsed, setParsed] = useState<ReturnType<typeof parseOverview> | null>(null);
  useEffect(() => {
    setParsed(html ? parseOverview(html, { parameter: tr(w, "parameter", "Parameter"), details: tr(w, "details", "Details") }) : null);
  }, [html, w]);
  if (!html) return null;
  const { intro, topics, closing } = parsed ?? { intro: "", topics: [], closing: "" };
  const slots = ctaSlots(topics.length);
  return (
    <section id="overview">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "report_overview", "Report Overview")}</span>
        <h2>{productName} {tr(w, "production_cost_report", "Production Cost Report")} {tr(w, "overview", "Overview")}</h2>
      </div>
      {!parsed || (!intro && topics.length === 0) ? (
        <div className="rich-text ov-intro" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <>
          {intro ? <div className="rich-text ov-intro" dangerouslySetInnerHTML={{ __html: intro }} /> : null}
          <div className="ov-body">
            {topics.map((t, i) => (
              <React.Fragment key={i}>
                <article className="ov-topic" dangerouslySetInnerHTML={{ __html: t.html }} />
                {i === slots.sample && <Cta label="Free sample" title={tr(w, "see_the_report_before_you_buy", "See the report before you buy")} text={tr(w, "get_a_free_sample_to_check_the_structure", "Get a free sample to check the structure, depth and format.")} btn={tr(w, "get_free_sample", "Get Free Sample")} kind="sample" />}
                {i === slots.custom && <Cta label="Customization" title={tr(w, "need_the_model_for_your_own_plant", "Need the model for your own plant?")} text={tr(w, "share_your_capacity_and_location_and_our_analysts", "Share your capacity and location and our analysts will tailor the cost model.")} btn={tr(w, "request_customization", "Request customization")} kind="request-customisation" outline />}
              </React.Fragment>
            ))}
            {closing ? <div className="ov-closing" dangerouslySetInnerHTML={{ __html: closing }} /> : null}
          </div>
        </>
      )}
    </section>
  );
}

/** "<Product> Production Cost Report Scope and Details": the CMS TableData (Product Details) as icon rows, Scope as numbered groups. */
export function Pcr6Details({ tableHtml, d }: { tableHtml: string | null; d: Pcr6Data }) {
  const w = d.w;
  const [rows, setRows] = useState<ReturnType<typeof parseProductScope>>([]);
  useEffect(() => { setRows(tableHtml ? parseProductScope(tableHtml) : []); }, [tableHtml]);
  // SSR / pre-parse: render nothing here would shift the page, so the section is only hidden while there is no table at all.
  const all = useMemo(() => (rows.length && !rows.some((r) => /name|title/i.test(r.label)) ? [{ label: tr(w, "product_name", "Product Name"), html: d.productName }, ...rows] : rows), [rows, w, d.productName]);
  if (!tableHtml) return null;
  return (
    <section id="details">
      <div className="section-head">
        <h2>{d.productName} {tr(w, "production_cost_report", "Production Cost Report")} {tr(w, "scope_and_details", "Scope and Details")}</h2>
      </div>
      <div className="pd-wrap">
        <table className="pd-table">
          <caption className="sr">{d.fullName}: {tr(w, "product_details", "product details")}</caption>
          <thead><tr><th scope="col">{tr(w, "particulars", "Particulars")}</th><th scope="col">{tr(w, "details", "Details")}</th></tr></thead>
          <tbody>
            {all.map((r, i) => (
              <tr key={i} className={r.groups ? "pd-scope" : undefined}>
                {/* see note at bottom of file: row icons removed */}
                <th scope="row"><span className="pd-lb">{r.label}</span></th>
                <td>
                  {r.groups ? (
                    <ol className="st-list">
                      {r.groups.map((g) => (
                        <li className="st" key={g.n}>
                          <div className="st-h"><span className="st-n">{g.n}</span><strong className="st-t">{g.title}</strong></div>
                          {g.items.length ? <ul>{g.items.map((it, j) => <li key={j}>{it}</li>)}</ul> : null}
                        </li>
                      ))}
                    </ol>
                  ) : /name|title/i.test(r.label) ? <span className="pd-name" dangerouslySetInnerHTML={{ __html: r.html }} /> : <span dangerouslySetInnerHTML={{ __html: emphasise(r.label, r.html) }} />}
                  {/custom/i.test(r.label) ? <a className="pd-link" href="#get-report" data-open-popup data-popup-kind="request-customisation">{tr(w, "request_customization", "Request customization")} <span aria-hidden="true">→</span></a> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Cta label="Talk to an analyst" title={tr(w, "questions_on_scope_or_coverage", "Questions on scope or coverage?")} text={tr(w, "an_analyst_can_explain_what_the_report_covers", "An analyst can explain what the report covers and how it fits your plant.")} btn={tr(w, "talk_to_an_analyst", "Talk to an analyst")} kind="ask-an-analyst" analyst />
    </section>
  );
}

/** "Lithium Hexafluorophosphate Production by the <b>Wet Method</b>": bold the process after "by (the)/via/from/using"; no such word = plain title. */
function ProcessTitle({ name }: { name: string }) {
  const m = name.match(/^(.*?\b(?:by the|by|via|from|using)\s+)(.+)$/i);
  return m ? <>{m[1]}<b>{m[2]}</b></> : <>{name}</>;
}

/** Process-wise reports (pcr_report_list). Hidden when the product has none. */
export function Pcr6Process({ d }: { d: Pcr6Data }) {
  const w = d.w;
  if (!d.reports.length) return null;
  return (
    <section id="process" aria-labelledby="process-h">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "process_wise_reports", "Process-wise Reports")}</span>
        <h2 id="process-h">{tr(w, "production_cost_reports_by_process", `${d.productName} Production Cost Reports by Process`)}</h2>
      </div>
      <p className="pr-lead">{tr(w, "pick_the_manufacturing_route_that_matches_your_plant", "Pick the manufacturing route that matches your plant and request a free sample of its cost model.")}</p>
      <div className="prl-list">
        {d.reports.map((r, i) => (
          <article className="prl-row" key={r.id || i}>
            <span className="prl-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div className="prl-m">
              <h3 className="prl-t"><Link href={`/cost-analysis/${r.url}`} target="_blank" rel="noopener"><ProcessTitle name={r.name} /></Link></h3>
              <div className="prl-meta">
                {r.country ? <span className="prl-c"><Ic id="i-globe" />{r.country}</span> : null}
                {r.quarter ? <span className="prl-q">{r.quarter}</span> : null}
              </div>
            </div>
            {usd(r.price) ? (
              <div className="prl-p">
                <span>{tr(w, "basic_report_from", "Basic report from")}</span>
                <div><b>{usd(r.price)}</b>{r.strike > r.price ? <s>{usd(r.strike)}</s> : null}{r.discount > 0 ? <em className="prl-off">{r.discount}% {tr(w, "off", "OFF")}</em> : null}</div>
              </div>
            ) : <div className="prl-p" />}
            <button type="button" className="btn btn-primary prl-btn" data-open-popup data-popup-kind="report-sample" data-report-id={r.id} data-report-name={r.name}><Ic id="i-download" />{tr(w, "download_free_sample_2", "Download Free Sample")}</button>
          </article>
        ))}
      </div>
    </section>
  );
}

/** KeyQuestion CMS block ("How does our … Provide Exhaustive Data …?" + paragraphs), pasted as is inside the highlighted panel. */
export function Pcr6Depth({ html }: { html: string | null }) {
  if (!html || !html.trim()) return null;
  return (
    <section id="depth">
      <div className="deep" dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}

/** "Explore Other Production Cost Reports": related products, name = page link, the button opens the sample popup. Hidden when the API sends none. */
export function Pcr6Related({ d }: { d: Pcr6Data }) {
  const w = d.w;
  if (!d.related.length) return null;
  return (
    <section id="reports">
      <div className="sec-head-row">
        <div className="section-head">
          <span className="eyebrow">{tr(w, "related_reports", "Related Reports")}</span>
          <h2>{tr(w, "explore_other_production_cost_reports", "Explore Other Production Cost Reports")}</h2>
        </div>
        <Link className="btn btn-outline" style={{ padding: "9px 18px", fontSize: ".85rem" }} href="/production-cost-report-store" target="_blank" rel="noopener">{tr(w, "view_all", "View All")} ↗</Link>
      </div>
      <div className="rr-grid">
        {d.related.map((r, i) => (
          <div className="rr" key={r.url || i}>
            <b><Link href={`/production-cost-report-store/${r.url}`} target="_blank" rel="noopener">{r.name}</Link></b>
            <button type="button" className="rr-btn" data-open-popup data-popup-kind="sample" data-product-id={r.id} data-product-name={r.name}>{tr(w, "request_sample_arrow", "Request sample →")}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

/*
 * NOTE 2 (2026-12-22, PCR v6): differences from Mcr6Content.tsx.
 * - No client fetch and no skeleton: PCR's overview / table / key-question arrive in the product-detail payload the SERVER layout already
 *   fetched, so they are props. cmsParse needs a DOM, so Pcr6Overview / Pcr6Details render the RAW HTML (overview) or nothing-extra (details)
 *   on the server + first client paint and swap to the parsed design after mount (useEffect) — no hydration mismatch, content stays in the HTML.
 * - Overview heading = "<Product> Production Cost Report Overview" (the sample), built from product name + two tr() words.
 * - Pcr6Details: Scope row -> numbered groups (parseProductScope), other rows get the design's bold-lead/muted-note typography (emphasise()).
 * - Pcr6Process: title links to /cost-analysis/<Url> (what the old Report list did); the sample button carries data-report-id/-name and
 *   opens the PCR-REPORT sample popup (see Pcr6Popup, kind "report-sample"). OLD design used a /cost-analysis/<Url>/requestsample link.
 * - Pcr6Related: needs an API list that does not exist yet (see Pcr6Container note 3); renders nothing for an empty list.
 * - MCR-only Pcr6KeyInsights / Pcr6Contents (TOC) are not part of the PCR page and are not copied.
 */


/* NOTE (2026-12-23): PCR static-word keys remapped to the real API keys (same English text). Old key -> new key:
 *   see_report_before_buy -> see_the_report_before_you_buy
 *   get_sample_check_structure -> get_a_free_sample_to_check_the_structure
 *   need_model_own_plant -> need_the_model_for_your_own_plant
 *   share_capacity_location -> share_your_capacity_and_location_and_our_analysts
 *   questions_on_scope -> questions_on_scope_or_coverage
 *   analyst_explain_coverage -> an_analyst_can_explain_what_the_report_covers
 *   process_lead -> pick_the_manufacturing_route_that_matches_your_plant
 *   download_free_sample_cap -> download_free_sample_2
 *   explore_other_pcr -> explore_other_production_cost_reports
 */
/*
 * NOTE (2026-12-30): Particulars table left-column icons removed (user request). Old markup, to restore
 * (also re-add `detailIcon` to the cmsParse import at the top):
 * <th scope="row"><span className="pd-ic"><Ic id={detailIcon(r.label)} /></span><span className="pd-lb">{r.label}</span></th>
 */
