"use client";
/**
 * New (v6) PCR product-detail container — rendered by the server layout (production-cost-report-store/[slug]/layout.tsx) when
 * resolvePcrDesign() says "new". The old container (PCRPageContainer + page.tsx) is untouched and still renders for every other product.
 *
 * Routes (same as the old design): `/production-cost-report-store/<slug>` (the page) and `/<slug>/request-sample` (the shared request-sample
 * form, rendered here as `children`). On the main route `children` is the OLD client page.tsx — it is deliberately NOT rendered, so none of the
 * old sections mount.
 * (The `.pcr6` shell + stylesheet are rendered by the SERVER layout via Pcr6Shell.)
 *
 * Data: ALL of it arrives as props from the layout's server fetch (PCReportDescription, TableData, KeyQuestion, pcr_report_list, price_section,
 * product_faqs, authors, static_words) — unlike MCR there is no client fetch. Latest Developments is intentionally NOT rendered (the sample has none).
 */
import React from "react";
import { usePathname } from "next/navigation";
import type { Author } from "@/lib/author/api";
import type { API_ProductFaqs, CommonPricingPlan } from "@/interfaces";
import type { Children } from "@/types";
import type { PCRStaticWords } from "@/lib/pcr/lang";
import { tr, toPcrWords } from "@/lib/pcr/tr";
import Pcr6Hero from "@/components/pcr6/Pcr6Hero";
import Pcr6Popup from "@/components/pcr6/Pcr6Popup";
import Pcr6Pricing from "@/components/pcr6/Pcr6Pricing";
import { Pcr6Sidebar, type TocItem } from "@/components/pcr6/Pcr6Nav";
import { Pcr6Depth, Pcr6Details, Pcr6Overview, Pcr6Process, Pcr6Related } from "@/components/pcr6/Pcr6Content";
import { Pcr6Author, Pcr6Clients, Pcr6Faq, Pcr6FinalCta, Pcr6Method, Pcr6Order, Pcr6Why } from "@/components/pcr6/Pcr6Info";
import type { Pcr6Data, Pcr6ProcessReport, Pcr6Related as RelatedItem } from "@/components/pcr6/types";

type Props = {
  id: string;
  slug: string;
  productName: string;
  titleSuffix?: string;
  /** seoData.BreadCrumb (editorial label of the last crumb), falls back to the product name */
  breadcrumb?: string;
  overviewHtml?: string | null;
  tableHtml?: string | null;
  keyQuestionHtml?: string | null;
  reportList?: Record<string, unknown>[] | null;
  pricingData?: CommonPricingPlan[];
  authors?: Author[] | null;
  faqs?: API_ProductFaqs[] | null;
  lastUpdated?: string | null;
  staticWords?: PCRStaticWords;
  whyStats?: { priceTrends: string; costReports: string; plantReports: string };
  related?: RelatedItem[] | null;
  children?: Children;
};

const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));
const num = (v: unknown) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };

export default function Pcr6Container({ id, slug, productName, titleSuffix, breadcrumb, overviewHtml, tableHtml, keyQuestionHtml, reportList, pricingData, authors, faqs, lastUpdated, staticWords, whyStats, related, children }: Props) {
  const pathName = usePathname() || "";
  const isRequestSample = pathName.split("/").filter(Boolean).slice(-1)[0] === "request-sample";

  const w = React.useMemo(() => toPcrWords(staticWords), [staticWords]);
  const pricing = React.useMemo(() => (Array.isArray(pricingData) ? pricingData : []), [pricingData]);
  const hasPricing = pricing.length > 0;

  const reports: Pcr6ProcessReport[] = React.useMemo(
    () => (Array.isArray(reportList) ? reportList : []).filter((r) => r && str(r.Url)).map((r) => ({
      id: str(r.PCReportID), name: str(r.ShortName) || str(r.Name), url: str(r.Url),
      country: str((r.country_data as Record<string, unknown> | undefined)?.CountryName), quarter: str(r.Quater),
      price: num(r.price), strike: num(r.StrikePrice), discount: num(r.discount_percent),
    })),
    [reportList],
  );

  const data: Pcr6Data = React.useMemo(() => {
    const fullName = `${productName} ${tr(w, "production_cost_report", "Production Cost Report")}`;
    return {
      id: String(id ?? ""),
      slug,
      productName,
      fullName,
      h1: `${productName} ${titleSuffix || tr(w, "production_cost_reports", "Production Cost Reports")}`.trim(),
      crumbs: [
        { name: tr(w, "home", "Home"), href: "/" },
        { name: tr(w, "production_cost_reports", "Production Cost Reports"), href: "/production-cost-report-store" },
        { name: breadcrumb || productName, isCurrent: true },
      ],
      lastUpdated,
      authors,
      pricing,
      faqs: Array.isArray(faqs) ? faqs : [],
      reports,
      related: Array.isArray(related) ? related : [],
      w,
      whyStats,
    };
  }, [id, slug, productName, titleSuffix, breadcrumb, lastUpdated, authors, pricing, faqs, reports, related, w, whyStats]);

  const items: TocItem[] = [
    ...(!isRequestSample
      ? [
          ...(overviewHtml ? [{ id: "overview", label: tr(w, "overview", "Overview") }] : []),
          ...(tableHtml ? [{ id: "details", label: tr(w, "scope_and_details", "Scope and Details") }] : []),
          ...(reports.length ? [{ id: "process", label: tr(w, "process_wise_reports", "Process-wise Reports") }] : []),
          ...(keyQuestionHtml ? [{ id: "depth", label: tr(w, "cost_model_approach", "Cost Model Approach") }] : []),
        ]
      : []),
    ...(hasPricing ? [{ id: "pricing", label: tr(w, "pricing_licenses", "Pricing & Licenses") }] : []),
    { id: "order", label: tr(w, "how_to_order", "How to Order") },
    ...(data.faqs.length ? [{ id: "faq", label: tr(w, "faq", "FAQ") }] : []),
    ...(authors && authors.length ? [{ id: "author", label: tr(w, "about_the_author", "About the Author") }] : []),
    { id: "why", label: tr(w, "why_procurement_resource", "Why Procurement Resource") },
    { id: "clients", label: tr(w, "our_clients", "Our Clients") },
    ...(data.related.length ? [{ id: "reports", label: tr(w, "related_reports", "Related Reports") }] : []),
    { id: "method-info", label: tr(w, "methodology_disclaimer", "Methodology & Disclaimer") },
  ];

  return (
    <>
      <Pcr6Hero d={data} />
      <div className="container layout">
        <Pcr6Sidebar d={data} items={items} />
        <div className="content">
          {isRequestSample ? (
            <section id="request-sample"><div className="ct-card" style={{ padding: 24 }}>{children}</div></section>
          ) : (
            <>
              <Pcr6Overview html={overviewHtml ?? null} productName={productName} w={w} />
              <Pcr6Details tableHtml={tableHtml ?? null} d={data} />
              <Pcr6Process d={data} />
              <Pcr6Depth html={keyQuestionHtml ?? null} />
            </>
          )}
          {hasPricing && <Pcr6Pricing d={data} />}
          <Pcr6Order d={data} />
          <Pcr6Faq d={data} />
          <Pcr6Author d={data} />
          <Pcr6Why d={data} />
          <Pcr6Clients d={data} />
          {!isRequestSample && <Pcr6Related d={data} />}
          <Pcr6Method d={data} />
        </div>
      </div>
      <Pcr6FinalCta d={data} />
      <Pcr6Popup productId={String(id ?? "")} productName={productName} titleSuffix={titleSuffix} w={w} />
    </>
  );
}

/*
 * ───────────────────────────── NOTES (2026-12-22, PCR v6) ─────────────────────────────
 * 1. Same shape as Mcr6Container (see dummy/docs/MCR_V6_FLOW_MAP.md): one client component that builds a Pcr6Data object `d` and renders the
 *    sections in page order; ids and the sidebar `items` must stay in sync (the scroll-spy looks sections up by id).
 * 2. No client fetches and no old `ReportDetails` context: the old PCR product page reads LayoutPropsProvider, which the server layout still
 *    provides around BOTH designs, so the shared request-sample page (children) keeps working untouched.
 * 3. OPEN ITEMS (need the backend): (a) H1 — the sample's "<Product> Production Cost Report 2026: <keywords>" two-line heading has no API field
 *    (MCR has ShortTitle); today h1 = "<Name> <HeadingForProductionCost>" like the old banner. (b) Related Reports ("Explore Other Production
 *    Cost Reports") — no API list exists; the layout passes `related` only if the payload ever carries `related_products`; empty = section + nav entry hidden.
 *    (c) Hero facts ("PDF + Excel", "10–12 weeks of analyst support") are fixed text like MCR; the sample derives them from the details table.
 * 4. Sections hide themselves when their data is empty (overview, details, process list, depth, pricing, faq, author, related), and so does the
 *    matching sidebar entry.
 * 5. Request-sample route: hero + sidebar + the old form (children) + the common sections; the page-specific sections are skipped.
 */


/* NOTE (2026-12-23): PCR static-word keys remapped to the real API keys (same English text). Old key -> new key:
 *   production_cost_reports_crumb -> production_cost_reports
 *   overview_nav -> overview
 *   scope_and_details_nav -> scope_and_details
 */