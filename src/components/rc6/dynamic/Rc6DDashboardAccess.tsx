/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- static design port: plain <a>/<img> kept 1:1 with the source markup */

import { tr, type RcWords } from "@/lib/rc/tr";

export default function Rc6DDashboardAccess({ name, w, includedImage }: { name?: string; w?: RcWords; includedImage?: string }) {
  // 2026-12-03: right card image comes from the API key `price_dashboard_image` (per-language); empty/missing (English, default) -> the static English image (see note 2).
  const includedSrc = includedImage && (includedImage.startsWith("/") || /^https?:\/\//i.test(includedImage)) ? includedImage : "/rc6/dashboard-included.webp";
  return (
    <>
      
    <section id="dashboard">
      <div className="section-head">
        <span className="eyebrow"><svg className="ic" aria-hidden="true"><use href="#i-bars" /></svg>{tr(w, "dashboard_access", "Dashboard Access")}</span>
        {/* 2026-12-04: split keys `explore_price_trend_dashboard_with_a` + highlighted `free_trial` (+ arrow). Missing keys -> the English text. Old (single key, highlight lost in translations): `explore_price_trend_dashboard_free_trial`, and before that the hardcoded English heading. */}
        <h2>{tr(w, "explore_price_trend_dashboard_with_a", "Explore Our Price Trend Dashboard with a")} <span className="hl-trial">{tr(w, "free_trial", "Free Trial")}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></h2>
        <p className="lead">{tr(w, "subscriber_login_register", "Already a subscriber? Log in to your dashboard. New here? Register and start benchmarking in minutes.")}</p>
      </div>
      <div className="dash-grid">
        <p className="dash-intro">{tr(w, "unlock_market_intelligence", "Unlock live price trends, historical data, supplier insights and analyst-backed intelligence to make smarter purchasing decisions.")}</p>
        <div className="dash-actions">
          <a className="btn btn-outline" href="/account/login" data-cta="dash-login">{tr(w, "login", "Login")}</a>
          <a className="btn btn-primary" href="https://www.procurementresource.com/account/registration" data-cta="dash-subscribe">{tr(w, "registration", "Registration")}</a>
        </div>
      </div>
      
      {/* 2026-12-01: dashboard preview split into two cards (see note 1 at bottom). */}
      <div className="dash-cards">
        <div className="dash-card">
          <h3 className="dash-card-title" title={`${name ? name + " " : ""}${tr(w, "historical_price_trends_forecast", "Historical Price Trends & Forecast")}`}>{name ? `${name} ` : ""}{tr(w, "historical_price_trends_forecast", "Historical Price Trends & Forecast")}</h3>{/* Old: hardcoded English "Historical Price Trends &amp; Forecast" (2026-12-04 -> static_words) */}
          <p className="dash-card-sub">{tr(w, "track_pricing_with_forecasts", "Track weekly, monthly, quarterly & yearly pricing with forecasts")}</p>
          <img className="dash-card-img" src="/rc6/dashboard-chart.webp" width="898" height="562" alt="Historical price trends and forecast chart by region: North America, Europe, Asia Pacific, Latin America and Middle East & Africa" decoding="async" loading="lazy" />
        </div>
        <div className="dash-card dash-card-incl">
          <img className="dash-card-img" src={includedSrc} width="884" height="782" alt="Price Trend Dashboard: what's included" decoding="async" loading="lazy" />
        </div>
      </div>

      {/* OLD single-image preview (kept for rollback, see note 1) */}
      <div className="dash-visual" hidden>
        <picture>
          <source media="(max-width:1020px)" srcSet="/rc6/dashboard-a.webp" width="480" height="798" />
          <img className="dash-img" src="/rc6/dashboard-b.webp" width="960" height="393" alt="Price Trend Dashboard preview: a historical price trends and forecast chart with weekly, monthly, quarterly and yearly views, next to the list of what the dashboard includes" decoding="async" loading="lazy" />
          {/* 2026-11-27: loading="lazy" added — this section is far below the fold, and the eager 275KB image competed with the first paint on slow mobile. width/height attrs + CSS height:auto reserve the box, so no layout shift. Images re-encoded lossy WebP q90 (275/284KB -> ~110KB each, PSNR ~41dB, visually identical); originals: dummy/rc-switch-perf/img/ + git history. */}
        </picture>
      </div>
    </section>

    
    </>
  );
}

/* NOTE 1 (2026-12-01): the dashboard preview was one baked image (dashboard-b.webp desktop / dashboard-a.webp <=1020px).
   Now: left card = live heading + sub-text + /rc6/dashboard-chart.webp, right card = /rc6/dashboard-included.webp, each with the
   gradient background in rc6d.css (.dash-cards). Rollback: remove the .dash-cards block and drop `hidden` from .dash-visual. */

/* NOTE 2 (2026-12-03): right card src = API `price_dashboard_image` (absolute URL or "/path"), falling back to /rc6/dashboard-included.webp
   when the key is missing/empty/not a usable URL, AND always for English: the API returns .../English.png for EN too, but Rc6DPage only passes the prop for non-EN langCode so the current local image stays (user spec 2026-12-03). Rollback: pass no `includedImage` prop from Rc6DPage. */
