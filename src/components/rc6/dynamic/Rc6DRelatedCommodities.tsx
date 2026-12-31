/* eslint-disable @next/next/no-html-link-for-pages -- plain <a> kept like the sibling v6 sections */

import { tr, type RcWords } from "@/lib/rc/tr";
import Rc6DRelatedLink from "./Rc6DRelatedLink";
/** Related commodities: up to 4 random other resource-center products from the SAME category (picked in Rc6DPage, hidden when none).
 * TODO(rc-v6 go-live): `url` currently targets the v6 preview route; repoint to the live resource-center URL when v6 ships. */
export type Rc6RelatedCommodity = { id: string | number; name: string; url: string; sampleUrl: string; dashboardUrl?: string };

export default function Rc6DRelatedCommodities({ items, w }: { items: Rc6RelatedCommodity[]; w?: RcWords }) {
  return (
    <section id="reports">
      <div className="sec-head-row">
        <div className="section-head">
          <span className="eyebrow">{tr(w, "related_commodities", "Related Commodities")}</span>
          <h2>{tr(w, "explore_other_commodities", "Explore Other Commodities")}</h2>
        </div>
        <a className="btn btn-outline" style={{ padding: "9px 18px", fontSize: ".85rem" }} href="/resource-center" data-cta="reports-all">{tr(w, "view_all", "View All")} ↗</a>
      </div>

      <div className="rr-grid">
        {items.map((p) => (
          <div className="rr" key={p.id}>
            {/* Old: <b><a href={p.url}>{p.name}</a></b> - logged-in users now go to the dashboard (Rc6DRelatedLink) */}
            <b><Rc6DRelatedLink href={p.url} dashboardHref={p.dashboardUrl || p.url}>{p.name}</Rc6DRelatedLink></b>
            {/* Request sample opens the lead popup (SEO feedback 2026-11-26) for THIS commodity: Rc6DPopup reads data-popup-name / data-popup-product-id.
                Old: <a className="rr-btn" href={p.sampleUrl} data-cta={`rr-${p.id}`}> (navigated to the /pricerequest page) — href kept as the no-JS fallback. */}
            <a className="rr-btn" href={p.sampleUrl} data-open-popup data-btn="Request sample" data-popup-name={p.name} data-popup-product-id={p.id} data-cta={`rr-${p.id}`}>{tr(w, "request_sample", "Request sample")} →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
