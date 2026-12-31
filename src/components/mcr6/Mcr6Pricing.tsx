"use client";
import Link from "next/link";
import { usd } from "@/components/mcr6/pricingUtil";
import { tr } from "@/lib/mcr/tr";
import type { CommonPricingPlan, SubFeature } from "@/interfaces";
import type { Mcr6Data } from "@/components/mcr6/types";

const FORMAT_BY_PLAN: Record<string, string> = { basic: "Online PDF Format", premium: "Downloadable PDF Format", enterprise: "Printable PDF Format (Optional)" };

const plain = (s: unknown) => (typeof s === "string" ? s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : "");

/** Flattens a sub-feature tree to tooltip rows (title + assigned flag). */
function flatten(subs: SubFeature[] | undefined, out: { t: string; y: boolean }[] = []) {
  (subs ?? []).forEach((s) => {
    out.push({ t: s.title, y: !!s.is_assigned });
    flatten(s.mrr_key_sub_childfeatures, out);
  });
  return out;
}

/** Canonical feature order of the design (the API returns plan_rule in id order, which reads as random). Unknown titles keep their API position after the known ones. */
const ORDER: [RegExp, number][] = [[/executive/i, 1], [/global market|market snapshot/i, 2], [/process flow/i, 3], [/project details/i, 4], [/utilit/i, 5], [/labou?r/i, 6], [/variable/i, 7], [/fixed/i, 8], [/conversion/i, 8.5], [/co-?product/i, 9], [/sales|administration/i, 10], [/production cost summary/i, 11], [/project economics/i, 12], [/report format/i, 13], [/technical support/i, 14]];
const rank = (t: string) => ORDER.find(([re]) => re.test(t))?.[1] ?? 99;
const sortRules = <T extends { title: string }>(rules: T[]) => rules.map((r, i) => [r, i] as const).sort((a, b) => rank(a[0].title) - rank(b[0].title) || a[1] - b[1]).map(([r]) => r);
const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

/** Compare-and-choose plan cards from the API license list (`pricingData` = plan_rule per license). Buy Now = the same link the old pricing card used. */
export default function Mcr6Pricing({ d }: { d: Mcr6Data }) {
  const w = d.w;
  const plans: CommonPricingPlan[] = d.pricing;
  if (!plans.length) return null;
  return (
    <section id="pricing">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "pricing", "Pricing")}</span>
        <h2>{tr(w, "compare_choose_report", "Compare and Choose the Right Report Version for You")}</h2>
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
                <Link href={{ pathname: "/purchase/buymrrreport", query: { reportid: d.id, licenseid: p.LicenseId } }} className={"btn " + (pop ? "btn-primary" : "btn-outline")}>{tr(w, "buy_now", "Buy Now")}</Link>
              </div>
              <ul className="feat" aria-label={`${titleCase(p.Name || "")} license includes`}>
                {sortRules(p.plan_rule ?? []).map((f, fi) => {
                  const subs = flatten(f.mrr_key_subfeatures);
                  const tipId = `tip-${key || pi}-${fi}`;
                  return (
                    <li className={(f.is_assigned ? "y" : "n") + (subs.length ? " hi" : "")} key={f.id ?? fi}>
                      <span className="ck"><svg className="ic" aria-hidden="true"><use href={f.is_assigned ? "#i-check" : "#i-x"} /></svg></span>
                      <span className="lb"><span className="sr">{f.is_assigned ? "Included: " : "Not included: "}</span>{f.title}</span>
                      {subs.length > 0 && (
                        <>
                          <button type="button" className="inf" aria-label={`What ${f.title} includes`} aria-describedby={tipId}>i</button>
                          <span className="tip" role="tooltip" id={tipId}><b>{f.title}</b>{subs.map((s, si) => <span key={si} className={s.y ? "y" : "n"}>{s.t}</span>)}</span>
                        </>
                      )}
                    </li>
                  );
                })}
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
