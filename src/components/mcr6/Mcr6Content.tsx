"use client";
import React, { useMemo } from "react";
import { ctaSlots, groupToc, parseKeyInsights, parseOverview, parseToc } from "@/components/mcr6/cmsParse";
import { tr } from "@/lib/mcr/tr";
import type { McrWords } from "@/lib/mcr/tr";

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

/** Parenthetical asides in a details cell get the design's muted "pd-note" look, e.g. "(2019-2029)". Text nodes only — tags/attributes are left alone. */
const notes = (html: string) => html.replace(/(<[^>]*>)|\(([^()<>]{1,200})\)/g, (m, tag, inner) => (tag ? tag : `<span class="pd-note">(${inner})</span>`));

const Skeleton = () => (
  <div aria-busy="true">
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ height: 16, borderRadius: 6, background: "#ece8f8", margin: "14px 0", width: i === 2 ? "60%" : "100%" }} />
    ))}
  </div>
);

/** Report Overview: the CMS Description split into topics (one <article> per <h3>) with the two inline CTA strips between them. */
export function Mcr6Overview({ html, loading, reportName, w }: { html: string | null; loading: boolean; reportName: string; w?: McrWords }) {
  const { intro, topics, closing } = useMemo(() => (html ? parseOverview(html, { parameter: tr(w, "parameter", "Parameter"), details: tr(w, "details", "Details") }) : { intro: "", topics: [], closing: "" }), [html, w]);
  const slots = ctaSlots(topics.length);
  return (
    <section id="overview">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "report_overview", "Report Overview")}</span>
        {/* 2026-12-21 (note C): reportName already ends in "Report" -> do not repeat it ("...Project Report Report Overview") */}
        <h2>{reportName} {/report\s*$/i.test(reportName) ? tr(w, "report_overview", "Report Overview").replace(/^report\s+/i, "") : tr(w, "report_overview", "Report Overview")}</h2>
      </div>
      {loading ? <Skeleton /> : !html || (!intro && topics.length === 0) ? (
        html ? <div className="ov-body" dangerouslySetInnerHTML={{ __html: html }} /> : <p className="lead">{tr(w, "no_report_summary_found", "No Report Summary found for given criteria.")}</p>
      ) : (
        <div className="ov-body">
          {intro ? <div dangerouslySetInnerHTML={{ __html: intro }} /> : null}
          {topics.map((t, i) => (
            <React.Fragment key={i}>
              <article className="ov-topic" dangerouslySetInnerHTML={{ __html: t.html }} />
              {i === slots.sample && <Cta label="Free sample" title={tr(w, "see_the_report_before_you_buy", "See the report before you buy")} text={tr(w, "get_a_free_sample_to_check_the_structure", "Get a free sample to check the structure, depth and format.")} btn={tr(w, "get_free_sample", "Get Free Sample")} kind="sample" />}
              {i === slots.custom && <Cta label="Customization" title={tr(w, "need_the_model_for_your_own_plant", "Need the model for your own plant?")} text={tr(w, "share_your_capacity_and_location_and_our_analysts", "Share your capacity and location and our analysts will tailor the cost model.")} btn={tr(w, "request_customization", "Request customization")} kind="request-customisation" outline />}
            </React.Fragment>
          ))}
          {closing ? <div className="ov-closing" dangerouslySetInnerHTML={{ __html: closing }} /> : null}
        </div>
      )}
    </section>
  );
}

/** "Key Insights and Report Highlights": the CMS TableData as the design's icon rows. */
export function Mcr6KeyInsights({ tableHtml, reportName, w }: { tableHtml: string | null; reportName: string; w?: McrWords }) {
  // the CMS table also carries one row per license price ("BASIC | USD 2999" …) — the design shows prices in the pricing cards only
  const rows = useMemo(() => (tableHtml ? parseKeyInsights(tableHtml).filter((r) => !/^(basic|premium|enterprise)$/i.test(r.label)) : []), [tableHtml]);
  if (!rows.length) return null;
  const hasTitle = rows.some((r) => /title/i.test(r.label));
  const all = hasTitle ? rows : [{ label: tr(w, "report_title", "Report Title"), html: `<span class="pd-name">${reportName.replace(/</g, "&lt;")}</span>` }, ...rows];
  return (
    <section id="details">
      <div className="section-head">
        <h2>{reportName} {tr(w, "key_insights_and_report_highlights", "Key Insights and Report Highlights")}</h2>
      </div>
      <div className="pd-wrap">
        <table className="pd-table">
          <caption className="sr">{reportName}: {tr(w, "product_details", "product details")}</caption>
          <thead><tr><th scope="col">{tr(w, "report_features", "Report Features")}</th><th scope="col">{tr(w, "details", "Details")}</th></tr></thead>
          <tbody>
            {all.map((r, i) => (
              <tr key={i}>
                {/* see note 1 at bottom of file: row icons removed */}
                <th scope="row"><span className="pd-lb">{r.label}</span></th>
                <td>
                  {/title/i.test(r.label) ? <span className="pd-name" dangerouslySetInnerHTML={{ __html: r.html }} /> : <span dangerouslySetInnerHTML={{ __html: notes(r.html) }} />}
                  {/custom/i.test(r.label) ? <a className="pd-link" href="#get-report" data-open-popup data-popup-kind="request-customisation">{tr(w, "request_customization", "Request customization")} →</a> : null}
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

/** Table of Contents: numbered chapter tree parsed from the CMS TOC text; raw HTML fallback when it cannot be parsed. */
export function Mcr6Contents({ html, loading, reportName, w }: { html: string | null; loading: boolean; reportName: string; w?: McrWords }) {
  const lines = useMemo(() => (html ? parseToc(html) : []), [html]);
  const chapters = useMemo(() => groupToc(lines), [lines]);
  return (
    <section id="contents">
      <div className="section-head">
        <h2>{reportName} {tr(w, "table_of_contents", "Table of Contents")}</h2>
        <p className="lead">{tr(w, "chapter_wise_structure_of_the_full_report", "Chapter-wise structure of the full report.")}</p>
      </div>
      {loading ? <Skeleton /> : !html ? <p className="lead">{tr(w, "no_toc_found", "No Report table of content found for given criteria.")}</p> : chapters.length === 0 ? (
        <div className="ct-card" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <div className="ct-card">
          <ol className="ct-list">
            {chapters.map((c, i) => (
              <li className="ct-ch" key={i}>
                <div className="ct-h"><span className="ct-n">{c.line.num}</span><span className="ct-t">{c.line.text}</span></div>
                {c.subs.length > 0 && (
                  <ul className="ct-sub">
                    {c.subs.map((s, j) => (
                      <li key={j} className={s.depth >= 3 ? "l3" : "l2"}><span className="ct-sn">{s.num}</span><span className="ct-st">{s.text}</span></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
      <Cta label="Talk to an analyst" title={tr(w, "unsure_which_chapters", "Unsure which chapters fit your case?")} text={tr(w, "analyst_point_chapters", "An analyst can point you to the chapters that match your project.")} btn={tr(w, "talk_to_an_analyst", "Talk to an analyst")} kind="ask-an-analyst" analyst />
    </section>
  );
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * The three CMS-driven sections. Their HTML comes from the backend as strings, so most of the work is turning that HTML into the design.
 * All the parsing lives in cmsParse.ts (client-only, DOMParser); this file only renders the result.
 *
 * - Mcr6Overview: parseOverview() splits the Description on <h3>. intro = text before the first <h3>; every <h3> starts one <article
 *   class="ov-topic">; a leading <blockquote> becomes `closing` (shown after the topics). ctaSlots(n) decides where the two inline CTA
 *   strips go (after topic 5 and before the last one when there are >= 6 topics, one in the middle for 3-5, none below 3).
 *   `i === slots.sample` / `slots.custom` render the strip right after that topic. If parsing finds nothing it falls back to dumping
 *   the raw HTML so content is never lost.
 * - Mcr6KeyInsights: parseKeyInsights() turns the CMS "Particulars | Details" table into rows; license-price rows (Basic/Premium/
 *   Enterprise) are filtered out because pricing has its own section. If the CMS has no "Title" row, one is synthesised from the report
 *   name (HTML-escaped with replace(/</g,"&lt;") because it goes through dangerouslySetInnerHTML). `notes()` wraps "(…)" asides in a muted
 *   span, touching text nodes only (the regex skips anything that is a tag, so attributes are never rewritten).
 * - Mcr6Contents: parseToc() reads numbered lines ("2.1 Methodology"); groupToc() nests them under their level-1 chapter. Depth >= 3 gets
 *   class "l3" for deeper indentation. < 2 numbered lines parsed = raw HTML fallback.
 * - Cta(): one component, two looks. `analyst` = the pill link (.pay-help); otherwise a button. Both just carry data-open-popup so
 *   Mcr6Popup opens the matching popup.
 * - Skeleton: 3 grey bars while the client fetch is running (the content is null during SSR, so this is what SSR HTML contains).
 
 * - NOTE C (2026-12-21): the Overview <h2> is `${reportName} Report Overview`, but reportName (API BreadCrumb) already ends in "Report" for MCR
 *   ("...Manufacturing Plant Project Report"), so it printed "Report Report Overview". When reportName ends in "Report", a leading "Report " is
 *   dropped from the translated "Report Overview" label -> "...Project Report Overview" (the design sample). Other names / languages are unchanged.
 */

/*
 * NOTE 1 (2026-12-30): Key Insights table left-column icons removed (user request). Old markup, to restore
 * (also re-add `keyRowIcon` to the cmsParse import at the top):
 * <th scope="row"><span className="pd-ic"><svg className="ic" aria-hidden="true"><use href={`#${keyRowIcon(r.label)}`} /></svg></span><span className="pd-lb">{r.label}</span></th>
 */
