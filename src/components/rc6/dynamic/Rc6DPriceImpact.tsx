import { tr, trAround, type RcWords } from "@/lib/rc/tr";
import { wrapTables } from "@/components/rc6/dynamic/cmsHtml";

/**
 * Price Impact. Content = API `price_impact_data` (HTML string): heading -> body (h3 groups, lists, tables...).
 * Static "Discuss My Requirement" CTA box follows. Omitted by Rc6DPage when the field is empty.
 */
export default function Rc6DPriceImpact({ name, html, w }: { name: string; html: string; w?: RcWords }) {
  return (
    <section id="price-impact">
      <div className="rich-text cms-html" id="price-impact-content" dangerouslySetInnerHTML={{ __html: wrapTables(html) }} />

      <div className="cta-strip">
        <div><b>{trAround(w, "planning", "purchases", name, "Planning", "purchases for the coming quarter?")}</b><span>{tr(w, "analyst_contract_sourcing_options", "Talk to an analyst about contract timing and sourcing options.")}</span></div>
        <a href="#get-report" data-open-popup className="btn btn-primary" data-cta="impact-end" data-popup-title={`${name} Purchase Planning`}>{tr(w, "discuss_my_requirement", "Discuss My Requirement")}</a>
      </div>
    </section>
  );
}

/* Note 1 (2026-12-01): heading = `planning` + {name} + `purchases` split keys (trAround in src/lib/rc/tr.ts). The old combined key planning_soda_ash_purchases (hardcoded "Soda Ash") was dropped by the API. Old: <b>{tr(w, "planning_soda_ash_purchases", `Planning ${name} purchases for the coming quarter?`)}</b> */
