import Link from "next/link";
import { Pcr6HeroForm } from "@/components/pcr6/Pcr6Forms";
import { lowestPlan, usd } from "@/components/pcr6/pricingUtil";
import { tr, localizeMonths } from "@/lib/pcr/tr";
import type { Pcr6Data } from "@/components/pcr6/types";

const Ic = ({ id, className = "ic" }: { id: string; className?: string }) => (
  <svg className={className} aria-hidden="true"><use href={`#${id}`} /></svg>
);

/** Breadcrumb bar + hero (H1, byline, quick actions, facts, lowest price, lead form). */
export default function Pcr6Hero({ d }: { d: Pcr6Data }) {
  const w = d.w;
  const author = d.authors?.[0];
  const low = lowestPlan(d.pricing);
  // "Title 2026: keywords…" -> first line = up to the first colon, highlighted second line = the rest (design's l1 / l2).
  const colon = d.h1.indexOf(":");
  const l1 = colon > 0 ? d.h1.slice(0, colon + 1) : d.h1;
  const l2 = colon > 0 ? d.h1.slice(colon + 1).trim() : "";
  // 2026-12-24: "Access Your Free" + product name + `production_cost_report_sample` (API: "Production Cost Report Sample" / translated). Old: fullName + tr("sample").
  const heroTitle = `${tr(w, "access_your_free", "Access Your Free")} ${d.productName} ${tr(w, "production_cost_report_sample", "Production Cost Report Sample")}`;
  return (
    <>
      <div className="crumb-bar">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              {d.crumbs.map((c, i) => (
                <li key={i} {...(c.isCurrent ? { "aria-current": "page" as const } : {})}>
                  {c.href && !c.isCurrent ? <Link href={c.href}>{c.name}</Link> : c.name}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      <section className="hero" id="top">
        <div className="container hero-grid hg-form">
          <div className="hero-copy">
            <h1>
              <span className="l1">{l1}</span>
              {l2 ? <> <span className="l2"><span className="hl">{l2}</span></span></> : null}
            </h1>
            <div className="byline">
              {author ? <span className="by-author"><svg className="by-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></svg><span>{tr(w, "written_by", "Author")} <b>{author.author_name}</b></span></span> : null}
              {d.lastUpdated ? <span className="upd"><span className="dot" aria-hidden="true"></span><span className="lbl">{tr(w, "last_updated", "Last updated")}</span><time>{localizeMonths(w, d.lastUpdated)}</time></span> : null}
            </div>
            <ul className="qa" aria-label="Quick actions">
              <li><a href="#get-report" data-open-popup data-popup-kind="sample"><Ic id="i-download" />{tr(w, "download_free_sample", "Download free sample")}</a></li>
              <li><a href="#get-report" data-open-popup data-popup-kind="request-customisation"><Ic id="i-sliders" />{tr(w, "request_customization", "Request customization")}</a></li>
              <li><a href="/methodology/production-cost-report" target="_blank" rel="noopener"><Ic id="i-file" />{tr(w, "methodology", "Methodology")}</a></li>
            </ul>
            <div className="hfacts" role="group" aria-label="Report facts">
              <span className="hf"><Ic id="i-check" />{tr(w, "trusted_by_clients", "Trusted by 200+ clients")}</span>
              <span className="hf"><Ic id="i-download" />{tr(w, "pdf_plus_excel", "PDF + Excel")}</span>
              <span className="hf"><Ic id="i-users" />{tr(w, "analyst_support", "10–12 weeks of analyst support")}</span>
            </div>
            {low ? (
              <div className="hero-price">
                <span className="hp-from">{tr(w, "basic_report_starts_from", "Basic report starts from")}<b>{usd(low.ClusterPrice)}</b></span>
                <span className="hp-links">
                  <a className="hp-link" href="#pricing">{tr(w, "compare_licenses", "Compare licenses")}</a>
                  <span className="hp-or">{tr(w, "or", "or")}</span>
                  <Link className="hp-link hp-buy" href={{ pathname: "/purchase/BuyProduct", query: { ProductId: d.id, LicenseId: low.LicenseId } }}><Ic id="i-cart" />{tr(w, "buy_now", "Buy Now")}</Link>
                </span>
              </div>
            ) : null}
          </div>

          <div className="form-card" id="get-report">
            <div className="form-wrap">
              <div className="fc-head"><p className="fc-title" id="hero-form-title">{heroTitle}</p></div>
              <Pcr6HeroForm reportId={d.id} reportName={d.productName} w={w} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * Pure server-safe component (no hooks): breadcrumb bar + dark hero.
 * - Title split: the API short title looks like "Report Name 2026: keywords…". We cut at the FIRST colon: the part up to and including
 *   it is `.l1` (big white line), the rest is `.l2` (smaller, gradient-highlighted second line). No colon = single line.
 * - `lowestPlan(d.pricing)` picks the cheapest valid plan for "Basic report starts from USD X". If no plan has a real price the whole
 *   price block is hidden (never shows "USD 0").
 * - Quick-action links use `data-open-popup` + `data-popup-kind`. They contain NO onClick: Pcr6Popup listens on the document for any
 *   click on such an element and opens the right popup. That keeps this file server-rendered and the links still crawlable (#get-report).
 * - Layout classes: `.hero-grid.hg-form` = two columns (copy | form card). `hg-form` also opts the hero out of the
 *   `.hero-grid:not(.hg-form)` rules that style the no-form hero variant.
 * - The form card (#get-report) is the anchor every "Get free sample" style link scrolls to. The form itself lives in Pcr6Forms.tsx.
 * - Responsive form layout (captcha + Send on one row, stacking rules) is CSS only: see the "hero form" block at the end of pcr6.css (src/components/pcr6/).
 */

/*
 * NOTE 1 (2026-12-22, PCR v6): differences from Mcr6Hero. Methodology link -> /methodology/production-cost-report. Buy Now ->
 * /purchase/BuyProduct?ProductId=<ProductID>&LicenseId=<lowest plan> (the URL the old PCR product pricing card builds; MCR used buymrrreport).
 * The hero form is Pcr6HeroForm (endpoint pcrproduct, ProductId); its CRM resource name is the PRODUCT name (d.productName), as the old
 * banner popup sends. `d.h1` = "<Product> <HeadingForProductionCost>" (what the old banner prints) — it only splits into two lines when it
 * contains a colon; the API has no longer SEO H1 ("... Report 2026: Production Process, Raw Materials, ...") yet, so the sample's two-line
 * heading appears once the backend supplies one (see Pcr6Container note 3).
 */
