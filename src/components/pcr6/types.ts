import type { Author } from "@/lib/author/api";
import type { API_ProductFaqs, CommonPricingPlan } from "@/interfaces";
import type { PcrWords } from "@/lib/pcr/tr";

/** One breadcrumb of the hero's crumb bar. */
export type Pcr6Crumb = { name: string; href?: string; isCurrent?: boolean };

export type Pcr6Tab = { label: string; href: string; tab: string };

/** One row of `pcr_report_list` (the process-wise reports of a product) — only the fields the design uses. */
export type Pcr6ProcessReport = { id: string; name: string; url: string; country: string; quarter: string; price: number; strike: number; discount: number };

/** One "Explore Other Production Cost Reports" card. */
export type Pcr6Related = { name: string; url: string; /** ProductID — lets "Request sample" open the popup for THIS product */ id?: string };

/** Everything the v6 sections need, assembled once in Pcr6Container from the layout's props (so sections never read the old context shape). */
export type Pcr6Data = {
  /** ProductID — sent as `ProductId` on every lead and in the Buy Now links */
  id: string;
  slug: string;
  /** Product name, e.g. "Lithium Hexafluorophosphate" (API Name). Used in sentences and as the popup / CRM resource name base. */
  productName: string;
  /** "<Product> Production Cost Report" — heading / CRM name used by popups and the sections (see note 1) */
  fullName: string;
  /** H1 text: "<Product> <HeadingForProductionCost>" — same string the old banner prints */
  h1: string;
  crumbs: Pcr6Crumb[];
  lastUpdated?: string | null;
  authors?: Author[] | null;
  pricing: CommonPricingPlan[];
  faqs: API_ProductFaqs[];
  reports: Pcr6ProcessReport[];
  related: Pcr6Related[];
  w?: PcrWords;
  /** "Why Procurement Resource" counters from the API (fallback = static design values) */
  whyStats?: { priceTrends: string; costReports: string; plantReports: string };
};

/*
 * NOTE 1 (2026-12-22): same idea as Mcr6Data. `fullName` = "<productName> Production Cost Report" is the display / CRM name. The old PCR
 * product popups send `resourceName={productName}` (just the product), so Pcr6Popup / the forms pass `productName` as the CRM resource name
 * and `fullName` only feeds on-page headings and popup titles.
 */
