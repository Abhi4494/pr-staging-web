/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, type RcWords } from "@/lib/rc/tr";

export type Rc6Testimonial = { name: string; role: string; text: string };

/** Dynamic clients: logos (API client list, drawn by the marquee script from data-clients) + testimonials (API testimonial list). */
export default function Rc6DOurClients({ logos, testimonials, w }: { logos: Array<[string, string]>; testimonials: Rc6Testimonial[]; w?: RcWords }) {
  const clientsJson = JSON.stringify(logos);
  return (
    <>
      
    <section id="clients" data-clients={clientsJson}>
      <div className="clients-panel">
        <div className="clients-head">
          <h2>{tr(w, "our_clients", "Our Clients")}</h2>
          <p>{tr(w, "trusted_by_leading_companies", "Trusted by leading companies across chemicals, energy, mining, FMCG and more")}</p>
        </div>

        {logos.length > 0 ? (
          <>
            <div className="marquee"><div className="track" id="row1"></div></div>
            <div className="marquee rev"><div className="track" id="row2"></div></div>
          </>
        ) : null}

        {testimonials.length > 0 ? (
          <div className="tslider" id="tslider">
            {testimonials.map((t, i) => (
              <div key={i} className={"tslide" + (i === 0 ? " on" : "")}><div className="qm">“</div><p>{t.text}</p><cite><b>{t.name}</b>{t.role}</cite></div>
            ))}
            <div className="tctrl"><button type="button" id="tprev" aria-label="Previous testimonial">‹</button><div className="dots" id="tdots"></div><button type="button" id="tnext" aria-label="Next testimonial">›</button></div>
          </div>
        ) : null}
      </div>
    </section>

    
    </>
  );
}
