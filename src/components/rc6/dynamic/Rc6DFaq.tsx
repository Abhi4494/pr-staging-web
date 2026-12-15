/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, type RcWords } from "@/lib/rc/tr";

export type Rc6FaqItem = { q: string; a: string };

/** Dynamic FAQ from product_faqs (hidden by the page when empty). */
export default function Rc6DFaq({ name, faqs, w }: { name: string; faqs: Rc6FaqItem[]; w?: RcWords }) {
  return (
    <>
      
    <section id="faq">
      <div className="section-head">
        <span className="eyebrow">{tr(w, "faq", "FAQ")}</span>
        <h2>{name} {tr(w, "price_trend_faq", "Price Trend: Frequently Asked Questions")}</h2>
      </div>
      {faqs.map((f, i) => (
        <details key={i} open={i === 0}><summary>{f.q}</summary><div dangerouslySetInnerHTML={{ __html: f.a }} /></details>
      ))}
    </section>

  
    </>
  );
}
