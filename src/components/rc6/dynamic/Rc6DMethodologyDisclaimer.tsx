/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- static design port: plain <a>/<img> kept 1:1 with the source markup */

import { tr, type RcWords } from "@/lib/rc/tr";

export default function Rc6DMethodologyDisclaimer({ w }: { w?: RcWords }) {
  return (
    <>
      
    <section id="method-info">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "transparency", "Transparency")}</span>
        <h2>{tr(w, "methodology_disclaimer", "Methodology & Disclaimer")}</h2>
      </div>
      <div className="cards mcards">
        <div className="card"><div className="ico"><svg className="ic" aria-hidden="true"><use href="#i-download" /></svg></div><h3>{tr(w, "how_we_collect_data", "How we collect data")}</h3><p>{tr(w, "data_collection_description", "Prices are gathered from trade and customs data, producer and distributor quotes, benchmark references and discussions with buyers and sellers, then cross-checked before publishing.")}</p></div>
        <div className="card"><div className="ico"><svg className="ic" aria-hidden="true"><use href="#i-trend" /></svg></div><h3>{tr(w, "how_we_forecast", "How we forecast")}</h3><p>{tr(w, "forecast_methodology_description", "Analysts combine recent price movement with feedstock and energy costs, supply-demand balance and end-use demand to set short-term and 12-month outlook ranges.")}</p></div>
        <div className="card"><div className="ico"><svg className="ic" aria-hidden="true"><use href="#i-alert" /></svg></div><h3>{tr(w, "disclaimer", "Disclaimer")}</h3><p>{tr(w, "disclaimer_description", "Figures are indicative benchmark averages for information only, not investment advice. Regional prices vary by Incoterm, grade and market conditions. Verify before you buy or trade.")}</p></div>
      </div>
      <a className="pd-link" style={{ marginTop: "14px" }} href="/methodology/price-trends">{tr(w, "read_full_methodology", "Read the full methodology")} ↗</a>
    </section>

    
    </>
  );
}

/* 2026-11-30 icons replaced with the new design's sprite icons (#i-download / #i-trend / #i-alert). Old emoji: 📥 How we collect data, 🔮 How we forecast, ⚠️ Disclaimer, as <div className="ico">EMOJI</div>. */
