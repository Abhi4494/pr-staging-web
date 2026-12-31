"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import { Pcr6FinalForm } from "@/components/pcr6/Pcr6Forms";
import { tr, trName } from "@/lib/pcr/tr";
import type { Pcr6Data } from "@/components/pcr6/types";

const Ic = ({ id }: { id: string }) => <svg className="ic" aria-hidden="true"><use href={`#${id}`} /></svg>;
const Head = ({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) => (
  <div className="section-head">
    {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
    <h2>{title}</h2>
    {lead ? <p className="lead">{lead}</p> : null}
  </div>
);

/* ---------------------------------------------------------------- How to order */
export function Pcr6Order({ d }: { d: Pcr6Data }) {
  const w = d.w;
  // titles reuse the keys the old OrderReport already reads; the one-line descriptions are v6-only keys (English fallback until the API has them)
  // API titles may carry their own leading number ("1 Select Your License Type"); the list already numbers itself with a CSS counter, so strip it (note at bottom)
  const noNum = (s: string) => s.replace(/^\s*\d+[.)]?\s+/, "");
  const steps: [string, string][] = [
    [noNum(tr(w, "select_license_type", "Select Your License Type")), tr(w, "license_type_step_description", "Review the Basic, Premium and Enterprise options and pick the one that fits your needs. Contact us for help choosing.")],
    [noNum(tr(w, "click_buy_now", "Click Buy Now")), tr(w, "buy_now_step_description", "Add the report and license to your cart, then review the order and adjust the license or quantity if needed.")],
    [noNum(tr(w, "complete_registration", "Complete Registration")), tr(w, "registration_step_description", "Enter your name, email and other details. If you already have an account, log in to speed things up.")],
    [noNum(tr(w, "choose_payment_method", "Choose Your Payment Method")), tr(w, "payment_step_description", "Select a secure payment option and finish the transaction on the encrypted checkout page.")],
    [noNum(tr(w, "confirm_purchase", "Confirm Your Purchase")), tr(w, "confirmation_step_description", "An order confirmation email from sales@procurementresource.com names your dedicated project manager and the delivery timeline.")],
    [noNum(tr(w, "access_your_report", "Access Your Report")), tr(w, "access_report_step_description", "Your project manager delivers the report within the timeline and stays in touch for post-purchase analyst support.")],
  ];
  return (
    <section id="order">
      <Head eyebrow={tr(w, "how_to_order", "How to Order")} title={tr(w, "how_to_order_your_report", "How to Order Your Report")} lead={tr(w, "six_steps_from_license_selection_to_report_delivery", "Six steps from license selection to report delivery.")} />
      <ol className="osteps">
        {steps.map(([t, p], i) => <li key={i}><h3 className="font-bold font-body">{t}</h3><p>{p}</p></li>)}
      </ol>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */
export function Pcr6Faq({ d }: { d: Pcr6Data }) {
  const w = d.w;
  const faqs = d.faqs.filter((f) => f?.faq_heading && f?.faq_content);
  if (!faqs.length) return null;
  return (
    <section id="faq">
      <Head eyebrow={tr(w, "faq", "FAQ")} title={`${d.fullName}: ${tr(w, "frequently_asked_questions", "Frequently Asked Questions")}`} />
      {faqs.map((f, i) => (
        <details key={f.id ?? i} open={i === 0}>
          <summary>{f.faq_heading}</summary>
          <div className="faq-a" dangerouslySetInnerHTML={{ __html: f.faq_content as string }} />
        </details>
      ))}
      <div className="hb" role="region" aria-labelledby="hb-title">
        <div className="hb-tx">
          <h3 id="hb-title">{tr(w, "need_more_help", "Need more help?")}</h3>
          <p>{tr(w, "share_your_capacity_location_and_technology_route_an", "Share your capacity, location and technology route. An analyst will come back with a tailored cost view.")}</p>
        </div>
        <div className="hb-act">
          <a className="btn btn-primary" href="#get-report" data-open-popup data-popup-kind="ask-an-analyst">{tr(w, "talk_to_an_analyst", "Talk to an analyst")}</a>
          <a className="hb-c" href="tel:+12542541750"><Ic id="i-users" />+1 254 254 1750</a>
          <a className="hb-c" href="mailto:sales@procurementresource.com"><Ic id="i-mail" />sales@procurementresource.com</a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Author */
const initialsOf = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0]?.toUpperCase()).join("");

export function Pcr6Author({ d }: { d: Pcr6Data }) {
  const w = d.w;
  const authors = d.authors ?? [];
  if (!authors.length) return null;
  return (
    <section id="author">
      <div className="section-head"><h2>{tr(w, "about_the_author", "About the Author")}</h2></div>
      {authors.map((a) => (
        <div key={a.id} style={{ marginBottom: 16 }}>
          <div className="author">
            <div className="author-photo">
              <div className="avatar">{initialsOf(a.author_name)}{a.profile_image ? <img src={a.profile_image} alt={a.author_name} width="384" height="384" loading="lazy" /> : null}</div>
              <span className="author-star" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8 6.6 19.7l1-6.1-4.4-4.3 6.1-.9z" /></svg></span>
            </div>
            <div className="author-body">
              <h3>{a.author_name}</h3>
              {a.designation ? <span className="role">{a.designation}</span> : null}
              <p>{a.short_description}</p>
              <div className="links">
                <a className="bio" href={`/author/${a.author_slug}`}>{tr(w, "read_full_bio", "Read Full Bio")} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
                {a.linkedin_url ? <a className="in" href={a.linkedin_url} target="_blank" rel="noopener" aria-label={`${a.author_name} on LinkedIn`} title="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg></a> : null}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ---------------------------------------------------------------- Why Procurement Resource */
export function Pcr6Why({ d }: { d: Pcr6Data }) {
  const w = d.w;
  const cards: [string, string, string][] = [
    ["i-calc", tr(w, "comprehensive_cost_model", "Comprehensive Cost Model"), tr(w, "expenses_on_raw_materials_labor_and_technology_are", "Expenses on raw materials, labor and technology are broken down, with clear pathways to savings.")],
    ["i-bars", tr(w, "capex_and_opex_benchmarks", "Capex and Opex Benchmarks"), tr(w, "capital_and_operating_expenses_are_measured_per_unit", "Capital and operating expenses are measured per unit of production against industry benchmarks.")],
    ["i-db", tr(w, "supplier_insights", "Supplier Insights"), tr(w, "an_in_depth_supplier_database_and_leading_manufacturers", "An in-depth supplier database and leading manufacturers support better sourcing decisions.")],
    ["i-factory", tr(w, "feasible_plant_layout", "Feasible Plant Layout"), tr(w, "a_practical_layout_for_your_production_needs_keeps", "A practical layout for your production needs keeps the process smooth and the cash cost of production low.")],
  ];
  return (
    <section id="why">
      <Head eyebrow={tr(w, "why_us", "Why Us")} title={tr(w, "why_procurement_resource", "Why Procurement Resource?")} lead={trName(w, "beyond_the_should_cost_of_product_name_you", `Beyond the should-cost of ${d.productName}, you get detailed intelligence on every aspect of the production process.`, d.productName)} />
      <div className="stats">
        <div className="stat"><b>{d.whyStats?.priceTrends ?? "1000+"}</b><small>{tr(w, "price_trends_tracked", "Price trends tracked")}</small></div>
        <div className="stat"><b>{d.whyStats?.costReports ?? "2000+"}</b><small>{tr(w, "production_cost_reports", "Production cost reports")}</small></div>
        <div className="stat"><b>{d.whyStats?.plantReports ?? "3000+"}</b><small>{tr(w, "plant_project_reports", "Plant project reports")}</small></div>
      </div>
      <div className="cards">
        {cards.map(([ic, t, p], i) => <div className="card" key={i}><div className="ico"><Ic id={ic} /></div><h3 className="font-bold font-body">{t}</h3><p>{p}</p></div>)}
      </div>
      <div className="why-cta">
        <a href="#get-report" data-open-popup data-popup-kind="ask-an-analyst" className="btn btn-primary">{tr(w, "talk_to_an_analyst_2", "Talk to an Analyst")}</a>
        <a href="/methodology" target="_blank" rel="noopener" className="btn btn-outline">{tr(w, "see_our_methodology", "See Our Methodology")} ↗</a>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Clients (logo marquee + testimonials; static data, user decision 2026-12-17) */
const CLIENT_BASE = "https://adminportal-new.procurementresource.com/uploaded-files/client/";
const CLIENTS: [string, string][] = [
  ["ITC", "imageurl-1772714195786-46400073-itc.webp"], ["Nestlé", "imageurl-1772714178418-833224923-Nestlé.webp"], ["GMR", "imageurl-1772714126961-224554219-gmr.webp"],
  ["Shell", "ImageUrl-1768198848555-782566071-shell.webp"], ["Veolia", "ImageUrl-1767689734723-808769960-Veolia.webp"], ["UPM-Kymmene", "ImageUrl-1767689722584-14551431-UPM-Kymmene-Oyj-Technology.webp"],
  ["Syngenta", "ImageUrl-1767689709161-957900573-Syngenta.webp"], ["Sulzer", "ImageUrl-1768198866374-215517815-suzler.webp"], ["SPIC", "ImageUrl-1768198884364-440939576-image 429.webp"],
  ["SK enmove", "ImageUrl-1767689655219-683653307-SK-ENMOVE.webp"], ["SES Water", "ImageUrl-1767689623278-826216687-SES-Water.webp"], ["Roche", "ImageUrl-1767689565518-401024168-Roche-Products-Limited.webp"],
  ["Rio Tinto", "ImageUrl-1767689550358-489983426-RioTinto.webp"], ["Perfetti Van Melle", "ImageUrl-1767689532728-179436172-Perfetti-Van.webp"], ["Marinochem", "ImageUrl-1767689517681-304905306-Marinochem.webp"],
  ["Mada Gypsum", "ImageUrl-1767689498460-642112555-Mada-Gypsum.webp"], ["Kingfisher", "ImageUrl-1767689481621-153482846-Kingfisher.webp"], ["Kennametal", "ImageUrl-1767689463451-917925528-Kennametal.webp"],
  ["Johns Hopkins", "ImageUrl-1767689445864-412062675-Johns-Hopkins.webp"], ["Honda", "ImageUrl-1767689414517-571133514-Honda.webp"], ["Hitachi Energy", "ImageUrl-1767689396643-215439689-Hitachi-Energy.webp"],
  ["Hindustan Unilever", "imageurl-1772714338162-948645005-Unilever.webp"], ["ANSA McAL", "ImageUrl-1767689200737-646502758-ANSA-MCAL.webp"], ["Ashirvad Pipes", "ImageUrl-1767689214806-680070910-ASHIRVAD PIPES.webp"],
  ["Bannerman Energy", "ImageUrl-1767689232405-982731408-Bannerman-Energy.webp"], ["BASF", "ImageUrl-1767689251316-209145854-BASF-SE.webp"], ["Dhunseri Ventures", "ImageUrl-1767689274143-582497917-Dhunseri-Ventures.webp"],
  ["Duksan", "ImageUrl-1767689294138-664204738-DUKSAN.webp"], ["Glenmark", "ImageUrl-1767689311822-614514288-Glenmark.webp"], ["Groupe Atlantic", "ImageUrl-1767689330366-5146373-Groupe-Atlantic.webp"],
  ["Hanil Industrial Chemical", "ImageUrl-1767689361569-36240891-Hanil-Industrial-Chemical.webp"],
];
const TESTIMONIALS: { text: string; role: string; org: string }[] = [
  { text: "We have been working with Procurement Resource for over two years now. These guys can provide data for any market in any country. I have given them numerous challenging assignments to work upon and have been quite impressed with their approach and results.", role: "Procurement Manager", org: "Large Indian Conglomerate and a known FMCG Brand" },
  { text: "When we started our Betaine manufacturing operations in Brazil, we were struggling to identify suppliers and benchmark our procurement costs vs other players already in the market. Procurement Resource helped us understand the market in Latin America, the key suppliers, how others were getting products, and even helped us in negotiating prices.", role: "Director (Manufacturing)", org: "Global FMCG Giant" },
  { text: "I would like to recognize quality of work done by your team on VIP (Value Improvement Program) for Purplle Private brand Packaging portfolio. Your team helped us in identifying right suppliers, collected Vendor related data, floating inquiry, price comparison+benchmarking. This has helped us achieve a significant cost saving.", role: "Rupesh Aggarwal", org: "Co-Founder & CEO" },
];

function Logo({ name, file }: { name: string; file: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="client">
      {failed ? <span>{name}</span> : <img src={CLIENT_BASE + file} alt={name} loading="lazy" referrerPolicy="no-referrer" width={192} height={64} onError={() => setFailed(true)} />}
    </div>
  );
}

export function Pcr6Clients({ d }: { d: Pcr6Data }) {
  const w = d.w;
  const half = Math.ceil(CLIENTS.length / 2);
  const rows = [CLIENTS.slice(0, half), CLIENTS.slice(half)];
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setCur((c) => (c + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused, n]);
  return (
    <section id="clients">
      <div className="clients-panel">
        <div className="clients-head">
          <h2>{tr(w, "our_clients", "Our Clients")}</h2>
          <p>{tr(w, "trusted_by_leading_companies_across_chemicals_energy_mining", "Trusted by leading companies across chemicals, energy, mining, FMCG and more")}</p>
        </div>
        {rows.map((list, ri) => (
          <div className={"marquee" + (ri === 1 ? " rev" : "")} key={ri}>
            <div className="track">
              {[...list, ...list].map(([name, file], i) => <Logo key={i} name={name} file={file} />)}
            </div>
          </div>
        ))}
        <div className="tslider" id="tslider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={"tslide" + (i === cur ? " on" : "")}><div className="qm">“</div><p>{t.text}</p><cite><b>{t.role}</b>{t.org}</cite></div>
          ))}
          <div className="tctrl">
            <button type="button" aria-label="Previous testimonial" onClick={() => setCur((c) => (c - 1 + n) % n)}>‹</button>
            <div className="dots">{TESTIMONIALS.map((_, i) => <i key={i} className={i === cur ? "on" : ""} onClick={() => setCur(i)} />)}</div>
            <button type="button" aria-label="Next testimonial" onClick={() => setCur((c) => (c + 1) % n)}>›</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Methodology & Disclaimer */
export function Pcr6Method({ d }: { d: Pcr6Data }) {
  const w = d.w;
  const cards: [string, string, string][] = [
    ["i-calc", tr(w, "how_the_cost_model_is_built", "How the cost model is built"), tr(w, "costs_are_built_from_the_process_flow_and", "Costs are built from the process flow and material balance, then priced with raw material, utility, labor and equipment inputs for the selected location and quarter.")],
    ["i-sliders", tr(w, "assumptions_and_customization", "Assumptions and customization"), tr(w, "capacity_location_input_prices_and_financing_assumptions_are", "Capacity, location, input prices and financing assumptions are stated in the report and can be adjusted on request.")],
    ["i-alert", tr(w, "disclaimer", "Disclaimer"), tr(w, "figures_are_indicative_estimates_for_planning_and_benchmarking", "Figures are indicative estimates for planning and benchmarking. Actual costs vary with capacity, location, technology and market conditions, so investment decisions benefit from independent advice.")],
  ];
  return (
    <section id="method-info">
      <Head eyebrow={tr(w, "transparency", "Transparency")} title={tr(w, "methodology_disclaimer", "Methodology & Disclaimer")} />
      <div className="cards mcards">
        {cards.map(([ic, t, p], i) => <div className="card" key={i}><div className="ico"><Ic id={ic} /></div><h3 className="font-bold font-body">{t}</h3><p>{p}</p></div>)}
      </div>
      <a className="pd-link" style={{ marginTop: 14 }} href="/methodology/production-cost-report" target="_blank" rel="noopener">{tr(w, "read_the_full_methodology", "Read the full methodology")} ↗</a>
    </section>
  );
}

/* ---------------------------------------------------------------- Final CTA */
export function Pcr6FinalCta({ d }: { d: Pcr6Data }) {
  const w = d.w;
    return (
    <section className="final" id="final-cta">
      <div className="container final-grid">
        <div>
          <h2>{tr(w, "plan_your", "Plan Your")} {d.productName} {tr(w, "plant_on_facts_get_the_cost_report_first", "Plant on Facts. Get the Cost Report First.")}</h2>
          <p>{trName(w, "get_process_level_costs_capex_opex_and_analyst", `Get process-level costs, capex, opex and analyst insight on ${d.productName} production before your next investment or sourcing decision.`, d.productName)}</p>
          <ul className="checks">
            <li>{tr(w, "free_sample_on_request", "Free sample on request")}</li>
            <li>{tr(w, "tailored_to_your_capacity_and_location", "Tailored to your capacity and location")}</li>
            <li>{tr(w, "analyst_support_after_delivery", "Analyst support after delivery")}</li>
          </ul>
        </div>
        <div className="form-card">
          <div className="form-wrap">
            <p className="fh" id="callback-form-title">{tr(w, "request_a_callback", "Request a Callback")}</p>
            <p className="fsub">{tr(w, "quick_form_we_will_reach_out_shortly", "Quick form. We will reach out shortly.")}</p>
            <Pcr6FinalForm reportId={d.id} reportName={d.productName} w={w} />
          </div>
        </div>
      </div>
    </section>
  );
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * The static / semi-static sections under every tab. Each export is one <section id="…"> whose id matches an entry of the sidebar.
 * - Pcr6Order / Pcr6Why / Pcr6Method: copy is read with tr(w, key, English fallback) so it follows the API `static_words` language.
 * - Pcr6Faq: drops entries with an empty heading/body, opens the first <details> by default. The answer is CMS HTML, injected with
 *   dangerouslySetInnerHTML into `.faq-a`.
 * - Pcr6Author: initials in `.avatar` are the fallback; if `profile_image` exists the <img> is layered on top by CSS.
 * - Pcr6Clients (the only stateful one):
 *     * logos: CLIENTS is split in two halves -> two marquee rows (the second has class `rev` = scrolls the other way). Each row renders
 *       its list TWICE ([...list, ...list]) so the CSS animation can translate by -50% and loop seamlessly.
 *     * <Logo> falls back to the company NAME as text if the image 404s (`failed` state via onError).
 *     * testimonial slider: `cur` = visible slide, auto-advance every 7s with setInterval; hovering pauses it (`paused` state);
 *       the effect cleans its interval on pause/unmount. Prev/Next use modular arithmetic `(c - 1 + n) % n` so it wraps.
 * - Pcr6FinalCta: hosts Pcr6FinalForm ("Request a Callback"); the heading is built from before/after keys around the product name
 *   (word order differs between languages, so the product name is inserted between two translatable parts).
 */

/*
 * NOTE 1 (2026-12-22, PCR v6): copy changes vs Mcr6Info, taken from the PCR sample (default text only — every string is still a tr() key with
 * an English fallback): Why lead ("Beyond the should-cost of … every aspect of the production process"), Methodology card 1 + disclaimer
 * ("cost model", no machinery/capital wording), methodology link -> /methodology/production-cost-report, Final CTA title ends "Get the Cost
 * Report First" and its lead is split around the product name (final_lead_before / final_lead_after — word order differs per language).
 * Order / FAQ / Author / Clients / the Why stat+card text are identical in the sample and unchanged. Forms get the PRODUCT name as CRM resource name.
 */


/* NOTE (2026-12-23): PCR static-word keys remapped to the real API keys (same English text). Old key -> new key:
 *   order_step_1_desc -> license_type_step_description
 *   order_step_2_desc -> buy_now_step_description
 *   order_step_3_desc -> registration_step_description
 *   order_step_4_desc -> payment_step_description
 *   order_step_5_desc -> confirmation_step_description
 *   order_step_6_desc -> access_report_step_description
 *   order_lead -> six_steps_from_license_selection_to_report_delivery
 *   need_more_help_text -> share_your_capacity_location_and_technology_route_an
 *   why_cost_model -> comprehensive_cost_model
 *   why_cost_model_text -> expenses_on_raw_materials_labor_and_technology_are
 *   why_benchmarks -> capex_and_opex_benchmarks
 *   why_benchmarks_text -> capital_and_operating_expenses_are_measured_per_unit
 *   why_supplier -> supplier_insights
 *   why_supplier_text -> an_in_depth_supplier_database_and_leading_manufacturers
 *   why_layout -> feasible_plant_layout
 *   why_layout_text -> a_practical_layout_for_your_production_needs_keeps
 *   talk_to_an_analyst_cap -> talk_to_an_analyst_2
 *   trusted_by_leading_companies -> trusted_by_leading_companies_across_chemicals_energy_mining
 *   method_how_built -> how_the_cost_model_is_built
 *   method_how_built_text -> costs_are_built_from_the_process_flow_and
 *   method_assumptions -> assumptions_and_customization
 *   method_assumptions_text -> capacity_location_input_prices_and_financing_assumptions_are
 *   disclaimer_text -> figures_are_indicative_estimates_for_planning_and_benchmarking
 *   read_full_methodology -> read_the_full_methodology
 *   final_title_before -> plan_your
 *   final_title_after -> plant_on_facts_get_the_cost_report_first
 *   final_check_1 -> free_sample_on_request
 *   final_check_2 -> tailored_to_your_capacity_and_location
 *   final_check_3 -> analyst_support_after_delivery
 *   quick_form -> quick_form_we_will_reach_out_shortly
 */
/* NOTE (2026-12-23): why_lead_before/why_lead_after and final_lead(_before/_after) replaced by the API's whole-sentence keys (product name already substituted) via trName(). Old code: lead={`${tr(w,"why_lead_before",...)} ${d.productName}${tr(w,"why_lead_after",...)}`}; final lead split around {d.productName}. */

/* NOTE (2026-12-23): noNum() strips a leading step number from the order-step titles (MCR API sends "1 Select Your License Type"); the .osteps CSS counter already numbers them. */
