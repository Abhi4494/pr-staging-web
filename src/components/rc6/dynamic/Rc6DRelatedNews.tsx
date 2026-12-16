/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, type RcWords } from "@/lib/rc/tr";

export type Rc6NewsItem = { id: string | number; title: string; url: string; image?: string | null; type: string };

/** Dynamic related news from the product's article_list (hidden by the page when empty). */
export default function Rc6DRelatedNews({ items, w }: { items: Rc6NewsItem[]; w?: RcWords }) {
  return (
    <>
      
    <section id="news">
      <div className="sec-head-row">
        <div className="section-head"><span className="eyebrow">{tr(w, "market_news", "Market News")}</span><h2>{tr(w, "related_news", "Related News")}</h2></div>
        <a className="btn btn-outline" style={{ padding: "9px 18px", fontSize: ".85rem" }} href="/news-and-articles" data-cta="news-all">{tr(w, "view_all", "View All")} ↗</a>
      </div>
      
      <div className="news-grid">
        {items.map((n, i) => (
          <a key={n.id} className="news" href={"/news-and-articles/" + n.url}>
            <div className="thumb">{n.image ? <img src={n.image} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <svg className="ic" aria-hidden="true"><use href={`#${["i-trend", "i-factory", "i-bars"][i % 3]}`} /></svg>}</div>
            <div className="nb"><span className="tag">{n.type}</span><h3>{n.title}</h3></div>
          </a>
        ))}
      </div>
    </section>

    
    </>
  );
}
