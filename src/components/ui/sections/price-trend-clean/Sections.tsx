// ============================================================================
// Sections.tsx — server-rendered section components for /price-trends/[slug]
// ----------------------------------------------------------------------------
// Every export here is a SERVER component (no "use client") so the content
// ships in the RSC/SSR payload (crawlable, no hydration reflow → CLS-safe).
// The few genuinely-interactive pieces are reused as client islands:
//   • ProcurementTabs  (price-trend-products/ProcurementBasement) — tab switch
//   • ContactForm      (common/schedule-demo/ContactForm)         — lead form
//   • PtCarousel       (./PtCarousel)                              — sliders
// All three are already CLS-safe (fixed-dimension layouts).
// ============================================================================
import React from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
// wrapTagWithContainer no longer used here after the 2026-05-22 ProductOverview
// rollback (raw `.data-container` HTML) + accordion move to PtHistoricalAccordion.
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { ArrowUpRight, FileDown } from "lucide-react";
// Round-3 query-coverage redesign (2026-09-15) — see splitHeadedSections.ts.
import { splitHeadedSections } from "./splitHeadedSections";
// ── Fix B (2026-05-25) — dynamic-import the below-fold client islands ──────
// Each of these has its OWN client-JS chunk (carousel state, demo form +
// canvas captcha, accordion state). Wrapping with `next/dynamic` (ssr:true
// default) chunk-splits the JS out of the route's main bundle so it no
// longer parses/executes during the LCP-critical phase. The components still
// render server-side, so their markup ships in the SSR'd HTML → CLS-safe.
//
// Previous form (kept as plain `import` lines, commented for revert):
//   import PtCarousel from "./PtCarousel";
//   import ScheduleaDemo from "../../common/schedule-demo/ScheduleADemo";
//   import PtHistoricalAccordion from "./PtHistoricalAccordion";
const PtCarousel = dynamic(() => import("./PtCarousel"));
const ScheduleaDemo = dynamic(
  () => import("../../common/schedule-demo/ScheduleADemo"),
);
const PtHistoricalAccordion = dynamic(
  () => import("./PtHistoricalAccordion"),
);
// WhyDatabaseCard — client island for the "Why Procurement Database" carousel.
// Wraps each card's title/content in TruncatableText (reveals full text on
// hover/tap when the line-clamp clips) and renders a "Read more" pill as a
// mobile-discoverability affordance. Dynamic-imported so its client chunk
// stays out of the route's main bundle (LCP-critical phase).
const WhyDatabaseCard = dynamic(() => import("./WhyDatabaseCard"));
// ── Fix 3 (2026-05-25) — Suspense-streaming wrapper types ────────────────
// The Suspense wrappers (CountersServer / ClientsServer / TestimonialsServer
// at the bottom of this file) each `await` one of these promises and render
// the matching content section. Typed via `ReturnType<typeof fetchX>` so the
// promise shape stays in lockstep with the API client.
import {
  fetchClientLogos,
  fetchTestimonials,
  fetchCounterValues,
} from "@/lib/common/api";
import type { ClientLogos } from "../pcr/OurClientsPcr";
import type { TestimonialApiData } from "../homepage/TestimonialCarousel";
// import PtInfoTabs from "./PtInfoTabs"; // removed 2026-05-22 (see DatabaseSection)
// DemoForm no longer used here after the Schedule-a-Demo UI was rolled back to
// the shared ScheduleaDemo (which has its own ContactForm). Kept for revert.
// import DemoForm from "./DemoForm";
// `ScheduleaDemo` + `PtHistoricalAccordion` are now `dynamic(() => import(...))`
// up top — see the Fix B block above. The original static imports are kept in
// the comment there as the revert hook.

type KV = { key: string; value: string };
type ProductDetail = {
  HSCode?: string;
  ChemicalFormula?: string;
  CASNumber?: string;
  MolecularWeight?: string;
  product_other_info_one?: KV[];
  country_region?: KV[];
  product_other_info_two?: KV[];
} | null;

type HistoricalItem = { title?: string; sub_title?: string; description?: string };

// ─────────────────────────────────────────────────────────────────────────
// Procurement Resource Database (mockup + CTAs + dashboard image + tabs)
// ─────────────────────────────────────────────────────────────────────────
export const DatabaseSection = ({
  productName,
  url,
}: {
  productName: string;
  url: string;
}) => {
  const subscribeHref = url ? `/resource-center/${url}-price-trends/pricerequest` : "#";
  return (
    <section className="stn-pad-x py-[25px] md:py-[50px]">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="stn-h2 mb-5 font-light text-purple-1 md:mb-12">
          Procurement Resource Database
        </h2>
        <div className="flex flex-col items-center justify-center rounded-2xl bg-gray-1 lg:flex-row">
          <div className="w-full lg:w-1/2">
            <Image
              src="/price-trend-products/mockup.webp"
              alt={`${productName} price dashboard on the Procurement Resource Database`}
              width={600}
              height={400}
              sizes="(max-width: 1024px) 92vw, 600px"
              className="h-auto w-full rounded-2xl object-center"
            />
          </div>
          <div className="w-full p-5 text-left lg:w-1/2 lg:p-8">
            <p className="mb-6 leading-[1.8] text-black-2">
              Turn price intelligence into action with the Procurement Resource
              Database. Log in or subscribe to unlock live price trends,
              historical charts, supplier databases, cost curves, and
              analyst-backed insights across chemicals, agriculture, energy,
              packaging, and more.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="https://www.procurementresource.com/account/login"
                className="flex-1 rounded-full border border-purple-1 px-6 py-3.5 text-center font-medium text-purple-1 transition hover:bg-purple-1 hover:text-white"
              >
                Login
              </Link>
              <Link
                href={subscribeHref}
                className="flex-1 rounded-full border border-purple-1 px-6 py-3.5 text-center font-medium text-purple-1 transition hover:bg-purple-1 hover:text-white"
              >
                Subscribe
              </Link>
            </div>
          </div>
        </div>

        {/* Dashboard inclusion image REMOVED (2026-09-15, porting production
            commit f9977ffe, 2026-07-28: "hid DashboardInclusion entirely") —
            the second dashboard2.webp block duplicated the mockup image above
            with no new information. Kept commented per repo rule "never
            delete old code":
        <div className="mt-10 md:mt-14">
          <h2 className="stn-h2 mb-6 font-light text-purple-1">
            {productName} Dashboard Inclusions
          </h2>
          <div className="mx-auto max-w-5xl rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,81,255,0.15)]">
            <Image
              src="/price-trend-products/dashboard2.webp"
              alt={`${productName} price dashboard`}
              width={900}
              height={500}
              sizes="(max-width: 1024px) 92vw, 900px"
              className="h-auto w-full rounded-3xl"
            />
          </div>
        </div>
        */}

        {/* 3 info tabs (Historical / Analysis / Region) — standalone island
            (PtInfoTabs), rebuilt so we don't import the heavy Swiper-bearing
            ProcurementBasement tree. Fixed-height tab bodies → CLS-safe.
            REMOVED 2026-05-22 (user request — this was the discarded old-design
            block, with stale placeholder imagery). Kept commented for revert. */}
        {/* <PtInfoTabs /> */}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// Counters (static — no count-up animation, so no width churn / CLS)
// ─────────────────────────────────────────────────────────────────────────
export const Counters = ({
  counterValues,
}: {
  counterValues: Record<string, number | string> | null;
}) => {
  const items = [
    { label: "Products", count: counterValues?.total_products, show: !!counterValues?.total_products },
    { label: "Regions", count: 100, show: true },
    { label: "Subscriptions", count: counterValues?.Subscriptions, show: !!counterValues?.Subscriptions },
  ].filter((i) => i.show);
  if (items.length === 0) return null;
  return (
    <section className="stn-pad-x py-[25px] md:py-[50px]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((i) => (
          <div
            key={i.label}
            className="flex flex-col items-center rounded-2xl border border-gray-4 bg-gray-1 p-6 shadow-[0_1px_12px_0_#E5E3FF]"
          >
            <span className="main-inter text-[34px] font-bold text-purple-3 md:text-[40px]">
              {typeof i.count === "number" ? i.count.toLocaleString() : i.count}+
            </span>
            <p className="mt-1 text-lg text-black-2 md:text-2xl">{i.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// Historical Price Trends — native <details> accordion (zero-JS, CLS-safe)
// ─────────────────────────────────────────────────────────────────────────
// Rolled back 2026-05-22 (user request) to the production single-open accordion
// design — it was audited as CWV-neutral (see PtHistoricalAccordion header). The
// body still renders through `.pt-clean-prose` so the CURRENT table CSS +
// typography are preserved. This is now a thin server passthrough to the client
// island. The previous native-<details> implementation is preserved below.
export const HistoricalAccordion = ({
  productName,
  items,
}: {
  productName: string;
  items: HistoricalItem[];
}) => <PtHistoricalAccordion productName={productName} items={items} />;

// --- PREVIOUS native-<details> version (kept for revert) --------------------
// export const HistoricalAccordion = ({ items }: { items: HistoricalItem[] }) => {
//   if (!isArrayValidAndNotEmpty(items)) return null;
//   return (
//     <section id="pt-historical" className="scroll-mt-[100px] bg-gray-1 stn-pad-x py-10 md:py-12">
//       <div className="mx-auto max-w-7xl">
//         <h2 className="stn-h2 mb-6 font-light text-purple-1">Historical Price Trends</h2>
//         <div className="space-y-4">
//           {items.map((data, i) => {
//             const body = wrapTagWithContainer((data.description as string) || "", "table");
//             return (
//               <details
//                 key={i}
//                 open={i === 0}
//                 className="group overflow-hidden rounded-xl border border-[#E7E7FB] bg-white shadow-[1px_2px_4px_0px_rgba(235,239,255,1)] open:border-dark-purple-1"
//               >
//                 <summary className="flex cursor-pointer list-none items-center justify-between gap-4 border-l-[10px] border-purple-dark-1 px-6 py-4 [&::-webkit-details-marker]:hidden">
//                   <span>
//                     <span className="block font-['Lora',serif] text-2xl font-medium text-purple-1 md:text-3xl">
//                       {data.sub_title}
//                     </span>
//                     {data.title ? (
//                       <span className="mt-1 block font-body text-base font-normal text-black-3-1">
//                         {data.title}
//                       </span>
//                     ) : null}
//                   </span>
//                   <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-dark-purple-1 text-dark-purple-1 transition-transform duration-300 group-open:rotate-180">
//                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//                       <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                     </svg>
//                   </span>
//                 </summary>
//                 <div className="pt-clean-prose border-t border-gray-4 px-6 py-5" dangerouslySetInnerHTML={{ __html: body }} />
//               </details>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// ─────────────────────────────────────────────────────────────────────────
// Product Overview — split OtherDescription on the shortcode + structured box
// ─────────────────────────────────────────────────────────────────────────
// ROLLED BACK 2026-05-22 (user request) to the production ProductOverview
// design (price-trend-products/ProductOverview): `.price-trend-product-overview`
// wrapper, `.data-container` upper/lower prose, the `.gradient-header-acetoin`
// box with `.gradient-header` spec cells, `.bg-white-50` regional cards. Adapted
// from context-driven to prop-driven; `id="pt-overview"` + `scroll-mt` kept for
// the section nav. Server-rendered → CLS-safe.
//
// The previous custom "modern" version (SpecCard + gradient card) is preserved
// commented out at the bottom of this block for revert.
export const ProductOverviewSection = ({
  productName,
  otherDescription,
  detail,
}: {
  productName: string;
  otherDescription: string;
  detail: ProductDetail;
}) => {
  if (!otherDescription) return null;

  // Shortcode is a DELIMITER (discarded): [0] renders above the structured
  // detail box, [1] below it. (Verified the marker lives only in OtherDescription.)
  // `|| ""` (2026-09-15, round 3): the marker is absent on every product
  // sampled from the live API, so `lowerContent` was `undefined` in practice —
  // `dangerouslySetInnerHTML={{ __html: undefined }}` renders the literal
  // text "undefined" into the page. Pre-existing in production too (same
  // unguarded split there); fixed here only, per the "don't touch
  // resource-center" constraint.
  const upperContent = otherDescription.split("{{PRICE_TREND_PRODUCT_DETAIL}}")[0] || "";
  const lowerContent = otherDescription.split("{{PRICE_TREND_PRODUCT_DETAIL}}")[1] || "";

  // Round-3 query-coverage redesign (2026-09-15): split each half into its
  // real per-heading chunks (About {Product} / {Product} Product Details /
  // {Product} Production Processes / Methodology — whichever exist) so each
  // gets its own anchor + card instead of one undifferentiated blob. See
  // splitHeadedSections.ts + the matching nav-tab build in
  // PriceTrendCleanPage.tsx (same pure function, same input → same ids).
  const upperSections = splitHeadedSections(upperContent);
  const lowerSections = splitHeadedSections(lowerContent);
  const renderSections = (sections: ReturnType<typeof splitHeadedSections>) =>
    sections.map((s, i) => (
      <div
        key={s.id ?? `chunk-${i}`}
        id={s.id}
        className={`pt-clean-prose rounded-lg bg-white-50 p-6 ${s.id ? "scroll-mt-[100px]" : ""}`}
        dangerouslySetInnerHTML={{ __html: s.bodyHtml }}
      />
    ));

  if (detail) {
    const {
      HSCode,
      ChemicalFormula,
      CASNumber,
      MolecularWeight,
      product_other_info_one: firstTable,
      country_region: regions,
      product_other_info_two: secondTable,
    } = detail;

    const showRegions = isArrayValidAndNotEmpty(regions as Record<string, string>[]);
    const showSecondTable = isArrayValidAndNotEmpty(secondTable as Record<string, string>[]);
    const showHsCode = !!HSCode;
    const showChemicalFormula = !!ChemicalFormula;
    const showCasNumber = !!CASNumber;
    const showMolecularWeight = !!MolecularWeight;
    const showFirstTable = isArrayValidAndNotEmpty(firstTable as Record<string, string>[]);
    // The 4-cell spec grid (HS Code / Chemical Formula / CAS / Molecular Weight)
    // must only render when at least ONE of those fields exists. Otherwise — e.g.
    // coal, which has the first key/value table but none of the 4 specs — the
    // grid renders empty and its `mb-6` leaves a hollow gap (reported 2026-05-22).
    const showSpecGrid =
      showHsCode || showChemicalFormula || showCasNumber || showMolecularWeight;
    // Master flag: hide the heading + white card entirely when every cell/row is
    // empty (otherwise a hollow padded box renders under "Product Detail").
    const showProductDetailBox = showSpecGrid || showFirstTable;

    return (
      <div id="pt-overview" className="price-trend-product-overview scroll-mt-[100px]">
        {upperSections.length > 0 && (
          <div className="data-container upper-data-container-1 space-y-4">
            {renderSections(upperSections)}
          </div>
        )}
        <div
          id="pt-specs"
          className="gradient-header-acetoin scroll-mt-[100px] px-4 py-6 md:px-[36px] md:py-12"
        >
          {showProductDetailBox && (
            <div className="mx-auto w-full">
              {/* sub-heading rung (24px) — below the 30px section headings.
                  h5→h3 (2026-09-15, porting production's 2026-05-28 document-
                  outline fix, commit 5239707c) — this route had no h4 between
                  an h2 and this heading, so h5 was skipping a level. */}
              <h3 className="mb-6 text-center text-xl font-normal text-purple-2 md:text-2xl">
                {productName} Product Detail
              </h3>
              <div className="rounded-2xl bg-[rgba(255,255,255,0.5)] p-6 md:p-10">
                {showSpecGrid && (
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {showHsCode && (
                    <div>
                      <div className="gradient-header main-lora rounded-t-lg py-2 text-center text-lg font-normal text-white md:text-2xl">
                        Hs Code
                      </div>
                      <div className="rounded-b-lg bg-white py-5 text-center text-base text-black-1">
                        {HSCode as string}
                      </div>
                    </div>
                  )}
                  {showChemicalFormula && (
                    <div>
                      <div className="gradient-header main-lora rounded-t-lg py-2 text-center text-lg font-normal text-white md:text-2xl">
                        Chemical Formula
                      </div>
                      <div
                        className="rounded-b-lg bg-white py-5 text-center text-base text-black-1"
                        dangerouslySetInnerHTML={{ __html: ChemicalFormula as string }}
                      />
                    </div>
                  )}
                  {showCasNumber && (
                    <div>
                      <div className="gradient-header main-lora rounded-t-lg py-2 text-center text-lg font-normal text-white md:text-2xl">
                        Cas Number
                      </div>
                      <div className="rounded-b-lg bg-white py-5 text-center text-base text-black-1">
                        {CASNumber as string}
                      </div>
                    </div>
                  )}
                  {showMolecularWeight && (
                    <div>
                      <div className="gradient-header main-lora rounded-t-lg py-2 text-center text-lg font-normal text-white md:text-2xl">
                        Molecular Weight
                      </div>
                      <div className="rounded-b-lg bg-white py-5 text-center text-base text-black-1">
                        {MolecularWeight as string}
                      </div>
                    </div>
                  )}
                </div>
                )}

                {showFirstTable &&
                  (firstTable as Record<string, string>[]).map((row, index, arr) => {
                    const { key, value } = row;
                    const isLastIndex = index === arr.length - 1;
                    return (
                      <div
                        key={index}
                        className={`${!isLastIndex ? "mb-2" : ""} flex flex-wrap items-center rounded-md border border-gray-4 bg-white px-6 py-4 md:gap-10`}
                      >
                        <span className="block text-lg font-medium md:w-[20%]">{key}</span>
                        <p className="mt-1 leading-[1.8] text-black-1 md:w-[70%]">{value}</p>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {(showRegions || showSecondTable) && (
            <div className={`space-y-6 ${showProductDetailBox ? "mt-4 pt-8" : ""}`}>
              {showRegions && (
                <>
                  {/* h5→h3, tile h3→h4 (2026-09-15, porting production's
                      2026-05-28 document-outline fix, commit 5239707c). */}
                  <h3 className="mb-8 text-xl font-medium text-purple-1 md:text-2xl">
                    {productName} Regional Coverage
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {(regions as Record<string, string>[]).map((region, index) => {
                      const { key, value } = region;
                      return (
                        <div
                          key={index}
                          className="bg-white-50 rounded-lg transition-shadow duration-300 hover:shadow-lg"
                        >
                          <h4 className="mb-2 rounded-t-lg bg-purple-2 p-2 text-center text-xl font-medium text-white">
                            {key}
                          </h4>
                          <div className="list-disc space-y-1 px-4 py-2 leading-[1.8] text-black-1">
                            {value}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {showSecondTable && (
                <div className="bg-white-50 rounded-lg p-6 transition-shadow duration-300 hover:shadow-lg">
                  <div className="space-y-2">
                    {(secondTable as Record<string, string>[]).map((row, index) => {
                      const { key, value } = row;
                      return (
                        <p
                          key={index}
                          className="flex flex-col items-start justify-between pb-4 sm:flex-row sm:items-center"
                        >
                          <span className="main-lora mb-2 w-full text-lg font-medium text-black-1 sm:mb-0 sm:w-3/10">
                            {key}
                          </span>
                          <span className="w-full text-black-2 sm:w-7/10">{value}</span>
                        </p>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {lowerSections.length > 0 && (
          <div className="data-container lower-data-container-1 space-y-4">
            {renderSections(lowerSections)}
          </div>
        )}
      </div>
    );
  }

  // No structured detail → just the upper prose (matches old `data-container-2`),
  // still split into its own per-heading anchored cards.
  return (
    <div id="pt-overview" className="price-trend-product-overview scroll-mt-[100px]">
      <div className="data-container data-container-2 space-y-4">
        {renderSections(upperSections)}
      </div>
    </div>
  );
};

/* --- PREVIOUS custom "modern" Product Overview (kept for revert) ------------
const SpecCard = ({ label, value, html }: { label: string; value?: string; html?: string }) => (
  <div className="overflow-hidden rounded-xl border border-gray-4">
    <div className="bg-gradient-to-r from-purple-1 to-purple-3 py-2.5 text-center font-['Lora',serif] text-base font-normal text-white md:text-lg">
      {label}
    </div>
    {html ? (
      <div className="bg-white px-3 py-4 text-center text-base text-black-1" dangerouslySetInnerHTML={{ __html: html }} />
    ) : (
      <div className="bg-white px-3 py-4 text-center text-base text-black-1">{value}</div>
    )}
  </div>
);
// ProductOverviewSection (custom): upper pt-clean-prose → gradient card with
// SpecCard grid + first table + Regional Coverage + second table → lower prose,
// inside <section id="pt-overview" className="scroll-mt-[100px] stn-pad-x py-10
// md:py-12"> with a max-w-7xl wrapper. Replaced by the production rollback above.
--------------------------------------------------------------------------- */

// ─────────────────────────────────────────────────────────────────────────
// Methodology (static image + link)
// ─────────────────────────────────────────────────────────────────────────
// Methodology (static image + link) — standalone again after the merge was
// rolled back 2026-05-22 (user request).
// ─────────────────────────────────────────────────────────────────────────
// 2026-05-22 (user request): KEEP the previous card heading (dark-purple band +
// "Our Price Analysis Methodology" + the validation subtitle) but FIX the image,
// which was reported "very small" on xl — it was capped at max-w-3xl (768px).
// Removing the cap lets the image fill the card width (~native 1200px on xl) so
// it reads big/crisp, while the heading stays exactly as before. CLS-0 holds:
// the image keeps explicit width/height + h-auto w-full → Next reserves the
// aspect-ratio box at SSR (no legacy `layout` prop). Below the fold → never LCP.
export const MethodologySection = () => (
  <section id="pt-methodology" className="scroll-mt-[100px] stn-pad-x pb-10 pt-5 md:pb-12 md:pt-6">
    <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-gray-4 bg-gradient-to-b from-white to-gray-1">
      <div className="bg-dark-purple-1 px-6 py-5 md:px-8 md:py-6">
        <h2 className="font-['Lora',serif] text-xl font-medium text-white md:text-2xl">
          Our Price Analysis Methodology
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-gray-5">
          Every price point is collected, cross-checked and validated through a
          transparent, repeatable framework before it reaches you.
        </p>
      </div>
      {/* Trimmed bottom padding (was py-9 → pb-5/6) — the space under the
          "View Detailed Methodology" button was too tall (reported 2026-05-22). */}
      <div className="flex flex-col items-center px-5 pb-5 pt-7 md:px-8 md:pb-6 md:pt-9">
        {/* Full-width (was max-w-3xl) → fills the card, big on xl. */}
        <Image
          src="/price-trends/price-trend-methodology.webp"
          alt="Procurement Resource price analysis methodology"
          width={1200}
          height={450}
          sizes="(max-width: 1024px) 92vw, 1150px"
          className="h-auto w-full"
        />
        <Link
          href="/methodology/price-trends"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-purple-1 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-purple-2"
        >
          View Detailed Methodology
          <ArrowUpRight size={20} />
        </Link>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────────────────────────────────
// Schedule a Demo — UI restored to the OLD page (user request 2026-05-22).
// Reuses the shared `ScheduleaDemo` (left image card with overlay heading +
// right ContactForm) inside the same bg-gray-1 band, with the production
// `ptext`. `ScheduleaDemo` is its own "use client" island (Image + ContactForm,
// no Swiper) → safe in this server tree and CLS-safe. id="pt-demo" + scroll-mt
// kept on the wrapper for the section nav.
// ─────────────────────────────────────────────────────────────────────────
export const DemoSection = () => (
  <div
    id="pt-demo"
    className="w-full scroll-mt-[100px] bg-gray-1 py-[25px] md:py-[50px] xl:pb-[50px]"
  >
    <ScheduleaDemo
      className="max-w-7xl"
      ptext="Experience how Procurement Resource transforms raw material price data into clear, decision ready intelligence. Optimise your performance with reliable, expert market data and analysis. Schedule your demo today to experience a live walk-through where our experts will showcase interactive price charts, forecasted prices, and insights driving the prices for your key commodities, tailored to your workflows. Contact us now!"
    />
  </div>
);

/* --- MERGED Methodology+Demo section (rolled back 2026-05-22, kept for revert)
const DEMO_POINTS = [
  "Interactive price charts & forecasts",
  "Region-wise drivers behind every move",
  "A walkthrough tailored to your commodities",
];
export const MethodologyDemoSection = () => (
  <section id="pt-methodology" className="scroll-mt-[100px] stn-pad-x pb-12 pt-5 md:pb-16 md:pt-6">
    <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-gray-4 bg-gradient-to-b from-white to-gray-1">
      <div className="bg-dark-purple-1 px-6 py-5 md:px-8 md:py-6">
        <h2 ...>Our Price Analysis Methodology</h2>
        <p ...>Every price point is collected, cross-checked and validated ...</p>
      </div>
      <div className="grid grid-cols-1 gap-7 px-5 py-7 md:px-8 md:py-9 lg:grid-cols-2 lg:gap-10">
        LEFT: methodology image (560px) + View Detailed Methodology link, justify-center.
        RIGHT (id="pt-demo"): "Schedule a Demo" heading + pitch + DEMO_POINTS bullets + <DemoForm />.
      </div>
    </div>
  </section>
);
--------------------------------------------------------------------------- */

// ─────────────────────────────────────────────────────────────────────────
// Still Need Help (static contact cards)
// ─────────────────────────────────────────────────────────────────────────
const HELP_REGIONS = [
  { region: "Europe & Africa", phone: "+44 7573 171117" },
  { region: "USA & Canada", phone: "+1 307 363 1045" },
  { region: "APAC", phone: "+91 8850629517" },
];
export const StillNeedHelp = () => (
  <section className="stn-pad-x pb-12 md:pb-16">
    <div className="mx-auto max-w-7xl rounded-3xl bg-blue-4 px-7 py-9 md:px-12 md:py-11">
      <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
        <p className="font-['Inter'] text-xl font-medium text-white md:text-[28px]">Still need help?</p>
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3 lg:w-auto">
          {HELP_REGIONS.map(({ region, phone }) => (
            <div key={region} className="rounded-xl bg-white/10 px-4 py-3.5 backdrop-blur-[2px] sm:min-w-[200px]">
              <p className="text-base font-medium text-white">{region}</p>
              <p className="mt-2 text-sm text-white/90">{phone}</p>
              <p className="mt-1 break-all text-sm text-white/90">sales@procurementresource.com</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────────────────────────────────
// Related Reports (pcr + mcr)
// ─────────────────────────────────────────────────────────────────────────
export const RelatedReportsSection = ({
  pcr,
  mcr,
}: {
  pcr: Record<string, string>[];
  mcr: Record<string, string>[];
}) => {
  const hasData = (pcr && pcr.length > 0) || (mcr && mcr.length > 0);
  if (!hasData) return null;
  const all = [
    ...(pcr?.map((it) => ({
      title: it.ShortName || it.Name,
      desc: it.ShortDescription,
      url: `/cost-analysis/${it.Url}`,
      sample: "requestsample",
    })) ?? []),
    ...(mcr?.map((it) => ({
      title: it.ShortTitle || it.Title,
      desc: it.ShortDescription,
      url: `/reports/${it.Url}`,
      sample: "request-sample",
    })) ?? []),
  ];
  // ROLLED BACK 2026-05-22 (user request) to the production RelatedReports
  // design: stacked full-width cards with the from-white→indigo-50 gradient
  // header strip (md:rounded-br-4xl) + "Request Free Sample" / "View More"
  // links. Data mapping + self-hide are unchanged. Server-rendered → CLS-safe.
  // The previous 2-col grid version is preserved commented below.
  return (
    <section id="pt-reports" className="main-order-report-sec scroll-mt-[100px] bg-white stn-pad-x py-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="stn-h2 mb-8 font-light text-purple-1">Other Related Reports</h2>
        <div className="space-y-6">
          {all.map((r, i) => (
            <div
              key={i}
              className="rounded-xl border border-gray-4 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="w-full bg-gradient-to-b from-white to-indigo-50 pl-6 pt-6 md:max-w-3xl md:rounded-br-4xl">
                <h3 className="main-inter pb-4 text-left text-lg font-medium text-purple-1 md:text-2xl">
                  {r.title}
                </h3>
              </div>
              <div className="px-6 pb-6">
                <p className="my-4 text-base leading-relaxed text-black-1">{r.desc}</p>
                <div className="mt-4 flex shrink-0 flex-col justify-end gap-3 md:mt-0 md:flex-row">
                  <Link
                    href={`${r.url}/${r.sample}`}
                    className="flex items-center justify-center gap-2 rounded-lg border border-purple-1 px-4 py-2 text-base font-medium text-purple-1 transition hover:bg-purple-2 hover:text-white"
                  >
                    <FileDown className="h-5 w-5" />
                    Request Free Sample
                  </Link>
                  <Link
                    href={r.url}
                    className="flex items-center justify-center gap-2 rounded-lg bg-purple-1 px-8 py-2 text-center text-base font-medium text-white transition hover:bg-purple-2"
                  >
                    View More
                    <ArrowUpRight />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* --- PREVIOUS 2-col grid Related Reports (kept for revert) ------------------
   <section id="pt-reports" className="scroll-mt-[100px] stn-pad-x py-10 md:py-12">
     <div className="mx-auto max-w-7xl">
       <h2 className="stn-h2 mb-8 font-light text-purple-1">Other Related Reports</h2>
       <div className="grid grid-cols-1 gap-5 md:grid-cols-2">  ...cards with
       rounded-t-xl gradient header + grow flex body + the same two links...  </div>
     </div>
   </section>
--------------------------------------------------------------------------- */

// ─────────────────────────────────────────────────────────────────────────
// Related News (article_list)
// ─────────────────────────────────────────────────────────────────────────
export const RelatedNewsSection = ({ articles }: { articles: Record<string, string>[] }) => {
  if (!isArrayValidAndNotEmpty(articles)) return null;
  return (
    <section className="stn-pad-x py-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex items-center justify-between md:mb-8">
          <h2 className="stn-h2 text-purple-1">Related News</h2>
          <Link
            href="/news-and-articles"
            className="flex items-center gap-1 rounded-md border border-purple-1 px-4 py-2 text-base font-medium text-purple-1 transition hover:bg-purple-2 hover:text-white"
          >
            View All
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Link
              key={i}
              href={`/news-and-articles/${a.Url}`}
              className="block rounded-lg bg-gray-1 p-3 shadow-sm transition hover:shadow-md"
            >
              {/* Fixed-height media box → image load can't shift the card. */}
              <div className="relative h-48 w-full overflow-hidden rounded-md bg-gray-4">
                {a.CardImage ? (
                  <Image
                    src={a.CardImage}
                    alt={a.Title || "Related news"}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-purple-1">{a.Title}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// Our Clients — single consolidated logo carousel (dark panel, mono-white)
// ─────────────────────────────────────────────────────────────────────────
// CONTINUOUS MARQUEE 2026-05-22 (user request): the client logos now glide
// continuously like a metro announcement board — replacing the paged PtCarousel
// (and its on-card arrows). Pure CSS (.pt-marquee in price-trend-clean.css), no
// Swiper, no JS: transform-only animation → CLS/INP-safe, pauses on hover. The
// list is duplicated so the -50% shift loops seamlessly; each card carries a
// margin (not flex gap) so the wrap is exact. Duration scales with the logo
// count so speed is constant regardless of how many logos the API returns.
export const ClientsSection = ({ logos }: { logos: { Name?: string; Image?: string }[] }) => {
  if (!isArrayValidAndNotEmpty(logos)) return null;
  const durationSec = Math.max(18, logos.length * 3);
  const loop = [...logos, ...logos];
  return (
    <section className="stn-pad-x py-10 md:py-12">
      <div className="mx-auto max-w-7xl rounded-3xl bg-dark-purple-1 px-4 py-9 md:px-8 md:py-11">
        <p className="mb-7 text-center text-sm font-medium uppercase tracking-wider text-white/55">
          Trusted by leading enterprises worldwide
        </p>
        <div className="pt-marquee">
          <ul
            className="pt-marquee-track items-center"
            style={{ animationDuration: `${durationSec}s` }}
          >
            {loop.map((logo, i) => (
              <li
                key={i}
                // Second copy is decorative — hide it from assistive tech.
                aria-hidden={i >= logos.length}
                // Hover-glow (restored): the card brightens, its border lifts and
                // a soft white halo appears, and the logo goes to full opacity.
                // Paint-only (border/bg/shadow/opacity) → no layout shift; the
                // marquee already pauses on hover so the glow is easy to land on.
                className="group mr-4 flex h-[72px] w-[150px] shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-4 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(255,255,255,0.22)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.Image as string}
                  alt={logo.Name ?? "Client logo"}
                  width={140}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[44px] w-auto object-contain opacity-70 transition-opacity duration-300 [filter:brightness(0)_invert(1)] group-hover:opacity-100"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// Testimonials — carousel of fixed-height cards
// ─────────────────────────────────────────────────────────────────────────
type Testimonial = { Name?: string; Content?: string; Designation?: string };
export const TestimonialsSection = ({ items }: { items: Testimonial[] }) => {
  if (!isArrayValidAndNotEmpty(items)) return null;
  return (
    <section className="stn-pad-x bg-gray-1 py-10 md:py-14">
      <div className="mx-auto max-w-7xl">
        {/* section-heading rung (30px), aligned with the stn-h2 sections */}
        <h2 className="mb-8 font-['Lora',serif] text-2xl font-medium text-purple-2 md:text-[30px]">
          What our clients say
        </h2>
        <PtCarousel ariaLabel="Client testimonials" autoPlay interval={4000} showArrows showDots>
          {items.map((t, i) => (
            <figure
              key={i}
              className="flex h-[280px] w-[88%] shrink-0 snap-start flex-col rounded-2xl border border-gray-4 bg-white p-6 shadow-[0_1px_3px_rgba(16,24,40,0.04)] sm:w-[46%] lg:w-[31.5%]"
            >
              <svg className="text-purple-lg" width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H5.5A1.67 1.67 0 0 1 7.17 9.5V6Zm10 0A5.17 5.17 0 0 0 12 11.17V18h6.83v-6.83H15.5a1.67 1.67 0 0 1 1.67-1.67V6Z" />
              </svg>
              {/* line-clamp count must match what fits in the fixed-height card
                  so the clamp (and its "…") actually triggers. `grow` previously
                  let the box stretch past the clamp line, so long quotes were cut
                  by the card height with no ellipsis. Author block is pinned to
                  the bottom with mt-auto. */}
              <blockquote className="mt-4 line-clamp-4 text-[15px] leading-7 text-black-2">{t.Content}</blockquote>
              <figcaption className="mt-auto border-t border-gray-4 pt-4">
                <span className="block font-medium text-black-1">{t.Name}</span>
                {t.Designation ? <span className="block text-sm text-gray-6">{t.Designation}</span> : null}
              </figcaption>
            </figure>
          ))}
        </PtCarousel>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// Why Procurement Database — static 4-card carousel (was a Swiper)
// ─────────────────────────────────────────────────────────────────────────
// ROLLED BACK 2026-05-22 (user request): the production "Why Procurement
// Database" UI (image card with a bottom-left white title overlay + clamped
// blurb), but driven by our own PtCarousel instead of Swiper. Slide widths
// (~88% / 48% / 40%) mimic the old slidesPerView 1 / 2 / 2.4; autoplay 3s.
// Cards are server-rendered children → CLS-safe. Previous custom numbered-card
// version preserved commented below.
// ----------------------------------------------------------------------------
// 2026-05-25 update — content + interaction parity with the
// price-trend-products ProcurementDatabase swiper:
//   1. WHY_DB_CARDS data replaced 1:1 with the data array used in
//      ProcurementDatabase.tsx (real value-prop copy instead of the
//      placeholder Q1-acetoin lorem-ipsum). The earlier WHY_DB_CARDS body
//      is preserved at the bottom of this block as the revert hook.
//   2. The card markup is now <WhyDatabaseCard /> (client island) — adds the
//      truncation-tooltip + Read-more pill behaviour. Hover (desktop) or tap
//      (mobile) on clipped title/content reveals the full text in a
//      portaled tooltip; a purple "Read more" pill renders at the
//      bottom-right of any card whose copy is actually clipped, so mobile
//      users have a visible affordance for the same reveal.
const WHY_DB_CARDS = [
  {
    image: "/price-trend-products/assistance-from-experts.webp",
    title: "Extensive Commodity Price Database",
    content:
      "Track prices, market movements, supply-demand dynamics, and industry developments across hundreds of commodities through a centralized intelligence platform built for informed procurement decisions.",
  },
  {
    image: "/price-trend-products/client-satisfaction.webp",
    title: "Reliable Price Forecasting & Market Outlooks",
    content:
      "Understand market fluctuations using analyst-backed forecasts, historical pricing patterns, and evolving industry trends to strengthen sourcing strategies and budget planning.",
  },
  {
    image: "/price-trend-products/assured-quality.webp",
    title: "Data Driven Cost & Procurement Optimization",
    content:
      "Leverage cost models, pricing benchmarks, and procurement insights to evaluate purchasing opportunities, improve negotiations, and enhance operational efficiency.",
  },
  {
    image: "/price-trend-products/client-satisfaction.webp",
    title: "Global Coverage with region-specific Market Insights",
    content:
      "Access region-specific price trends, trade activities, capacity changes, and supply chain developments influencing commodity markets worldwide.",
  },
];
export const WhyDatabaseSection = () => (
  <section className="stn-pad-x py-8 md:py-14">
    <div className="mx-auto max-w-7xl">
      <h2 className="stn-h2 mb-6 text-purple-1 md:mb-8">Why Procurement Database</h2>
      <PtCarousel
        ariaLabel="Why Procurement Database"
        autoPlay
        interval={3000}
        showArrows
        showDots
      >
        {WHY_DB_CARDS.map((item, i) => (
          // Client island per card — owns its own truncation state and
          // renders the per-element TruncatableText + the card-level
          // "Read more" pill. See ./WhyDatabaseCard.tsx for behaviour.
          <WhyDatabaseCard key={i} item={item} />
        ))}
      </PtCarousel>
    </div>
  </section>
);

/* --- PREVIOUS WHY_DB_CARDS placeholder copy (kept for revert) ---------------
const WHY_DB_CARDS_PREV = [
  { image: "/price-trend-products/assistance-from-experts.webp", title: "Assistance from Experts",
    content: "Throughout 2024, the Asian acetoin market experienced fluctuating trends ... Post-S..." },
  { image: "/price-trend-products/client-satisfaction.webp",    title: "Client's Satisfaction",
    content: "Throughout 2024, the Asian acetoin market experienced fluctuating trends ... Post-S..." },
  { image: "/price-trend-products/assured-quality.webp",        title: "Assured Collaboration",
    content: "Throughout 2024, the Asian acetoin market experienced fluctuating trends ... Post-S..." },
  { image: "/price-trend-products/client-satisfaction.webp",    title: "Global Insights",
    content: "Throughout 2024, the Asian acetoin market experienced fluctuating trends ... Post-S..." },
];
// Previous inline card markup (pre-2026-05-25, before WhyDatabaseCard extraction):
//   <div className="w-[88%] shrink-0 snap-start p-2 sm:w-[48%] lg:w-[40%]">
//     <div className="relative mb-3 h-[300px] w-full overflow-hidden">
//       <Image src={item.image} alt={item.title} fill sizes="..." className="rounded-md object-cover" />
//       <div className="absolute bottom-0 left-0 w-[70%] rounded-tr-2xl bg-white py-2 pr-6 md:w-[75%]">
//         <h3 className="text-lg font-medium text-purple-1 md:text-2xl">{item.title}</h3>
//       </div>
//     </div>
//     <p className="line-clamp-4 text-justify text-base leading-relaxed text-black-1">
//       {item.content}
//     </p>
//   </div>
--------------------------------------------------------------------------- */

/* --- PREVIOUS custom numbered-card "Why the Procurement Database" (revert) ---
const WHY_CARDS = [
  { title: "Live & historical pricing", desc: "Monthly, quarterly and yearly price series across regions, refreshed continuously." },
  { title: "Forecasts you can plan on", desc: "Short- and long-term outlooks built from supply-demand and capacity analysis." },
  { title: "Drivers, not just numbers", desc: "News, policy updates and the market forces behind every price move." },
  { title: "Procurement-ready exports", desc: "Benchmark contracts and budget with analyst-validated, downloadable data." },
];
// Rendered 210px-tall numbered cards (1..4) in PtCarousel with showArrows + showDots.
--------------------------------------------------------------------------- */

// =============================================================================
// Suspense-streaming server wrappers + CLS-safe fallbacks  (Fix 3, 2026-05-25)
// -----------------------------------------------------------------------------
// PURPOSE: the H1 / banner / analytics body of this page can render the moment
// `getDetail` resolves, but the page used to also block on three GLOBAL fetches
// — counter values, client logos, testimonials — that every product page
// makes. On cache-miss / regeneration that held the HTML stream open for ~4s
// (measured 2026-05-25), which is exactly the LCP we saw.
//
// Fix: each global fetch lives INSIDE its own self-contained async server
// component below. PriceTrendCleanPage drops them under <Suspense> boundaries.
// React renders the fallback first, then streams the resolved markup the
// moment that wrapper's `await` lands. page.tsx no longer touches these
// fetches at all — wrapping a section in <Suspense> is the ONLY contract
// needed to make a slow data source non-blocking for LCP.
//
// PARALLELISM: Suspense siblings all start rendering concurrently — React
// dispatches each `await` in parallel, same effective parallelism as the old
// Promise.allSettled but without coupling them to the page-detail fetch.
//
// CLS — each fallback below reserves the same outer dimensions as the section
// it stands in for, so the fallback→resolved swap doesn't move anything
// beneath it.
// =============================================================================

export const CountersServer = async () => {
  const resp = await fetchCounterValues();
  const counterValues =
    typeof resp !== "string" && resp?.statusCode === 200 && resp?.data
      ? (resp.data as Record<string, number | string>)
      : null;
  return <Counters counterValues={counterValues} />;
};

export const ClientsServer = async () => {
  const resp = await fetchClientLogos();
  const logos: ClientLogos[] =
    typeof resp !== "string" &&
    resp?.statusCode === 200 &&
    Array.isArray(resp?.data) &&
    resp.data.length > 0
      ? resp.data
      : [];
  return <ClientsSection logos={logos} />;
};

export const TestimonialsServer = async () => {
  const resp = await fetchTestimonials();
  const items: TestimonialApiData[] =
    resp?.statusCode === 200 && resp?.data ? resp.data : [];
  return <TestimonialsSection items={items} />;
};

// ── Fallbacks — visually present but unfocusable / hidden from assistive tech.
//    Each reserves the outer-dimension footprint of the real section so the
//    swap from fallback → resolved is a no-op for the layout below.

export const CountersFallback = () => (
  <section className="stn-pad-x py-[25px] md:py-[50px]" aria-hidden>
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-[128px] rounded-2xl border border-gray-4 bg-gray-1"
        />
      ))}
    </div>
  </section>
);

export const ClientsFallback = () => (
  <section className="stn-pad-x py-10 md:py-12" aria-hidden>
    <div className="mx-auto h-[152px] max-w-7xl rounded-3xl bg-dark-purple-1" />
  </section>
);

export const TestimonialsFallback = () => (
  <section className="stn-pad-x bg-gray-1 py-10 md:py-14" aria-hidden>
    <div className="mx-auto max-w-7xl">
      {/* Heading rung placeholder — matches the `mb-8 text-[30px]` heading
          height above the real carousel so the carousel itself stays at the
          same Y while resolving. */}
      <div className="mb-8 h-9 w-72 max-w-full rounded bg-gray-3" />
      <div className="flex gap-4 overflow-hidden">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-[280px] w-full shrink-0 rounded-2xl border border-gray-4 bg-white sm:w-[46%] lg:w-[31.5%]"
          />
        ))}
      </div>
    </div>
  </section>
);
