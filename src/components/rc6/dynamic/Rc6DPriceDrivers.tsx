import { tr, type RcWords } from "@/lib/rc/tr";
/**
 * Price Drivers. Content = API `price_drivers_data` (HTML string, same convention as `pt_table_data`):
 * heading -> body -> "Bottom line..." paragraph. The static "Get Driver Analysis" CTA box follows.
 * The block is omitted by Rc6DPage when the field is empty. Styling lives in rc6d.css (.cms-html).
 */
import { markBottomLine, wrapTables } from "@/components/rc6/dynamic/cmsHtml";
// Old (2026-11-26): splitBottomLine pulled the "Bottom line" paragraph out and rendered it AFTER the body (moved content). Now rendered in place.

export default function Rc6DPriceDrivers({ name, html, w }: { name: string; html: string; w?: RcWords }) {
  const body = wrapTables(markBottomLine(html));
  return (
    <section id="drivers">
      <div className="rich-text cms-html" id="drivers-content" dangerouslySetInnerHTML={{ __html: body }} />

      <div className="cta-strip">
        <div><b>{tr(w, "driver_wise_impact_question", "Want the driver-wise impact behind the next quarter's outlook?")}</b><span>{tr(w, "full_report_driver_forecast", "The full report covers each driver and the short-term forecast.")}</span></div>
        <a href="#get-report" data-open-popup className="btn btn-primary" data-cta="drivers-end" data-popup-title={`${name} Price Drivers`}>{tr(w, "get_driver_analysis", "Get Driver Analysis")}</a>
      </div>
    </section>
  );
}
