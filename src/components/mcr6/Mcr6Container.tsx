"use client";
/**
 * New (v6) MCR report-detail container — drop-in sibling of MCRReportsContainer (same props), rendered by the server layout
 * when resolveMcrDesign() says "new". The old container is untouched and still renders for every other report.
 *
 * Same route model as the old design (user decision 2026-12-17): `/reports/[slug]` (summary), `/toc`, `/pricing-details`, `/request-sample`.
 *   summary  -> hero + sidebar + Report Overview + Key Insights + common sections
 *   toc      -> hero + sidebar + Table of Contents + common sections
 *   pricing  -> hero + sidebar + common sections (browser jumps to #pricing)
 *   request-sample -> hero + sidebar + the shared RequestSample page form (children) + common sections
 * (The `.mcr6` shell + stylesheet <link> are rendered by the SERVER layout via Mcr6Shell — it reads the css mtime with node:fs.)
 * Common sections = pricing, how to order, FAQ, author, why us, clients, methodology, final CTA (visible under every tab, as in the design).
 *
 * Data: the page's own SSR props (pricing, FAQs, authors, last updated) + the SAME client fetches the old child pages make
 * (fetchMCRReportSummary / fetchMCRReportTOC). The container provides the old `ReportDetails` context so the shared child routes
 * (request-sample form, toc/summary pages) keep working. Latest Developments + Similar Reports are intentionally NOT rendered (sample has none).
 */
import React from "react";
import { usePathname } from "next/navigation";
import ErrorSec from "@/components/ui/sections/error-404/ErrorPage";
import { ReportDetails, type MCRReportContext } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import type { SectionLink } from "@/components/ui/sections/mcr-reports-detail/NavLinks";
import { fetchMCRReportSummary, fetchMCRReportTOC } from "@/lib/mcr/api";
import { tr, toMcrWords } from "@/lib/mcr/tr";
import type { Author } from "@/lib/author/api";
import type { API_ProductFaqs, CommonPricingPlan } from "@/interfaces";
import type { Children } from "@/types";
import type { StaticWords } from "@/lib/mcr/lang";
import type { MCRLangCode } from "@/lib/mcr/static-translations";
import Mcr6Hero from "@/components/mcr6/Mcr6Hero";
import Mcr6Popup from "@/components/mcr6/Mcr6Popup";
import Mcr6Pricing from "@/components/mcr6/Mcr6Pricing";
import { Mcr6Sidebar, Mcr6Tabs, type TocItem } from "@/components/mcr6/Mcr6Nav";
import { Mcr6Contents, Mcr6KeyInsights, Mcr6Overview } from "@/components/mcr6/Mcr6Content";
import { Mcr6Author, Mcr6Clients, Mcr6Faq, Mcr6FinalCta, Mcr6Method, Mcr6Order, Mcr6Why } from "@/components/mcr6/Mcr6Info";
import type { Mcr6Crumb, Mcr6Data } from "@/components/mcr6/types";

type Props = {
  id: string;
  reportName: string;
  children?: Children;
  bannerData: Record<string, unknown>;
  tabsData: SectionLink[];
  pricingData?: CommonPricingPlan[];
  slug: string;
  authors?: Author[] | null;
  reportFaqs?: API_ProductFaqs[] | null;
  lastUpdated?: string | null;
  staticWords?: StaticWords;
  whyStats?: { priceTrends: string; costReports: string; plantReports: string };
  /** layout also passes these; the v6 design does not use them */
  latestNews?: unknown;
  requestSampleHref?: string;
  isEN?: boolean;
  /** localized tree only (2026-12-22): sent as language_code on the summary / TOC fetches below; undefined = English */
  langCode?: MCRLangCode;
};

export default function Mcr6Container({ id, reportName, bannerData, tabsData, children, pricingData, slug, authors, reportFaqs, lastUpdated, staticWords, whyStats, requestSampleHref, isEN = true, langCode }: Props) {
  const pathName = usePathname().replace(/^\/language_pages(?=\/)/, ""); // see note 1 at bottom of file
  const activeTabPath = pathName.split("/").splice(-1)[0];
  const isSummary = activeTabPath === slug;
  const isToc = activeTabPath === "toc";
  const isRequestSample = activeTabPath === "request-sample";

  const [reportSummary, setReportSummary] = React.useState<TrustedHTML | null>(null);
  const [reportSummaryfaqs, setReportSummaryfaqs] = React.useState<TrustedHTML | null>(null);
  const [reportSummarytableData, setReportSummarytableData] = React.useState<TrustedHTML | null>(null);
  const [similarReports, setSimilarReports] = React.useState<Record<string, string>[] | null>(null);
  const [reportToc, setReportToc] = React.useState<TrustedHTML | null>(null);
  const [summaryLoading, setSummaryLoading] = React.useState(false);
  const [tocLoading, setTocLoading] = React.useState(false);

  // Same client fetches the old child pages make (page.tsx / [tab]/page.tsx), done here because the v6 container renders the data itself.
  React.useEffect(() => {
    if (!isSummary || reportSummary !== null) return;
    let alive = true;
    (async () => {
      try {
        setSummaryLoading(true);
        const response = await fetchMCRReportSummary({ url: slug }, undefined, langCode);
        if (!alive) return;
        if (response && response.statusCode === 200) {
          const { data } = response;
          setReportSummary(data.Description);
          setReportSummaryfaqs(data.KeyQuestion);
          setReportSummarytableData(data.TableData);
          setSimilarReports(data.similar_report);
        } else setReportSummary(null);
      } catch (err) { console.log(err); setReportSummary(null); }
      finally { if (alive) setSummaryLoading(false); }
    })();
    return () => { alive = false; };
  }, [isSummary, slug, reportSummary, langCode]);

  React.useEffect(() => {
    if (!isToc || reportToc !== null) return;
    let alive = true;
    (async () => {
      try {
        setTocLoading(true);
        const response = await fetchMCRReportTOC({ url: slug }, undefined, langCode);
        if (!alive) return;
        if (response && response.statusCode === 200) setReportToc(response.data.TableOfContent);
        else setReportToc(null);
      } catch (err) { console.log(err); setReportToc(null); }
      finally { if (alive) setTocLoading(false); }
    })();
    return () => { alive = false; };
  }, [isToc, slug, reportToc, langCode]);

  const w = React.useMemo(() => toMcrWords(staticWords), [staticWords]);
  const pricing = React.useMemo(() => (Array.isArray(pricingData) ? pricingData : []), [pricingData]);
  const hasPricing = pricing.length > 0;

  const data: Mcr6Data = React.useMemo(() => {
    const crumbs = ((bannerData?.breadcrumbsList as Mcr6Crumb[] | undefined) ?? []).map((c) => ({ name: c.name === "home" ? tr(w, "home", "Home") : c.name, href: c.href, isCurrent: c.isCurrent }));
    return {
      id: String(id ?? ""),
      slug,
      reportName,
      fullName: reportName,
      productName: reportName.replace(/\s*(manufacturing\s+)?(plant\s+)?project\s+report\s*$/i, "").trim() || reportName,
      h1: String(bannerData?.h1text ?? reportName),
      crumbs,
      lastUpdated,
      authors,
      pricing,
      faqs: Array.isArray(reportFaqs) ? reportFaqs : [],
      w,
      whyStats,
    };
  }, [bannerData, id, slug, reportName, lastUpdated, authors, pricing, reportFaqs, w, whyStats]);

  const ctx: MCRReportContext = {
    id, reportName, reportSummary, setReportSummary, similarReportsloading: false, similarReports, setSimilarReports,
    reportToc, setReportToc, slug, tabsData, reportSummaryfaqs, setReportSummaryfaqs, reportSummarytableData, setReportSummarytableData,
    handlePopUp: () => undefined, staticWords, isEN, requestSampleHref,
  };

  // Same route guards as the old container.
  if (!tabsData.some((t) => t.href.toLowerCase() === pathName.toLowerCase())) return <ErrorSec />;
  if (activeTabPath.toLowerCase() === "pricing-details" && !hasPricing) return <ErrorSec />;

  const tabs = tabsData.filter((t) => t.tab === "" || t.tab === "toc").map((t) => ({ label: t.tab === "toc" ? tr(w, "table_of_contents", "Table of Contents") : tr(w, "report_summary", "Report Summary"), href: t.href, tab: t.tab }));

  const items: TocItem[] = [
    ...(isSummary ? [{ id: "overview", label: tr(w, "report_summary", "Report Summary") }, ...(reportSummarytableData ? [{ id: "details", label: tr(w, "key_insights", "Key Insights") }] : [])] : []),
    ...(isToc ? [{ id: "contents", label: tr(w, "table_of_contents", "Table of Contents") }] : []),
    ...(hasPricing ? [{ id: "pricing", label: tr(w, "pricing_licenses", "Pricing & Licenses") }] : []),
    { id: "order", label: tr(w, "how_to_order", "How to Order") },
    ...(data.faqs.length ? [{ id: "faq", label: tr(w, "faq", "FAQ") }] : []),
    ...(authors && authors.length ? [{ id: "author", label: tr(w, "about_the_author", "About the Author") }] : []),
    { id: "why", label: tr(w, "why_procurement_resource", "Why Procurement Resource") },
    { id: "clients", label: tr(w, "our_clients", "Our Clients") },
    { id: "method-info", label: tr(w, "methodology_disclaimer", "Methodology & Disclaimer") },
  ];

  return (
    <ReportDetails.Provider value={ctx}>
      <>
          <Mcr6Hero d={data} />
          <div className="container layout">
            <Mcr6Sidebar d={data} items={items} />
            <div className="content tabbed">
              {(isSummary || isToc) && (
                <div className="rtabwrap">
                  <Mcr6Tabs tabs={tabs} activeTab={isToc ? "toc" : ""} />
                  {isSummary && (
                    <>
                      <Mcr6Overview html={reportSummary as string | null} loading={summaryLoading} reportName={data.fullName} w={w} />
                      <Mcr6KeyInsights tableHtml={reportSummarytableData as string | null} reportName={data.fullName} w={w} />
                    </>
                  )}
                  {isToc && <Mcr6Contents html={reportToc as string | null} loading={tocLoading} reportName={data.fullName} w={w} />}
                </div>
              )}
              {isRequestSample && <section id="request-sample"><div className="ct-card" style={{ padding: 24 }}>{children}</div></section>}
              {hasPricing && <Mcr6Pricing d={data} />}
              <Mcr6Order d={data} />
              <Mcr6Faq d={data} />
              <Mcr6Author d={data} />
              <Mcr6Why d={data} />
              <Mcr6Clients d={data} />
              <Mcr6Method d={data} />
            </div>
          </div>
          <Mcr6FinalCta d={data} />
        <Mcr6Popup reportId={String(id ?? "")} reportName={reportName} w={w} />
      </>
    </ReportDetails.Provider>
  );
}

/*
 * ───────────────────────────── NOTES: how this component works (added 2026-12-18) ─────────────────────────────
 * Mcr6Container is the CLIENT brain of the new MCR page. The server layout (reports/[slug]/layout.tsx) fetches everything it can on the
 * server (pricing, FAQs, authors, banner/breadcrumb data, static words) and passes it down as props; this file decides WHAT to show.
 *
 * 1. Which "tab" are we on?  `usePathname()` -> last URL segment: slug = summary, "toc", "pricing-details", "request-sample".
 *    The old design had four separate pages; we keep the same four URLs (SEO) but render them all from this one component.
 *
 * 2. The two useEffect blocks (the only real JS logic here):
 *    - Summary effect: when on the summary tab and nothing is loaded yet, call fetchMCRReportSummary({url: slug}) and store the four
 *      CMS blobs it returns (Description, KeyQuestion, TableData, similar_report). The description is the long "Report Overview" HTML,
 *      TableData is the "Key Insights" table.
 *    - TOC effect: same idea for fetchMCRReportTOC on the /toc tab.
 *    Both use an `alive` flag: if the user navigates away (or the component unmounts) before the request returns, the late response is
 *    ignored instead of calling setState on a dead component. `reportSummary !== null` in the guard stops a re-fetch on re-render.
 *    These are CLIENT fetches on purpose — the old child pages did exactly the same, and the new design must hit the same endpoints.
 *
 * 3. `data` (useMemo) = one normalised Mcr6Data object (see types.ts) built from the layout's props. Every section component receives
 *    only `d`, so sections never depend on the old context shape. `productName` strips the trailing "Manufacturing Plant Project Report"
 *    with a regex so sentences like "Plan Your <product> Plant" read naturally.
 *
 * 4. `ctx` re-provides the OLD `ReportDetails` context. The shared child routes (the request-sample form page, toc/summary pages) read
 *    that context, so providing it keeps them working inside the new design without touching them.
 *
 * 5. Route guards (the two `return <ErrorSec />` lines) copy the old container: unknown URL or /pricing-details with no pricing = 404 UI.
 *
 * 6. `items` builds the left "On this page" list. It is conditional: Key Insights only if TableData arrived, pricing only if there are
 *    plans, FAQ only if there are FAQs, author only if there are authors. The ids MUST match the `id=` of the sections rendered below
 *    (overview, details, contents, pricing, order, faq, author, why, clients, method-info) because the sidebar links are `#id` anchors
 *    and the scroll-spy in Mcr6Nav looks the elements up by those ids.
 *
 * 7. Render order = page order: Hero -> [Sidebar | Content column] -> Final CTA -> Popup host. Common sections (pricing … method) show
 *    under every tab.
 */

/*
 * NOTES (2026-12-22)
 * 1. usePathname() is normalised with .replace(/^\/language_pages(?=\/)/, ""). /{lang}/reports/... is a rewrite of
 *    /language_pages/{lang}/reports/...; on the ISR prerender usePathname() can return the INTERNAL path, so the tab-href guard
 *    (`return <ErrorSec />`) failed on the server and baked "Page Not Found" into the HTML, while the browser (real URL) rendered the
 *    report -> React error #418 on /es|fr/reports/<is_ui_b=1 slug>. Public paths (EN, no prefix) are untouched by the replace.
 *    Original line: const pathName = usePathname();
 */
