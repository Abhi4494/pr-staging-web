/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, trAround, type RcWords } from "@/lib/rc/tr";
import type { ReactNode } from "react";

const ICONS: ReactNode[] = [
  <i key="ico0" className="rc-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 7h11l-3-3M17 17H6l3 3" /></svg></i>,
  <i key="ico1" className="rc-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></svg></i>,
  <i key="ico2" className="rc-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></svg></i>,
  <i key="ico3" className="rc-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /><path d="M19 20c0 1-2 2-5 2" /></svg></i>,
];

type KV = { key?: string; value?: string };
export type Rc6ProductDetail = {
  ChemicalFormula?: string; MolecularWeight?: string; CASNumber?: string; HSCode?: string;
  product_other_info_one?: KV[]; country_region?: KV[]; product_other_info_two?: KV[];
} | null;

const splitList = (v?: string) => (v ?? "").split(/,\s*|\s+and\s+/i).map((x) => x.trim()).filter(Boolean);
const clean = (v?: string) => (v ?? "").replace(/<\/?p[^>]*>/gi, "").trim();

/**
 * Dynamic product overview. upper/lower = API OtherDescription split on the PRICE_TREND_PRODUCT_DETAIL marker (done by the page);
 * the detail block is rendered from price_trend_product_detail and omitted when the product has none.
 */
export default function Rc6DProductOverview({ name, upperHtml, lowerHtml, detail, w }: { name: string; upperHtml: string; lowerHtml: string; detail: Rc6ProductDetail; w?: RcWords }) {
  const specs: Array<[string, string, boolean]> = detail
    ? [[tr(w, "chemical_formula", "Chemical Formula"), clean(detail.ChemicalFormula), true], [tr(w, "molecular_weight", "Molecular Weight"), clean(detail.MolecularWeight), false], [tr(w, "cas_number", "CAS Number"), clean(detail.CASNumber), false], [tr(w, "hs_code", "HS Code"), clean(detail.HSCode), false]]
    : [];
  const shownSpecs = specs.filter(([, v]) => v);
  const rows = (detail?.product_other_info_one ?? []).filter((r) => r?.key && r?.value);
  const regions = (detail?.country_region ?? []).filter((r) => r?.key && r?.value);
  const facts = (detail?.product_other_info_two ?? []).filter((r) => r?.key && r?.value);
  return (
    <section id="overview">
      <div className="section-head">
        <h2>{tr(w, "product_overview", "Product Overview")}</h2>
      </div>

      {upperHtml ? <div className="rich-text overview-text" id="overview-about" dangerouslySetInnerHTML={{ __html: upperHtml }} /> : null}

      {detail ? (
        <div className="pd" id="overview-detail">
          <h3 className="pd-title">{name} {tr(w, "product_detail", "Product Detail")}</h3>

          {shownSpecs.length > 0 ? (
            <div className="pd-specs">
              {shownSpecs.map(([k, v, html]) => (
                <div className="pd-spec" key={k}><span>{k}</span>{html ? <b dangerouslySetInnerHTML={{ __html: v }} /> : <b>{v}</b>}</div>
              ))}
            </div>
          ) : null}

          {rows.length > 0 ? (
            <dl className="pd-rows">
              {rows.map((r) => (
                <div className="pd-row" key={r.key}><dt>{r.key}</dt><dd>{r.value}</dd></div>
              ))}
            </dl>
          ) : null}
          <a className="pd-link" href="#get-report" data-open-popup data-cta="overview-suppliers">{tr(w, "request_full_supplier_list", "Request the full supplier list")} →</a>

          {regions.length > 0 ? (
            <>
              <h4 className="ov-sub">{trAround(w, "regional_coverage_of", "prices", name, "Regional Coverage of", "Prices")}</h4>{/* Old: Regional Coverage of {name} Prices (2026-12-04 -> static_words) */}
              <div className="rc" id="regional-coverage">
                <div className="rc-panels">
                  {regions.map((r) => (
                    <section className="rc-region" key={r.key}><h5>{r.key}</h5><ul className="rc-list">{splitList(r.value).map((c) => <li key={c}>{c}</li>)}</ul></section>
                  ))}
                </div>
              </div>
            </>
          ) : null}

          {facts.length > 0 ? (
            <div className="rc-facts">
              {facts.map((f, i) => (
                <div className="rc-fact" key={f.key}>{ICONS[i % ICONS.length]}<span>{f.key}</span><p>{f.value}</p></div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {lowerHtml ? <div className="rich-text overview-text overview-after" id="overview-process" dangerouslySetInnerHTML={{ __html: lowerHtml }} /> : null}
    </section>
  );
}
