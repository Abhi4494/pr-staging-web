/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, type RcWords } from "@/lib/rc/tr";

export default function Rc6DToc({ hidden = [], w }: { hidden?: string[]; w?: RcWords }) {
  const show = (id: string) => !hidden.includes(id);
  return (
    <aside className="toc" aria-label={tr(w, "on_this_page", "On this page")}>
    <div className="toc-title">{tr(w, "on_this_page", "On this page")}</div>
    <ul id="toc-list">
      {show("snapshot") && <li><a href="#snapshot">{tr(w, "price_snapshot", "Price Snapshot")}</a></li>}
      {show("updates") && <li><a href="#updates">{tr(w, "regional_price_updates", "Regional Price Updates")}</a></li>}
      {show("drivers") && <li><a href="#drivers">{tr(w, "price_drivers_and_market_impact", "Price Drivers & Market Impact")}</a></li>}
      {show("dashboard") && <li><a href="#dashboard" className="toc-hot"><svg className="ic" aria-hidden="true"><use href="#i-gauge" /></svg><span>{tr(w, "dashboard_access", "Dashboard Access")}</span></a></li>}
      {show("price-impact") && <li><a href="#price-impact">{tr(w, "market_overview", "Market Overview")}</a></li>}
      {show("overview") && <li><a href="#overview">{tr(w, "product_overview", "Product Overview")}</a></li>}
      {show("faq") && <li><a href="#faq">{tr(w, "faq", "FAQ")}</a></li>}
      {show("author") && <li><a href="#author">{tr(w, "about_the_author", "About the Author")}</a></li>}
      {show("why") && <li><a href="#why">{tr(w, "why_procurement_resource", "Why Procurement Resource")}</a></li>}
      {show("clients") && <li><a href="#clients">{tr(w, "our_clients", "Our Clients")}</a></li>}
      {show("reports") && <li><a href="#reports">{tr(w, "related_commodities", "Related Commodities")}</a></li>}
      {show("news") && <li><a href="#news">{tr(w, "related_news", "Related News")}</a></li>}
      {show("method-info") && <li><a href="#method-info">{tr(w, "methodology_and_disclaimer", "Methodology & Disclaimer")}</a></li>}
      {/* Old (pre 2026-11-26 design): What's in the Report (#inside) and Other Reports (#other-reports) entries — sections removed from the page */}
    </ul>
    <div className="toc-actions">
      {/* Old: Methodology button removed in the 2026-11-26 design */}
      <a className="btn btn-primary cta-side" href="#get-report" data-open-popup data-cta="sidebar">{tr(w, "get_free_sample", "Get Free Sample")}</a>
      <div className="toc-login">
        <a href="/account/login" data-cta="sidebar-login">{tr(w, "login", "Login")}</a> ·
        <a href="https://www.procurementresource.com/account/registration" data-cta="sidebar-subscribe">{tr(w, "registration", "Registration")}</a>
      </div>
    </div>
  </aside>
  );
}
