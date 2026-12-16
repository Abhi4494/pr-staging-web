/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- static design port: plain <a>/<img> kept 1:1 with the source markup */

import { tr, type RcWords } from "@/lib/rc/tr";

export type Rc6WhyStats = { priceTrends: string; costReports: string; plantReports: string };

/** Backend count -> display value: floored to the hundred + "+" (1180 -> "1100+", 4680 -> "4600+", 3840 -> "3800+"). Invalid / under 100 -> fallback. */
export const roundStat = (n: unknown, fallback: string) => {
  const v = Number(n);
  return Number.isFinite(v) && v >= 100 ? `${Math.floor(v / 100) * 100}+` : fallback;
};

export default function Rc6DWhyProcurementResource({ stats, w }: { stats?: Rc6WhyStats; w?: RcWords }) {
  const st = stats ?? { priceTrends: "1000+", costReports: "2000+", plantReports: "3000+" };
  return (
    <>
      
    <section id="why">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "why_us", "Why Us")}</span>
        <h2>{tr(w, "why_procurement_resource", "Why Procurement Resource?")}</h2>
        <p className="lead">{tr(w, "decision_ready_intelligence", "We turn raw price data into clear, decision-ready intelligence for sourcing, finance and strategy teams.")}</p>
      </div>
      <div className="stats">
        <div className="stat"><b>{st.priceTrends}</b><small>{tr(w, "price_trends_tracked", "Price trends tracked")}</small></div>
        <div className="stat"><b>{st.costReports}</b><small>{tr(w, "production_cost_reports", "Production cost reports")}</small></div>
        <div className="stat"><b>{st.plantReports}</b><small>{tr(w, "plant_project_reports", "Plant project reports")}</small></div>
      </div>
      <div className="cards">
        <div className="card"><div className="ico"><svg className="ic" aria-hidden="true"><use href="#i-globe" /></svg></div><h3>{tr(w, "global_regional_coverage", "Global & Regional Coverage")}</h3><p>{tr(w, "regional_price_trend_coverage", "Price trends across Asia Pacific, Europe, North America, Latin America and Africa, with Incoterm-based assessments.")}</p></div>
        <div className="card"><div className="ico"><svg className="ic" aria-hidden="true"><use href="#i-bulb" /></svg></div><h3>{tr(w, "analyst_backed_insights", "Analyst-Backed Insights")}</h3><p>{tr(w, "trend_drivers_and_outlooks", "Every trend comes with the drivers behind it, plus short-term and long-term outlooks, not just numbers.")}</p></div>
        <div className="card"><div className="ico"><svg className="ic" aria-hidden="true"><use href="#i-db" /></svg></div><h3>{tr(w, "supplier_database", "Supplier Database")}</h3><p>{tr(w, "supplier_search_support", "Supplier search experts help your team compile and validate suppliers that match your requirements.")}</p></div>
        <div className="card"><div className="ico"><svg className="ic" aria-hidden="true"><use href="#i-sliders" /></svg></div><h3>{tr(w, "customizable_supported", "Customizable & Supported")}</h3><p>{tr(w, "tailored_reports_analyst_support", "Reports can be tailored to your needs, with data in USD or local currency and 360-degree analyst support after delivery.")}</p></div>
      </div>
      <div className="why-cta">
        <a href="#get-report" data-open-popup className="btn btn-primary" data-cta="why">{tr(w, "talk_to_an_analyst", "Talk to an Analyst")}</a>
        <a href="/methodology/price-trends" className="btn btn-outline" data-cta="why-methodology">{tr(w, "see_our_methodology", "See Our Methodology")} ↗</a>
      </div>
    </section>

    
    </>
  );
}
