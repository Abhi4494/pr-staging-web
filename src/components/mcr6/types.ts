import type { Author } from "@/lib/author/api";
import type { API_ProductFaqs, CommonPricingPlan } from "@/interfaces";
import type { McrWords } from "@/lib/mcr/tr";

/** Everything the v6 sections need, assembled once in Mcr6Container from the layout's props (so sections never read the old context shape). */
export type Mcr6Crumb = { name: string; href?: string; isCurrent?: boolean };

export type Mcr6Data = {
  id: string;
  slug: string;
  /** CRM / popup name = the API BreadCrumb (what the old container calls `reportName`), e.g. "Sustainable Aviation Fuel (SAF)" */
  reportName: string;
  /** Display title used in headings (the API BreadCrumb already reads "<Product> Manufacturing Plant Project Report") */
  fullName: string;
  /** reportName without the trailing "Manufacturing Plant Project Report", e.g. "Portland Cement" — for sentences like "Plan Your <product> Plant" */
  productName: string;
  /** H1 text (API ShortTitle) */
  h1: string;
  crumbs: Mcr6Crumb[];
  lastUpdated?: string | null;
  authors?: Author[] | null;
  pricing: CommonPricingPlan[];
  faqs: API_ProductFaqs[];
  w?: McrWords;
  /** "Why Procurement Resource" counters from the API (fallback = static design values) */
  whyStats?: { priceTrends: string; costReports: string; plantReports: string };
};

export type Mcr6Tab = { label: string; href: string; tab: string };

/*
 * NOTES (2026-12-18): Mcr6Data is the single object every section receives (`d`). It is assembled once in Mcr6Container.tsx so that
 * sections never touch the old ReportDetails context. `reportName` is the CRM/popup name (what Freshworks receives); `fullName` is the
 * display title used in headings (currently the same string); `productName` is the short product for sentences.
 */
