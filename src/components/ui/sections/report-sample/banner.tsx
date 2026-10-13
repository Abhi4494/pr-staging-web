import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import Image from "next/image";
import WrittenBySection from "../../common/WrittenBySection";
import type { Author } from "@/lib/author/api";
// import Link from "next/link"; // see note 1
import { BannerSampleTrigger } from "../../common/BannerSamplePopup";
import { PCRStaticKey } from "@/lib/pcr/static-translations";
import ExpandableDescription from "./ExpandableDescription";
import { PdfDownloadIcon } from "./PdfDownloadIcon"; // see note 8

type Props = {
  reportDetail: Record<string, unknown>;
  pricingDetails?: Record<string, string | number>[];
  authors?: Author[] | null; // see note 2
  slug?: string; // see note 3
  requestSampleHref?: string;
  staticWords?: Readonly<Partial<Record<PCRStaticKey, string>>>;
  // 2026-10-13 — localized trees pass true: translated CTA copy is longer than
  // the English one-liner, so the label may wrap instead of overflowing.
  allowCtaWrap?: boolean;
};

function Banner({
  reportDetail,
  pricingDetails,
  authors,
  slug,
  requestSampleHref,
  staticWords,
  allowCtaWrap = false,
}: Props) {
  const plan = pricingDetails?.[0];
  if (false) console.log(plan); // see note 4

  if (!reportDetail) return null;

  const requestSampleText =
    staticWords?.request_sample || "Download Free Sample"; // see note 5
  const lastUpdatedText = staticWords?.last_updated || "Last Updated";
  const writtenByText = staticWords?.written_by || "Written By";

  return (
    <>
      <section>
        <div className="stn-pad-x py-[25px] space-y pr-gradient-1 text-white">
          <div>
            <h1 className="stn-h1">{reportDetail.shortName as string}</h1>
          </div>
          <div>
            <BreadCrumbs className="py-2">
              <BreadCrumb href={"/"} name="Home" />
              <BreadCrumb href={"/cost-analysis"} name="All Products" />
              <BreadCrumb
                name={reportDetail.breadcrumb as string}
                isCurrent={true}
              />
            </BreadCrumbs>
          </div>
          <div className="bg-black/16 min-h-10">
            <div className="flex gap-2 py-2 pt-5 lg:pt-8 xl:pb-0 xl:min-h-[236px]">
              <div className="hidden md:block h-full md:min-w-[150px] mob-md:max-w-[90px]">
                {/* see note 6 */}
                <Image
                  src={"/report-detail-img-without-shadow-v2.webp"}
                  width={500}
                  height={500}
                  alt="Report Cover"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="px-1 flex-1 flex flex-col space-y-2">
                <div className="flex text-purple-lg">
                  <p>
                    {lastUpdatedText}: {reportDetail.lastUpdated as string}
                  </p>
                </div>
                <h2 className="text-lg lg:text-xl">
                  {reportDetail.name as string}
                </h2>
                {/* see note 7 */}
                <ExpandableDescription
                  text={reportDetail.shortDescription as string}
                  className="font-normal mt-1 xl:pr-4 leading-7"
                />
                <div className="flex flex-col  lg:flex-row justify-between gap-4 max-lg:mt-4 lg:mt-2 pb-2 pr-2">
                  {/* see note 8 */}
                  <BannerSampleTrigger
                    href={
                      requestSampleHref ||
                      (slug ? `/cost-analysis/${slug}/requestsample` : "#")
                    }
                    className={`inline-flex items-center justify-center gap-2 bg-white text-red-500 border border-[#ff0000] font-bold text-sm leading-normal text-center px-5 py-3 rounded-full ${allowCtaWrap ? "" : "whitespace-nowrap"} transition-colors`}
                  >
                    <PdfDownloadIcon className="w-4 h-4 shrink-0" />
                    {requestSampleText}
                  </BannerSampleTrigger>
                </div>
              </div>
            </div>
          </div>
          {/* see note 9 */}
          <WrittenBySection
            authors={authors}
            lastUpdated={reportDetail.lastUpdated as string | null | undefined}
            showLastUpdated={false}
            writtenByLabel={writtenByText}
          />
        </div>
      </section>
    </>
  );
}

export default Banner;

/* ============================================================================
 * NOTES (repo comment convention, adopted 2026-09-09 for this file): no
 * inline multi-line comments — explanations live here, one-line "see note N"
 * pointers mark the spot above. Old/removed JSX is preserved below rather
 * than deleted, per repo rule.
 * ==========================================================================
 *
 * [1] `Link` import — unused since 2026-08-25, when the "Request Sample"
 *     pill switched from a plain <Link> to <BannerSampleTrigger> (the popup
 *     trigger, see note 8). Kept commented rather than deleted.
 *
 * [2] `authors` (line 13) — Author Module (2026-04-27, PCR pass): real
 *     authors from `fetchPCReportAuthors`, pre-filtered through
 *     `hasPublicProfile` upstream in the layout. Optional/nullable
 *     defensively. Rendered via <WrittenBySection> (see note 9), which
 *     mirrors the MCR banner's placement and handles all four shapes:
 *     null/empty -> renders nothing; 1 author -> avatar + name pill; 2+
 *     authors -> no avatar, names joined "A, B and C".
 *
 * [3] `slug` (line 14) — threaded through from
 *     `cost-analysis/[slug]/layout.tsx` (2026-05-11) so the CTA can build
 *     `/cost-analysis/<slug>/requestsample`, matching navTabsList[1] and the
 *     PCR card lists (PCRReportListItem / PCRCardsList).
 *
 * [4] `if (false) console.log(plan)` (line 28) keeps `plan` referenced now
 *     that the pricing block that used to render it is commented out (see
 *     note 7's preserved snippet), so eslint's no-unused-vars stays quiet
 *     without deleting `plan` / `pricingDetails`.
 *
 * [5] Request-sample CTA fallback text (lines 32-33) changed 2026-09-09 (user
 *     spec): "Request Sample" -> "Request a Free Sample Report" -> (later
 *     same day) "Download Free Sample", the current value. Still
 *     overridable via `staticWords.request_sample`.
 *
 * [6] Report-cover image (line 56) hidden below 768px (2026-09-09, user
 *     spec) via `hidden md:block` — Tailwind's default `md` breakpoint is
 *     exactly 768px, so no custom breakpoint is needed.
 *
 * [7] Description (lines 76-79) switched 2026-09-09 (user spec) from a plain
 *     `line-clamp-3` <p> to <ExpandableDescription>, which line-clamps to 3
 *     lines with a "See more"/"See less" toggle BELOW the `xl` breakpoint
 *     only (>=1280px always shows the full text, no toggle) — see
 *     ExpandableDescription.tsx for the truncation-detection mechanics.
 *
 *     The purple "Details : <country> - based plant <quarter>" line that
 *     used to sit above the description (in the `text-purple-lg` div) was
 *     replaced 2026-05-19 (client request via Akanksha) with the
 *     "Last Updated <date>" value shown there today:
 *       <p>
 *         Details :{" "}
 *         {(reportDetail.country as Record<string, string>).CountryName}{" "}
 *         - based plant {reportDetail.quarter as string}
 *       </p>
 *     A duplicate of that same date is suppressed at the bottom of the
 *     banner via `showLastUpdated={false}` — see note 9.
 *
 *     A per-plan pricing block also used to render in this area (retired,
 *     `plan` kept alive per note 4):
 *       {plan && (
 *         <div className="bg-white/11 sm:self-end p-2 rounded flex flex-col mt-2 md:mt-0">
 *           <span className="text-gray-4">{plan.Name} Report From</span>
 *           <div className="text-lg flex gap-3">
 *             {!!Number(plan.StrikePrice) && (
 *               <span className="line-through text-purple-lg mr-1 mob-sm:block">
 *                 ${plan.StrikePrice}
 *               </span>
 *             )}
 *             {!!Number(plan.ClusterPrice) && (
 *               <span className="mob-sm:block">${plan.ClusterPrice}</span>
 *             )}
 *           </div>
 *         </div>
 *       )}
 *
 *     2026-09-09 (user spec): spacing tightened — outer content column
 *     `space-y-4` -> `space-y-2`, purple details row dropped its `mb-2`,
 *     description dropped `lg:mb-5` in favour of `max-lg:mb-4`.
 *
 *     2026-09-09 (later same day, bug fix): that `max-lg:mb-4` was landing
 *     between the description text and the new "See more" button (both
 *     inside <ExpandableDescription>'s own wrapper) instead of before the
 *     CTA row below, producing a much bigger gap than intended above the
 *     button. Moved to `max-lg:mt-4` on the CTA row's div (line 80) instead
 *     — same visual gap, correct side of the boundary. The button itself
 *     (ExpandableDescription.tsx) also dropped its own `mt-1` so it sits
 *     tight against the clamped text.
 *
 * [8] <BannerSampleTrigger> (line 82) — CTA styling/behaviour history. The
 *     PDF icon on the button's left side (2026-09-09, user spec) went
 *     through two versions same day: first a generic lucide-react
 *     `FileText` glyph, then swapped for `<PdfDownloadIcon>`
 *     (./PdfDownloadIcon.tsx) — the actual document+download-badge SVG used
 *     on EMR's (expertmarketresearch.com) report banner "Download Free
 *     Sample" CTA, ported path-for-path via chrome-devtools inspection of
 *     that live page and recolored from EMR's `#DC1200` to this button's own
 *     `#ff0000` red so it matches the border/text color exactly. Earlier
 *     history:
 *       2026-08-25: replaced a plain <Link> so the banner pill OPENS THE
 *         REQUEST-SAMPLE POPUP instead of navigating — banner CTAs only;
 *         navTabsList[1] and the PCR card lists still navigate. It keeps the
 *         same `<a href>` so ctrl/cmd-click and crawlers still see a real
 *         link; only a plain left click is intercepted, and it falls back to
 *         plain navigation if no BannerSamplePopupProvider is mounted above
 *         it. Old JSX:
 *           <Link href={...} className="...same classes...">
 *             {requestSampleText}
 *           </Link>
 *       2026-09-03: tightened colour to `#ffbc00` (className
 *         `bg-[#FFB83C] hover:bg-[#FFC72C] text-[#06243A] ... btn-highlighted`)
 *         so this pill, BannerCta.tsx and the MCR/PCR nav-tab Request Sample
 *         buttons all matched.
 *       2026-09-03 (round 2): instant `hover:bg-[#FFCA33]` swapped for
 *         `.btn-fill-hover` (style.css) — same target colour, sweeps in
 *         left-to-right.
 *       2026-09-03 (round 3): dropped the pulsing amber glow
 *         (`btn-highlighted`), matching the MCR and PCR-product banners.
 *       2026-09-08: recoloured to white bg / red text / red border, matching
 *         the price-trend RD page's CTA (PriceCarousel.tsx
 *         `enquireCtaStyle`, `#ff0000` border, no hover-fill sweep) — same
 *         treatment applied to BannerCta.tsx (MCR + PCR-product banners) the
 *         same day.
 *       2026-09-09: padding tightened `py-3` -> `py-1.5` -> `py-1`, then
 *       reverted back to `py-3` the same day (user spec), the current value.
 *
 * [9] <WrittenBySection> (line 96) — Author Module byline pill (2026-04-27)
 *     sits at the bottom of the banner, inside the section's own
 *     `py-[25px]` padding, per spec "very bottom of content but above the
 *     padding given to the entire section". Renders nothing when `authors`
 *     is null/empty (see note 2). `lastUpdated` (2026-05-18, PCR pass) is
 *     the API's `ModifiedDate`; blank/missing drops the line.
 *     `showLastUpdated={false}` here (2026-05-19, client request)
 *     suppresses a duplicate of the same date now shown in the purple
 *     details row above (see note 7) — every other WrittenBySection caller
 *     (MCR, resource-center, PCR product banners) omits the prop and keeps
 *     the default `true`.
 *
 * Early scaffolding placeholders, preserved rather than deleted (harmless,
 * no rollback value expected but kept per repo rule):
 *   {/* <h1 className="stn-h1">Ammonia Production from Heavy Oils</h1> *\/}
 *   // href={"/products/industrial-products-covered"}  (alt breadcrumb href,
 *     above the live "/cost-analysis" one)
 *   {/* {report.title} *\/} / {/* Isopropyl Alchohol Production from Acetone *\/}
 *   {/* {report.description} *\/} / a sample "Colloidal Silica..." lorem block
 *   {/* <p className="text-purple-2 mt-1">{report.details}</p> *\/}
 * ==========================================================================
 */
