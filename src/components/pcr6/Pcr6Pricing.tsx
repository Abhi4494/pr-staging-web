"use client";
import Link from "next/link";
import { usd } from "@/components/pcr6/pricingUtil";
import { tr } from "@/lib/pcr/tr";
import type { CommonPricingPlan, PCRPlanRule, PCRSubFeature } from "@/interfaces";
import type { Pcr6Data } from "@/components/pcr6/types";

const FORMAT_BY_PLAN: Record<string, string> = { basic: "Online PDF Format", premium: "Downloadable PDF Format", enterprise: "Printable PDF Format (Optional)" };

const plain = (s: unknown) => (typeof s === "string" ? s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : "");

/** Flattens a PCR sub-feature tree (addon_subcategories -> pcr_key_sub_childfeatures) to tooltip rows (title + assigned flag). */
function flatten(subs: PCRSubFeature[] | undefined, out: { t: string; y: boolean }[] = []) {
  (subs ?? []).forEach((s) => {
    out.push({ t: (s.Title || "").trim(), y: !!s.is_assigned });
    flatten(s.pcr_key_sub_childfeatures, out);
  });
  return out;
}

/** Canonical feature order of the design (the API returns plan_rule in id order, which reads as random). Unknown titles keep their API position after the known ones. */
const ORDER: [RegExp, number][] = [[/executive/i, 1], [/global market|market snapshot/i, 2], [/process flow/i, 3], [/project details/i, 4], [/utilit/i, 5], [/labou?r/i, 6], [/variable/i, 7], [/fixed/i, 8], [/conversion/i, 8.5], [/co-?product/i, 9], [/sales|administration/i, 10], [/production cost summary/i, 11], [/project economics/i, 12], [/report format/i, 13], [/technical support/i, 14]];
const rank = (t: string) => ORDER.find(([re]) => re.test(t))?.[1] ?? 99;
export const sortRules = <T extends { title: string }>(rules: T[]) => rules.map((r, i) => [r, i] as const).sort((a, b) => rank(a[0].title) - rank(b[0].title) || a[1] - b[1]).map(([r]) => r); // MCR only — PCR keeps the API order (note 1)
const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

/** Compare-and-choose plan cards from the API license list (`pricingData` = plan_rule per license). Buy Now = the same link the old pricing card used. */
export default function Pcr6Pricing({ d }: { d: Pcr6Data }) {
  const w = d.w;
  const plans: CommonPricingPlan[] = d.pricing;
  const rulesOf = (p: CommonPricingPlan) => ((p.plan_rule ?? []) as unknown as PCRPlanRule[]).filter((r) => r && r.AddOnCategoryTitle);
  if (!plans.length) return null;
  return (
    <section id="pricing">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "pricing", "Pricing")}</span>
        <h2>{tr(w, "compare_and_choose_the_right_report_version_for", "Compare and Choose the Right Report Version for You")}</h2>
        <p className="lead">{tr(w, "one_report_three_levels_of_cost_detail_every", "One report, three levels of cost detail. Every license is a one-time purchase in USD.")}</p>
      </div>
      <div className="plans">
        {plans.map((p, pi) => {
          const key = (p.Name || "").toLowerCase();
          const pop = key === "premium";
          const price = Number(p.ClusterPrice);
          const strike = Number(p.StrikePrice);
          const save = strike > price ? strike - price : 0;
          const fmt = plain(p.Description) || FORMAT_BY_PLAN[key] || "";
          return (
            <div className={"plan" + (pop ? " pop" : "")} key={p.LicenseId || pi}>
              {pop ? <span className="plan-badge">{tr(w, "most_popular", "Most Popular")}</span> : null}
              {Number(p.DiscountPercent) > 0 ? <span className="plan-off">{p.DiscountPercent}% {tr(w, "off", "OFF")}</span> : null}
              <div className="plan-top">
                <h3>{titleCase(p.Name || "")}</h3>
                {fmt ? <p className="fmt">{fmt}</p> : null}
                <div className="pr"><b>{usd(price)}</b>{save > 0 ? <s>{usd(strike)}</s> : null}</div>
                <p className="pr-note">{save > 0 ? <><span className="save">{tr(w, "you_save", "You save")} {usd(save)}</span> · </> : null}{tr(w, "one_time_license", "One-time license")}</p>
                <Link href={{ pathname: "/purchase/BuyProduct", query: { ProductId: d.id, LicenseId: p.LicenseId } }} className={"btn " + (pop ? "btn-primary" : "btn-outline")}>{tr(w, "buy_now", "Buy Now")}</Link>
              </div>
              <ul className="feat" aria-label={`${titleCase(p.Name || "")} license includes`}>
                {rulesOf(p).map((f, fi) => {
                  const subs = flatten(f.addon_subcategories);
                  const tipId = `tip-${key || pi}-${fi}`;
                  // "partly included": the category is on, but only some of its sub-items are (design: class "p" + a "Partial" tag)
                  const partial = !!f.is_assigned && subs.some((x) => x.y) && subs.some((x) => !x.y);
                  // Delivery Format also lists what is delivered ("PDF Report + Dynamic Excel-Based Cost Model") under its name
                  const sub = /deliver|format/i.test(f.AddOnCategoryTitle) ? subs.filter((x) => x.y).map((x) => x.t).join(" + ") : "";
                  return (
                    <li className={(partial ? "p" : f.is_assigned ? "y" : "n") + (subs.length ? " hi" : "")} key={f.AddOnCategoryID ?? fi}>
                      <span className="ck"><svg className="ic" aria-hidden="true"><use href={f.is_assigned ? "#i-check" : "#i-x"} /></svg></span>
                      <span className="lb"><span className="sr">{partial ? "Partly included: " : f.is_assigned ? "Included: " : "Not included: "}</span>{f.AddOnCategoryTitle}{sub ? <small>{sub}</small> : null}</span>
                      {partial ? <em className="part">{tr(w, "partial", "Partial")}</em> : null}
                      {subs.length > 0 && (
                        <>
                          <button type="button" className="inf" aria-label={`What ${f.AddOnCategoryTitle} includes`} aria-describedby={tipId}>i</button>
                          <span className="tip" role="tooltip" id={tipId}><b>{f.AddOnCategoryTitle}</b>{subs.map((x, si) => <span key={si} className={x.y ? "y" : "n"}>{x.t}</span>)}</span>
                        </>
                      )}
                    </li>
                  );
                })}
                {(() => {
                  // plan-level flag (API `IsTechnicalSupportInclude`: "" = no, "Technical Support" = yes) shown as the last feature row, like the sample
                  const on = !!String((p as unknown as Record<string, unknown>).IsTechnicalSupportInclude ?? "").trim();
                  return (
                    <li className={on ? "y" : "n"}>
                      <span className="ck"><svg className="ic" aria-hidden="true"><use href={on ? "#i-check" : "#i-x"} /></svg></span>
                      <span className="lb"><span className="sr">{on ? "Included: " : "Not included: "}</span>{tr(w, "technical_support", "Technical Support")}</span>
                    </li>
                  );
                })()}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="pay-line">
        <span className="lk"><svg className="ic" aria-hidden="true"><use href="#i-lock" /></svg>{tr(w, "secure_checkout", "Secure checkout")}</span>
        <span className="p">Visa</span><span className="p">Mastercard</span><span className="p">Wire transfer</span><span className="p">Stripe</span>
        <span className="pay-cta">
          <span className="pay-q">{tr(w, "not_sure_which_version_fits", "Not sure which version fits?")}</span>
          <a className="pay-help" href="#get-report" data-open-popup data-popup-kind="ask-an-analyst"><svg className="ic" aria-hidden="true"><use href="#i-users" /></svg>{tr(w, "talk_to_an_analyst", "Talk to an analyst")}</a>
        </span>
      </div>
    </section>
  );
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * One card per license from the API (`pricingData`). Things that look odd but are intentional:
 * - ORDER / rank / sortRules: the API returns each plan's features in database-id order, which looks random. ORDER is a list of
 *   [regex, rank] pairs giving the design's canonical order; features are sorted by rank, and the original index is the tiebreaker
 *   (`|| a[1] - b[1]`) so unknown titles keep their API order AFTER the known ones (rank 99). Array.sort is stable but the explicit
 *   index makes the intent obvious.
 * - flatten(): a feature may have nested sub-features (`mrr_key_subfeatures` -> `mrr_key_sub_childfeatures`); they are flattened
 *   depth-first into tooltip rows, each with a ✓/✕ from `is_assigned`. A feature with sub-features gets an "i" button + tooltip.
 * - Money: Number(...) everywhere because the API may send strings. save = StrikePrice - ClusterPrice, shown only when positive.
 * - Format line: API Description (tags stripped by `plain`) wins; otherwise FORMAT_BY_PLAN fallback by plan name.
 * - "Premium" is always the highlighted "Most Popular" card (keyed on the name, not the position).
 * - Buy Now links to /purchase/buymrrreport?reportid=…&licenseid=… — the same URL the old pricing card used.
 */

/*
 * NOTE 1 (2026-12-22, PCR v6): differences from Mcr6Pricing. The PCR `price_section` plan_rule has another shape (PCRPlanRule:
 * AddOnCategoryTitle / is_assigned / addon_subcategories[].Title / pcr_key_sub_childfeatures) so flatten() and the list read those keys.
 * Features keep the API order (the sample lists them in that order; sortRules/ORDER above are the MCR leftovers and unused here).
 * Buy Now -> /purchase/BuyProduct?ProductId=<ProductID>&LicenseId=<license> — same URL as the old PCR pricing card (`ProductId` casing included).
 * Sample shows the discount badge / strike price / "You save" exactly like MCR; those come from DiscountPercent / StrikePrice, unchanged.
 */


/* NOTE (2026-12-23): PCR static-word keys remapped to the real API keys (same English text). Old key -> new key:
 *   compare_and_choose_report -> compare_and_choose_the_right_report_version_for
 *   pricing_lead -> one_report_three_levels_of_cost_detail_every
 *   not_sure_which_version -> not_sure_which_version_fits
 */