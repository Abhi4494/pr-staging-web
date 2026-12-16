/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, trAround, type RcWords } from "@/lib/rc/tr";

import { wrapTables } from "@/components/rc6/dynamic/cmsHtml";

export type Rc6HistoricalPanel = { id: string | number; label: string; date: string; html: string };

/**
 * Dynamic quarterly updates. Latest write-up = API AnalyticsDescription (HTML, cleaned upstream);
 * historical tabs = API historical_price_trend, one panel per entry. The tab script (rc6d-interactions.ts)
 * builds the tab strip from the .qpanel elements; the whole block is omitted when there is no history.
 */
/** 2026-12-04 (temporary, until the backend sends the ending in sentence-middle form): the API value starts with a capital ("Price analysis…") but follows "Regional {name}", so lowercase an ASCII-capital first letter. CJK etc. untouched. */
function lowerFirstAfter(w?: RcWords): RcWords {
  const v = (w as Record<string, unknown> | undefined | null)?.price_trend_analysis_description;
  if (typeof v !== "string" || !/^[A-Z]/.test(v)) return w;
  return { ...(w as Record<string, string>), price_trend_analysis_description: v.charAt(0).toLowerCase() + v.slice(1) };
}

export default function Rc6DQuarterlyUpdates({ name, latestHtml, historical, w }: { name: string; latestHtml: string; historical: Rc6HistoricalPanel[]; w?: RcWords }) {
  return (
    <>
      
    <section id="updates">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "regional_price_updates", "Regional Price Updates")}</span>
        <h2>{trAround(w, "regional", "price_trend_analysis", name, "Regional", "Price Trend Analysis")}</h2>{/* Old: Regional {name} Price Trend Analysis */}
        <p className="lead">{trAround(lowerFirstAfter(w), "regional", "price_trend_analysis_description", name, "Regional", "price analysis covering the latest market developments, price movements, and trends across different regions. Updates are published periodically, with previous analyses available for reference.")}</p>{/* 2026-12-04: `regional` + {name} + `price_trend_analysis_description` (static_words). Old: Regional {name} price analysis covering the latest market developments, price movements, and trends across different regions. Updates are published periodically, with previous analyses available for reference. */}
      </div>

      
      {latestHtml ? (
        <div className="rich-text trend-latest" id="trend-latest" dangerouslySetInnerHTML={{ __html: wrapTables(latestHtml) }} />
      ) : null}

      {historical.length > 0 ? (
        <div className="qh" id="qh">
          <h2 className="qh-title">{trAround(w, "historical", "price_trend_analysis", name, "Historical", "Price Trend Analysis")}</h2>{/* Old: Historical {name} Price Trend Analysis */}
          <p className="qh-sub">{trAround(w, "explore_historical", "historical_price_movements_description", name, "Explore historical", "price movements and key market developments across different time periods.")}</p>{/* Old: Explore historical {name} price movements and key market developments across different time periods. */}
          <div className="q-tabs" id="q-tabs" role="tablist" aria-label="Select a quarter"></div>
          <div id="q-panels">
            {historical.map((q) => (
              <article key={q.id} className="qpanel" data-q={q.label} data-date={q.date} dangerouslySetInnerHTML={{ __html: wrapTables(q.html) }} />
            ))}
          </div>
        </div>
      ) : null}

      <div className="cta-strip">
        <div><b>{tr(w, "need_specific_region_prices", "Need prices for a specific region or an earlier period?")}</b><span>{tr(w, "regional_assessments_historical_data", "Our analysts share regional assessments and historical data on request.")}</span></div>
        <a href="#get-report" data-open-popup className="btn btn-primary" data-cta="updates-end" data-popup-title={`${name} Regional and Historical Prices`}>{tr(w, "request_price_data", "Request Price Data")}</a>
      </div>
    </section>

    
    </>
  );
}
