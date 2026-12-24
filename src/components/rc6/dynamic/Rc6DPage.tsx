/**
 * Shared server component behind /resource-center/v6/[slug] (any "-price-trends" resource-center slug).
 *
 * Data comes from the SAME fetchers the live RD page uses (product/price-trend detail, client logos, testimonials, product authors).
 * Sections whose data the API can't supply yet (price-index chart, KPI cards, price drivers, price impact, related commodities,
 * dashboard, why-PR, methodology) stay as the design's static content, and ALL FORMS (hero form card, callback form, popups) are
 * intentionally untouched — they are pending discussion. Sections that map cleanly are hidden when the API has nothing for them
 * (same behaviour as the live page), so the page works with both dev-API and live-API data shapes.
 *
 * Static prototype for comparison: /resource-center/v6 (separate route group + components, never touched here).
 */
import { notFound } from "next/navigation";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";
import { fetchCounterValuesCached } from "@/lib/common/api.cached";
import { fetchClientLogos, fetchTestimonials, fetchPostProducts } from "@/lib/common/api";
import { getRcDetail } from "@/lib/rc/detail";
import { fetchPriceTrendProductAuthors, hasPublicProfile, type Author } from "@/lib/author/api";
import { cleanCmsHtml } from "@/utils/cleanCmsHtml";
import type { PriceTrendsLangCode } from "@/lib/price-trends/static-translations";
import { toRcWords, localizeMonths, tr } from "@/lib/rc/tr"; // 2026-12-01: v6 static words (API `static_words`), English fallback per string

import Rc6DHero from "@/components/rc6/dynamic/Rc6DHero";
import Rc6DToc from "@/components/rc6/dynamic/Rc6DToc";
import Rc6DPriceSnapshot from "@/components/rc6/dynamic/Rc6DPriceSnapshot";
import Rc6DQuarterlyUpdates, { type Rc6HistoricalPanel } from "@/components/rc6/dynamic/Rc6DQuarterlyUpdates";
import Rc6DPriceDrivers from "@/components/rc6/dynamic/Rc6DPriceDrivers";
import Rc6DDashboardAccess from "@/components/rc6/dynamic/Rc6DDashboardAccess";
import Rc6DPriceImpact from "@/components/rc6/dynamic/Rc6DPriceImpact";
import Rc6DProductOverview, { type Rc6ProductDetail } from "@/components/rc6/dynamic/Rc6DProductOverview";
import Rc6DWhyProcurementResource, { roundStat, type Rc6WhyStats } from "@/components/rc6/dynamic/Rc6DWhyProcurementResource";
// Old: import Rc6DWhatsInReport from "@/components/rc6/dynamic/Rc6DWhatsInReport"; // section removed in the 2026-11-26 design
import Rc6DIcons from "@/components/rc6/dynamic/Rc6DIcons";
import Rc6DOurClients, { type Rc6Testimonial } from "@/components/rc6/dynamic/Rc6DOurClients";
import Rc6DRelatedNews, { type Rc6NewsItem } from "@/components/rc6/dynamic/Rc6DRelatedNews";
import Rc6DRelatedCommodities, { type Rc6RelatedCommodity } from "@/components/rc6/dynamic/Rc6DRelatedCommodities";
import Rc6DAuthor from "@/components/rc6/dynamic/Rc6DAuthor";
import Rc6DMethodologyDisclaimer from "@/components/rc6/dynamic/Rc6DMethodologyDisclaimer";
import Rc6DFaq, { type Rc6FaqItem } from "@/components/rc6/dynamic/Rc6DFaq";
import Rc6DFinalCta from "@/components/rc6/dynamic/Rc6DFinalCta";
import Rc6DModals from "@/components/rc6/dynamic/Rc6DModals";
// Old: import Rc6DOtherReports, { type Rc6OtherReport } from "@/components/rc6/dynamic/Rc6DOtherReports"; // section removed in the 2026-11-26 design (user confirmed)

const DETAIL_MARKER = "{{PRICE_TREND_PRODUCT_DETAIL}}";

/** One detail fetch per slug per render pass (page + generateMetadata share it). */
// 2026-11-27: now the SHARED getter (src/lib/rc/detail.ts) so the live dispatcher + this page never fetch twice.
// Old: export const getRc6DDetail = cache(async (slug: string) => fetchPostServerPriceTrendsProductDetail({ url: slug }));
export const getRc6DDetail = getRcDetail; // (slug, langCode?)

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const text = (s?: string | null) => (s ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
/** CMS writes region sub-headings as <p><strong>Asia</strong></p>; the design uses real <h4> (Lora, purple) — promote the paragraph-only-bold ones so they pick up the design's h4 style. */
// const promoteSubheadings = (html: string) => html.replace(/<p[^>]*>\s*<(?:strong|b)>\s*([^<]{1,80}?)\s*<\/(?:strong|b)>\s*<\/p>/gi, "<h4>$1</h4>");

const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

/** OtherDescription -> [upper, lower] around the product-detail marker, with the same dangling-tag repair the live page does. */
function splitOverview(raw: string, hasDetail: boolean): [string, string] {
  if (!raw) return ["", ""];
  if (!raw.includes(DETAIL_MARKER)) return [cleanCmsHtml(raw), ""];
  const parts = raw.split(DETAIL_MARKER);
  let upper = cleanCmsHtml(parts[0]);
  let lower = cleanCmsHtml(parts[1] ?? "");
  const dangling = upper.match(/<(h[1-6]|p)(?:\s[^>]*)?>\s*$/i);
  if (dangling) {
    const close = `</${dangling[1].toLowerCase()}>`;
    if (lower.trimStart().toLowerCase().startsWith(close)) {
      upper = upper.slice(0, upper.length - dangling[0].length);
      lower = lower.trimStart().slice(close.length);
    }
  }
  return hasDetail ? [upper, lower] : [upper + lower, ""];
}

/** `liveRoutes`: true when rendered by the live /resource-center/[slug] dispatcher -> related links point at the live URLs, not the /v6 preview. */
export default async function Rc6DPage({ slug: SLUG, liveRoutes = false, langCode }: { slug: string; liveRoutes?: boolean; langCode?: PriceTrendsLangCode }) {
  // 2026-12-01: langCode set by /{lang}/resource-center/[slug] -> detail (and its static_words) come back translated; same cached fetch as the page
  const detailPromise = getRc6DDetail(SLUG, langCode);
  const sidePromise = Promise.allSettled([
    fetchClientLogos(),
    fetchTestimonials(),
    fetchPriceTrendProductAuthors(SLUG),
  ]);

  let response;
  try {
    response = await detailPromise;
  } catch {
    return <TransientErrorFallback />;
  }
  if (typeof response !== "object" || response?.statusCode !== 200 || !response.data) notFound();
  const data = response.data as Record<string, unknown>;

  const [clientRes, testimonialRes, authorRes] = await sidePromise;
  const clientResp = clientRes.status === "fulfilled" ? clientRes.value : null;
  const testimonialResp = testimonialRes.status === "fulfilled" ? testimonialRes.value : null;
  const authorResp = authorRes.status === "fulfilled" ? authorRes.value : null;

  const name = (data.Name as string) || SLUG;
  const w = toRcWords(data.static_words); // undefined when the API sends none -> every tr() falls back to English
  const modifiedDate = localizeMonths(w, (data.ModifiedDate as string) || null); // 2026-12-03: API sends the month in English even for ES/JA/KO
  // Old: const modifiedDate = (data.ModifiedDate as string) || null;

  // ---- authors (same public-profile filter as the live page)
  const authors: Author[] = ((authorResp?.data as Author[] | undefined) ?? []).filter(hasPublicProfile);

  // ---- latest prices table + latest write-up + history
  const ptTableHtml = cleanCmsHtml((data.pt_table_data as string) || "");
  const latestHtml = cleanCmsHtml((data.AnalyticsDescription as string) || ""); // Old: wrapped in promoteSubheadings() (p -> h4), dropped 2026-11-25: sub-headings are styled in CSS instead
  const historical: Rc6HistoricalPanel[] = arr<Record<string, string>>(data.historical_price_trend).map((h, i) => {
    const sub = text(h.sub_title);
    return {
      id: h.id ?? i,
      label: sub ? sub.replace(/^for\s+/i, "") : text(h.title) || `Update ${i + 1}`,
      // the tab script sorts panels newest-first by data-date; the API has no date, so keep the API order (already newest-first)
      date: new Date(Date.UTC(2100 - i, 0, 1)).toISOString().slice(0, 10),
      html: `<h3>${esc(text(h.title))}${sub ? ` ${esc(sub)}` : ""}</h3>${cleanCmsHtml(h.description)}`,
    };
  });

  // TODO(rc-v6 go-live): `url` below points at the v6 preview route; switch to `/${p.Url}` (live resource-center URL) when v6 replaces the RD page.
  // ---- related commodities: other resource-center (price-trend) products of the SAME category, 4 picked at random.
  // Server-rendered, so the pick is re-rolled on each ISR regeneration rather than per visitor.
  // 2026-12-04 (user spec): Related Commodities + Related News render on ENGLISH pages only; translated pages skip both (no related-products fetch either).
  const isEnglish = !langCode || langCode.toUpperCase() === "EN";
  const related: Rc6RelatedCommodity[] = await (async () => {
    const catId = Number(data.CategoryID ?? 0);
    if (!catId || !isEnglish) return []; // Old: if (!catId) return [];
    try {
      const resp = await fetchPostProducts({ page: 1, limit: 100 }, { product_type: "price-trend", category_id: catId, search_text: "" });
      const list = resp?.statusCode === 200 && Array.isArray(resp.data) ? (resp.data as Array<Record<string, unknown>>) : [];
      const pool = list
        .filter((p) => p?.Url && p?.Name && String(p.ProductID) !== String(data.ProductID) && (p.CategoryID == null || Number(p.CategoryID) === catId))
        .map((p) => {
          // 2026-12-16 fix: the list API returns the BARE url ("cryolite"); the live page slug needs "-price-trends" (links were 404ing).
          const slug = String(p.Url).endsWith("-price-trends") ? String(p.Url) : `${p.Url}-price-trends`;
          return { id: String(p.ProductID), name: text(p.Name as string), url: liveRoutes ? `/resource-center/${slug}` : `/resource-center/v6/${slug}`, sampleUrl: `/resource-center/${slug}/pricerequest`, dashboardUrl: `/price-trend-dashboard/${slug.replace(/-price-trends$/, "")}` };
        });
      // Old: .map((p) => ({ ..., url: liveRoutes ? `/resource-center/${p.Url}` : `/resource-center/v6/${p.Url}`, sampleUrl: `/resource-center/${p.Url}/pricerequest` }));
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      return pool.slice(0, 4);
    } catch {
      return [];
    }
  })();

  // ---- "Why Procurement Resource" counters: backend master/setting, floored to the hundred + "+" (fallback = the design's static values)
  const counters = await fetchCounterValuesCached().catch(() => null);
  const cd = (counters?.data ?? {}) as Record<string, unknown>;
  const whyStats: Rc6WhyStats = {
    priceTrends: roundStat(cd.total_pt_product, "1000+"),
    costReports: roundStat(cd.total_pcr_reports, "2000+"),
    plantReports: roundStat(cd.total_mrr_reports, "3000+"),
  };

  // ---- price drivers / price impact: HTML blocks from the API; the section (and its sidebar link) is hidden when empty
  const driversHtml = cleanCmsHtml((data.price_drivers_data as string) || "").trim();
  const impactHtml = cleanCmsHtml((data.price_impact_data as string) || "").trim();

  // ---- product overview
  const detail = (data.price_trend_product_detail as Rc6ProductDetail) ?? null;
  const [upperHtml, lowerHtml] = splitOverview((data.OtherDescription as string) || "", !!detail);

  // ---- clients + testimonials
  const logos: Array<[string, string]> =
    typeof clientResp !== "string" && clientResp?.statusCode === 200 && Array.isArray(clientResp?.data)
      ? (clientResp.data as Array<{ Name?: string; Image?: string }>).filter((c) => c?.Image).map((c) => [c.Name || "", c.Image as string])
      : [];
  const testimonials: Rc6Testimonial[] =
    testimonialResp?.statusCode === 200 && Array.isArray(testimonialResp?.data)
      ? (testimonialResp.data as Array<{ Name?: string; Designation?: string; Content?: string }>)
          .filter((t) => t?.Content)
          .map((t) => ({ name: t.Name || "", role: t.Designation || "", text: text(t.Content) }))
      : [];

  // ---- related news
  const news: Rc6NewsItem[] = arr<Record<string, string>>(data.article_list)
    .filter((a) => a?.Title && a?.Url)
    .map((a) => ({ id: a.ArticleID, title: a.Title, url: a.Url, image: a.CardImage || null, type: a.ArticleType || "News" }));

  // Old (section removed 2026-11-26, user confirmed): other related reports (pcr_report_list + mrr_report_list) -> <Rc6DOtherReports>. Restore from git history / Rc6DOtherReports.tsx.

  // breadcrumb label: same source the live page uses for its BreadcrumbList (seo BreadCrumb), falling back to the product name
  const crumbName = text((data.price_trend_seo_data as { BreadCrumb?: string } | null | undefined)?.BreadCrumb) || name;

  // ---- faq
  const faqs: Rc6FaqItem[] = arr<{ faq_heading?: string; faq_content?: string }>(data.product_faqs)
    .filter((f) => f?.faq_heading && f?.faq_content)
    .map((f) => ({ q: text(f.faq_heading), a: cleanCmsHtml(f.faq_content) }));

  // ---- which sections exist (drives the sidebar too)
  const hidden: string[] = [];
  if (!latestHtml && historical.length === 0) hidden.push("updates");
  if (related.length === 0) hidden.push("reports");
  if (!driversHtml) hidden.push("drivers");
  if (!impactHtml) hidden.push("price-impact");
  if (!upperHtml && !lowerHtml && !detail) hidden.push("overview");
  if (logos.length === 0 && testimonials.length === 0) hidden.push("clients");
  if (news.length === 0 || !isEnglish) hidden.push("news"); // Old: if (news.length === 0) hidden.push("news");
  if (authors.length === 0) hidden.push("author");
  if (faqs.length === 0) hidden.push("faq");

  return (
    <>
      <Rc6DIcons />
      <Rc6DHero productId={Number(data.ProductID ?? 0)} name={name} modifiedDate={modifiedDate} authors={authors.map((a) => ({ name: a.author_name, slug: a.author_slug }))} crumbName={crumbName} heading={(data.Heading as string) || null} w={w} slug={SLUG} />
      <div className="container layout">
        <Rc6DToc hidden={hidden} w={w} />
        <div className="content">
          <Rc6DPriceSnapshot ptTableHtml={ptTableHtml} name={name} w={w} />
          {!hidden.includes("updates") && <Rc6DQuarterlyUpdates name={name} latestHtml={latestHtml} historical={historical} w={w} />}
          {!hidden.includes("drivers") && <Rc6DPriceDrivers name={name} html={driversHtml} w={w} />}
          <Rc6DDashboardAccess name={name} w={w} includedImage={langCode && langCode.toUpperCase() !== "EN" && typeof data.price_dashboard_image === "string" ? data.price_dashboard_image.trim() : undefined} />
          {!hidden.includes("price-impact") && <Rc6DPriceImpact name={name} html={impactHtml} w={w} />}
          {!hidden.includes("overview") && (
            <Rc6DProductOverview name={name} upperHtml={upperHtml} lowerHtml={lowerHtml} detail={detail} w={w} />
          )}
          {/* Section order per the 2026-11-26 design: FAQ + author moved up under the overview; commodities before news; "What's in the Report" and "Other Related Reports" removed */}
          {!hidden.includes("faq") && <Rc6DFaq name={name} faqs={faqs} w={w} />}
          {!hidden.includes("author") && <Rc6DAuthor authors={authors} w={w} />}
          <Rc6DWhyProcurementResource stats={whyStats} w={w} />
          {!hidden.includes("clients") && <Rc6DOurClients logos={logos} testimonials={testimonials} w={w} />}
          {!hidden.includes("reports") && <Rc6DRelatedCommodities items={related} w={w} />}
          {!hidden.includes("news") && <Rc6DRelatedNews items={news} w={w} />}
          <Rc6DMethodologyDisclaimer w={w} />
        </div>
      </div>
      <Rc6DFinalCta productId={Number(data.ProductID ?? 0)} name={name} w={w} />
      <Rc6DModals productId={Number(data.ProductID ?? 0)} name={name} secureNote={tr(w, "your_data_is_secure_and_never_sold_or", "Your data is secure and never sold or shared.")} sendText={tr(w, "send_request", "Send Request")} />
    </>
  );
}
