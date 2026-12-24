/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

import { tr, trAround, monthName, type RcWords } from "@/lib/rc/tr";

import { Fragment } from "react";
import Rc6DHeroForm from "./Rc6DHeroForm";

type Props = { productId: number; name: string; modifiedDate?: string | null; authors?: { name: string; slug?: string | null }[]; crumbName?: string; w?: RcWords; heading?: string | null; slug?: string; monthPrices?: Record<string, { value: string; note?: string; tone?: "up" | "down" | "flat" }> };

const FALLBACK_SUB = "Price Drivers, Supply Demand Analysis, Latest News, Historical Prices & Market Insights";
/** API Heading (text AFTER the product name, e.g. "Price Trend Analysis 2026: Market Insights, ...") -> line 1 = name + text up to and incl. the first ":", line 2 = the rest. No usable ":" -> the old hardcoded headline. */
function splitHeading(name: string, heading: string | null | undefined, year: number) {
  const full = (heading ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const i = full.search(/[:：]/);
  // 2026-12-04: also split at the full-width colon "：" (U+FF1A) — JA/ZH headings use it; ASCII-only indexOf(":") fell back to the English headline. Old: full.indexOf(":")
  if (i > 0 && i < full.length - 1) {
    const head = full.slice(0, i + 1).trim();
    const sub = full.slice(i + 1).trim();
    if (sub) return { l1: head.toLowerCase().startsWith(name.toLowerCase()) ? head : `${name} ${head}`, l2: sub };
  }
  return { l1: `${name} Price Trend ${year}:`, l2: FALLBACK_SUB };
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept (old English-only list), replaced by monthName()
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * Dynamic hero. Only the LEFT column changes (last-updated badge, H1 product name, author byline).
 * The KPI cards stay the design's static dummy (no API source yet) and the form card is UNTOUCHED (forms are still pending discussion).
 */
export default function Rc6DHero({ productId, name, modifiedDate, authors = [], crumbName, w, monthPrices, heading, slug }: Props) {
  // 2026-12-16: Subscribe Now opens the subscription form with this product preselected (?purl=<product url slug>; see SubscribeForm PurlPreselect). No slug -> plain link as before.
  // Old (absolute): `https://www.procurementresource.com/priceindex/subscription...` - relative now so dev/preview open their own form
  const subscribeHref = `/priceindex/subscription${slug ? `?purl=${encodeURIComponent(slug)}` : ""}`;
  const now = new Date();
  const year = now.getFullYear();
  const h1 = splitHeading(name, heading, year);
  // anchor = current month; +1 forecast (always locked), 0 current + -1 previous (price if available), -2 (always locked)
  const kpiCards = [1, 0, -1, -2].map((off) => {
    const d = new Date(now.getFullYear(), now.getMonth() + off, 1);
    const month = monthName(w, d.getMonth()); // 2026-12-03: translated month (API static_words), English fallback
    // Old: const month = MONTHS[d.getMonth()];
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    return { key, month, year: d.getFullYear(), label: `${month} ${d.getFullYear()}`, forecast: off === 1, price: off === 1 || off === -2 ? undefined : monthPrices?.[key] };
  });
  // 2026-12-15 (user/team): TWO banners. Any month with a price -> the original banner (KPI cards + trust strip below the hero).
  // No price at all (the API sends none yet) -> the no-price banner: quick-action buttons + Browse All Commodities / share row inside the hero, no KPI cards. The trust strip (four highlights) sits below the hero in BOTH banners (2026-12-16).
  // Automatic: nothing to flip when prices arrive. Spec/markup: dummy/rc6-banner-sample/sample.html.
  const hasPrices = kpiCards.some((c) => c.price);
  return (
    <>
      {/* Breadcrumb bar: its own lavender strip above the hero (revised design 2026-11-26; was inside the hero) */}
      <div className="crumb-bar"><div className="container"><nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/resource-center">Resource Center</a></li><li aria-current="page">{crumbName || name}</li></ol></nav></div></div>

<section className={`hero${hasPrices ? "" : " no-price"}`} id="top">
  {/* 2026-12-16: hero background graph (bars + line) removed per design - see note 5 */}
  <div className="container hero-grid">
    <div className="hero-copy">
      {/* Note 3: h1 comes from the API `Heading` (name + Heading, split at the first ":"); hardcoded line only as fallback */}
      <h1><span className="l1">{h1.l1}</span> <span className="l2"><span className="hl">{h1.l2}</span></span></h1>
      {authors.length > 0 || modifiedDate ? (
        <div className="byline">
          {/* Last-updated moved here from the badge above the heading (revised design 2026-11-26) */}
          {modifiedDate ? <span className="upd"><span className="dot" aria-hidden="true"></span><span className="lbl">{tr(w, "last_updated", "Last updated")}</span><time>{modifiedDate}</time></span> : null}
          {/* 2026-11-26 feedback: Last updated on the LEFT, Author on the RIGHT (was Author, then Last updated) */}
          {authors.length > 0 ? (
            <span className="by-author"><svg className="by-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></svg><span>{tr(w, "author", "Author")} <b>{authors.map((a, i) => (
              <Fragment key={`${a.name}-${i}`}>
                {i > 0 ? (i === authors.length - 1 ? " and " : ", ") : null}
                {/* same rule as the live RD banner: link each name to /author/<slug>, bare name when there is no slug */}
                {a.slug ? <a href={`/author/${a.slug}`} className="by-link">{a.name}</a> : a.name}
              </Fragment>
            ))}</b></span></span>
          ) : null}
        </div>
      ) : null}
      
      {hasPrices ? (
      <div className="kpis" aria-label={`Monthly ${name} price benchmark`}>
        {/* Cards are anchored on the CURRENT month (see note 2): [next month = forecast, current, previous, previous-to-previous] */}
        {kpiCards.map((c) => c.price ? (
          <div className="kpi" key={c.key}><small>{c.label}</small><b>{c.price.value}</b>{c.price.note ? <span className={c.price.tone || "flat"}>{c.price.note}</span> : null}</div>
        ) : (
          <div className="kpi locked" key={c.key} role="button" tabIndex={0} aria-label={`${c.forecast ? "Unlock price forecast" : "Unlock price"} for ${name}, ${c.label}`} data-open-popup data-btn={c.forecast ? "Unlock price forecast" : "Unlock price"} data-cta={`kpi-lock-${c.key}`} data-popup-title={`${name} Price${c.forecast ? " Forecast" : ""}: ${c.label}`}>
            <small>{c.month} {c.year}{c.forecast ? <i className="kstar" aria-hidden="true">*</i> : null}</small>
            <span><svg className="lk" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10" width="15" height="11" rx="2.8" fill="currentColor" /><path d="M8 10V7.6a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>{c.forecast ? `${tr(w, "unlock_price_forecast", "Unlock price forecast")}`.replace(/(\S+)$/, "*$1*") : tr(w, "unlock_price", "Unlock price")}</span>
          </div>
        ))}
      </div>
      ) : (
        <>
          {/* No-price banner (see hasPrices above). Download Price Sample + Ask an Analyst open the lead popup (same mechanism as the KPI cards); Subscribe + Methodology are plain links. */}
          <ul className="qa" aria-label="Quick actions">
            <li><a href="#get-report" data-open-popup data-cta="hero-sample" data-popup-title={`${name} Price Trend: Free Sample`} data-btn="Download price sample"><svg className="ic" aria-hidden="true"><use href="#i-download" /></svg>{tr(w, "download_price_sample", "Download Price Sample")}</a></li>
            {/* Old: href="https://www.procurementresource.com/priceindex/subscription" (no product) */}
            <li><a href={subscribeHref} target="_blank" rel="noopener" data-cta="hero-subscribe"><svg className="ic" aria-hidden="true"><use href="#i-trend" /></svg>{tr(w, "subscribe_now", "Subscribe Now")}</a></li>
            <li><a href="#get-report" data-open-popup data-cta="hero-analyst" data-popup-title={`${name} Price Trend: Ask an Analyst`} data-btn="Ask an analyst"><svg className="ic" aria-hidden="true"><use href="#i-users" /></svg>{tr(w, "ask_an_analyst", "Ask an Analyst")}</a></li>
            <li><a href="https://www.procurementresource.com/methodology/price-trends" target="_blank" rel="noopener" data-cta="hero-method"><svg className="ic" aria-hidden="true"><use href="#i-file" /></svg>{tr(w, "methodology", "Methodology")}</a></li>
          </ul>
          {/* 2026-12-16 (user/design): the four highlights moved BACK to the strip below the hero (see note 4); the hero now ends with Browse All Commodities + share icons. Old: the <ul className="hero-pts"> here (CSS .hero-pts kept in rc6d.css). */}
          <div className="hero-foot">
            <a className="hf-browse" href="https://www.procurementresource.com/resource-center" target="_blank" rel="noopener" data-cta="hero-browse">{tr(w, "browse_all_commodities", "Browse All Commodities")}<span className="arr" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></span></a>
            {/* hrefs below are the no-script fallback; Rc6DInteractions fills in the canonical URL + page title (data-share) */}
            <ul className="hf-share" aria-label="Share this page">
              <li className="lb" aria-hidden="true">{tr(w, "share", "Share")}:</li>
              <li><a href="https://www.facebook.com/sharer/sharer.php" data-share="facebook" target="_blank" rel="noopener" aria-label="Share on Facebook" title="Facebook" data-cta="hero-share" data-btn="Share on Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg></a></li>
              <li><a href="https://www.linkedin.com/sharing/share-offsite/" data-share="linkedin" target="_blank" rel="noopener" aria-label="Share on LinkedIn" title="LinkedIn" data-cta="hero-share" data-btn="Share on LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg></a></li>
              <li><a href="https://wa.me/" data-share="whatsapp" target="_blank" rel="noopener" aria-label="Share on WhatsApp" title="WhatsApp" data-cta="hero-share" data-btn="Share on WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg></a></li>
              <li><a href="https://x.com/intent/post" data-share="x" target="_blank" rel="noopener" aria-label="Share on X" title="X" data-cta="hero-share" data-btn="Share on X"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a></li>
              <li><a href="mailto:" data-share="email" aria-label="Share by email" title="Email" data-cta="hero-share" data-btn="Share by email"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6.5h18v11H3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M3.5 7l8.5 6.5L20.5 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></a></li>
            </ul>
          </div>
        </>
      )}
    </div>

    <div className="form-card" id="get-report">
      <div className="form-wrap">
        <div className="fc-head"><p className="fc-title">{trAround(w, "access_your_free", "price_sample", name, "Access Your Free", "Price Sample")}</p></div>
        <Rc6DHeroForm productId={productId} productName={name} sendText={tr(w, "send_request", "Send Request")} consent={tr(w, "secure_reply_within_a_few_minutes_no_spam_by_submitting_you_agree_to_be_contacted", "Secure · Reply within a few minutes · No spam. By submitting you agree to be contacted.")} />
      </div>
      <div className="success">
        <div className="tick">✓</div>
        <h3>Thank you, request received!</h3>
        <p>Our team will email you the report details shortly. Please check your inbox (and spam folder).</p>
      </div>
    </div>
  </div>
</section>


      {/* 2026-12-16: the strip now shows in BOTH banners (was KPI banner only; the no-price banner carried these four words inside the hero). Old: {hasPrices ? ( ...strip... ) : null} */}
      {/* 2026-12-16 (user): trust strip under the hero removed from the page - see note 6 */}




    </>
  );
}

/* Note 1 (2026-12-01): the hero heading is `before` + {name} + `after` from the split keys access_your_free / price_sample (trAround in src/lib/rc/tr.ts). The old combined key access_your_free_soda_ash_price_sample (hardcoded "Soda Ash") was dropped by the API. Old: {tr(w, "access_your_free_soda_ash_price_sample", `Access Your Free ${name} Price Sample`)} */

/* Note 2 (2026-12-01): hero KPI cards follow the CURRENT month (computed at render/ISR time). Order: next month (locked "Unlock price forecast", date + small-gap "*"), current, previous, previous-to-previous (locked "Unlock price", never shows a price). A card with no entry in `monthPrices` (keyed "YYYY-MM"; the API sends none yet) renders as a locked, clickable card that opens the popup; data-btn is the popup sub-line + query_from_type. Old static cards (Dec locked / Nov 2,886 / Oct 2,857 / Sep locked) were dummy data. Month names are English until the backend adds one key per month. */
/* Note 3 (2026-12-01): old h1 was `{name} Price Trend {year}:` + a hardcoded sub-line for every product. Now built from the API `Heading` via splitHeading(); the old text survives only as the fallback. */
/* Note 4 (2026-12-16, design update "Stars in Forecast Version"): the four highlights (Analyst-reviewed commentary / Quarterly trend updates / Regional & Incoterm pricing / Dashboard access) went back to the trust strip under the hero for both banners; the no-price hero footer is now `.hero-foot` = Browse All Commodities (+ arrow tile) left, share icons right (Facebook, LinkedIn, WhatsApp, X, Email). Share hrefs get the canonical URL + document.title in rc6d-interactions.ts (data-share). Words come from the API static_words keys browse_all_commodities / share via tr() (English fallback until the API sends them). */
/* Note 5 (2026-12-16): the decorative hero background graph (.hero-bars svg: faint bars + trend line) was removed per the updated design. Old markup, to restore paste it back as the first child of <section className="hero">:
<svg className="hero-bars" viewBox="0 0 1440 440" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false"><defs><linearGradient id="hb-g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#8fb0ff" stopOpacity="0" /><stop offset="1" stopColor="#8fb0ff" stopOpacity=".15" /></linearGradient></defs><g stroke="#fff" strokeOpacity=".04" strokeWidth="1"><line x1="0" y1="110" x2="1440" y2="110" /><line x1="0" y1="220" x2="1440" y2="220" /><line x1="0" y1="330" x2="1440" y2="330" /></g><g fill="url(#hb-g)"><rect x="8" y="337" width="20" height="103" rx="2" /><rect x="44" y="318" width="20" height="122" rx="2" /><rect x="80" y="320" width="20" height="120" rx="2" /><rect x="116" y="335" width="20" height="105" rx="2" /><rect x="152" y="336" width="20" height="104" rx="2" /><rect x="188" y="319" width="20" height="121" rx="2" /><rect x="224" y="304" width="20" height="136" rx="2" /><rect x="260" y="308" width="20" height="132" rx="2" /><rect x="296" y="315" width="20" height="125" rx="2" /><rect x="332" y="303" width="20" height="137" rx="2" /><rect x="368" y="274" width="20" height="166" rx="2" /><rect x="404" y="255" width="20" height="185" rx="2" /><rect x="440" y="257" width="20" height="183" rx="2" /><rect x="476" y="265" width="20" height="175" rx="2" /><rect x="512" y="255" width="20" height="185" rx="2" /><rect x="548" y="235" width="20" height="205" rx="2" /><rect x="584" y="228" width="20" height="212" rx="2" /><rect x="620" y="238" width="20" height="202" rx="2" /><rect x="656" y="244" width="20" height="196" rx="2" /><rect x="692" y="228" width="20" height="212" rx="2" /><rect x="728" y="200" width="20" height="240" rx="2" /><rect x="764" y="186" width="20" height="254" rx="2" /><rect x="800" y="190" width="20" height="250" rx="2" /><rect x="836" y="188" width="20" height="252" rx="2" /><rect x="872" y="167" width="20" height="273" rx="2" /><rect x="908" y="145" width="20" height="295" rx="2" /><rect x="944" y="144" width="20" height="296" rx="2" /><rect x="980" y="157" width="20" height="283" rx="2" /><rect x="1016" y="159" width="20" height="281" rx="2" /><rect x="1052" y="140" width="20" height="300" rx="2" /><rect x="1088" y="118" width="20" height="322" rx="2" /><rect x="1124" y="114" width="20" height="326" rx="2" /><rect x="1160" y="118" width="20" height="322" rx="2" /><rect x="1196" y="107" width="20" height="333" rx="2" /><rect x="1232" y="79" width="20" height="361" rx="2" /><rect x="1268" y="57" width="20" height="383" rx="2" /><rect x="1304" y="59" width="20" height="381" rx="2" /><rect x="1340" y="69" width="20" height="371" rx="2" /><rect x="1376" y="64" width="20" height="376" rx="2" /><rect x="1412" y="43" width="20" height="397" rx="2" /></g><path d="M18.0 323.0 C24.0 319.8 42.0 306.8 54.0 304.0 C66.0 301.2 78.0 303.2 90.0 306.0 C102.0 308.8 114.0 318.3 126.0 321.0 C138.0 323.7 150.0 324.7 162.0 322.0 C174.0 319.3 186.0 310.3 198.0 305.0 C210.0 299.7 222.0 291.8 234.0 290.0 C246.0 288.2 258.0 292.2 270.0 294.0 C282.0 295.8 294.0 301.8 306.0 301.0 C318.0 300.2 330.0 295.8 342.0 289.0 C354.0 282.2 366.0 268.0 378.0 260.0 C390.0 252.0 402.0 243.8 414.0 241.0 C426.0 238.2 438.0 241.3 450.0 243.0 C462.0 244.7 474.0 251.3 486.0 251.0 C498.0 250.7 510.0 246.0 522.0 241.0 C534.0 236.0 546.0 225.5 558.0 221.0 C570.0 216.5 582.0 213.5 594.0 214.0 C606.0 214.5 618.0 221.3 630.0 224.0 C642.0 226.7 654.0 231.7 666.0 230.0 C678.0 228.3 690.0 221.3 702.0 214.0 C714.0 206.7 726.0 193.0 738.0 186.0 C750.0 179.0 762.0 173.7 774.0 172.0 C786.0 170.3 798.0 175.7 810.0 176.0 C822.0 176.3 834.0 177.8 846.0 174.0 C858.0 170.2 870.0 160.2 882.0 153.0 C894.0 145.8 906.0 134.8 918.0 131.0 C930.0 127.2 942.0 128.0 954.0 130.0 C966.0 132.0 978.0 140.5 990.0 143.0 C1002.0 145.5 1014.0 147.8 1026.0 145.0 C1038.0 142.2 1050.0 132.8 1062.0 126.0 C1074.0 119.2 1086.0 108.3 1098.0 104.0 C1110.0 99.7 1122.0 100.0 1134.0 100.0 C1146.0 100.0 1158.0 105.2 1170.0 104.0 C1182.0 102.8 1194.0 99.5 1206.0 93.0 C1218.0 86.5 1230.0 73.3 1242.0 65.0 C1254.0 56.7 1266.0 46.3 1278.0 43.0 C1290.0 39.7 1302.0 43.0 1314.0 45.0 C1326.0 47.0 1338.0 54.2 1350.0 55.0 C1362.0 55.8 1374.0 54.3 1386.0 50.0 C1398.0 45.7 1416.0 32.5 1422.0 29.0" fill="none" stroke="#8fb0ff" strokeOpacity=".3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><g fill="#8fb0ff" fillOpacity=".42"><circle cx="90.0" cy="306.0" r="3.4" /><circle cx="306.0" cy="301.0" r="3.4" /><circle cx="522.0" cy="241.0" r="3.4" /><circle cx="738.0" cy="186.0" r="3.4" /><circle cx="954.0" cy="130.0" r="3.4" /><circle cx="1170.0" cy="104.0" r="3.4" /><circle cx="1386.0" cy="50.0" r="3.4" /></g></svg>
*/
/* Note 6 (2026-12-16): the trust strip (four highlights) under the hero was removed per user; neither banner renders it now. Old markup (put back right after </section>, optionally behind {hasPrices ? ... : null}):
      <div className="strip">
  <div className="container">
    <span>{tr(w, "analyst_reviewed_commentary", "Analyst-reviewed commentary")}</span>
    <span>{tr(w, "quarterly_trend_updates", "Quarterly trend updates")}</span>
    <span>{tr(w, "regional_and_incoterm_based_pricing", "Regional & Incoterm-based pricing")}</span>
    <span>{tr(w, "dashboard_access_for_subscribers", "Dashboard access for subscribers")}</span>
  </div>
</div>
*/
