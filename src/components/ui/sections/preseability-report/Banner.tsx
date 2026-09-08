import Image from "next/image";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import Btn from "../../common/Btn";
// Author Module (2026-06-04 — PCR product authors API wired). Renders the
// dark "Written By <Name>" byline pill stacked under the "Last Updated <date>"
// line. When `authors` is null/empty WrittenBySection renders ONLY the date
// line (no pill), and self-hides entirely if the date is also blank.
import WrittenBySection from "../../common/WrittenBySection";
import type { Author } from "@/lib/author/api";
// Rich CTA slotted under the banner image in the right column
// (2026-05-27 — user request to add an in-banner CTA on the MCR +
// PCR-product RD pages). Same component reused on the MCR banner via
// `reports/[slug]/layout.tsx`. Visible on desktop only (mirrors the
// image's `hidden lg:flex`), so mobile banner height is unchanged.
// BarChart3 icon picked because PCR-product detail = production-cost
// report ("Get Production Cost Insights" reads as analytical/data
// guidance — chart icon is the canonical visual for that).
import BannerCta from "../../common/BannerCta";
import { BarChart3 } from "lucide-react";
// Localized PCR-product chrome (2026-06-10). API `static_words` map, threaded
// from PCRPageContainer ONLY on the localized tree. EN callers pass nothing →
// the WrittenBySection labels below fall back to their English literals so the
// EN banner is byte-identical.
import type { PCRStaticWords } from "@/lib/pcr/lang";

type props = {
  productName: string;
  h1Text?: string;
  // API `ModifiedDate` (pre-formatted human string, e.g. "August, 2024"),
  // threaded from PCRPageContainer → productDetails. Optional/nullable so
  // failure paths compile and the line just self-hides.
  lastUpdated?: string | null;
  // 2026-05-27 — route slug threaded from PCRPageContainer so the new
  // in-banner BannerCta can deep-link to the page's request-sample
  // child route (`/production-cost-report-store/${slug}/request-sample`).
  // Optional + defaulted so callers without it still compile; the
  // BannerCta falls back to `#` in that case.
  slug?: string;
  // Editorial breadcrumb label sourced from `seoData.BreadCrumb` in
  // production-cost-report-store/[slug]/layout.tsx and threaded via
  // PCRPageContainer. Used as the visible label of the last <BreadCrumb>
  // below so it agrees with the BreadcrumbList JSON-LD already emitted
  // by the layout (`seoData?.BreadCrumb || productName`). Optional so
  // callers that don't pass it fall back to `productName` — same string
  // the visible crumb used before this prop existed (zero-change for
  // older callers).
  breadcrumb?: string;
  // Author Module (2026-06-04). Filtered authors (post-`hasPublicProfile`)
  // threaded from PCRPageContainer → WrittenBySection so the byline pill
  // renders beside the "Last Updated" line. Optional/nullable so failure
  // paths compile and the pill just self-hides (date line still shows).
  authors?: Author[] | null;
  // Localized chrome (2026-06-10). API `static_words` map — only the
  // WrittenBySection labels ("Last Updated" / "Written By") have matching keys
  // on this banner; everything else (CTA label, "View All Reports", crumbs)
  // has no translation key so stays English. undefined → English (EN unchanged).
  staticWords?: PCRStaticWords;
  // Absolute lang-prefixed request-sample href for the in-banner CTA (e.g.
  // /es/production-cost-report-store/ammonia/request-sample). Optional — when
  // omitted the CTA falls back to the EN `/production-cost-report-store/${slug}
  // /request-sample` pattern below (EN callers byte-identical).
  requestSampleHref?: string;
};

function PreseabilityReportBanner({ productName, h1Text="", lastUpdated = null, slug = "", breadcrumb = "", authors = null, staticWords, requestSampleHref }: props) {
  // Resolve the request-sample deep-link once: localized absolute href wins,
  // else the original EN pattern, else "#" when there's no slug.
  const ctaHref = requestSampleHref
    ? requestSampleHref
    : slug
      ? `/production-cost-report-store/${slug}/request-sample`
      : "#";
  return (
    <>
      <section className="preseability-report-banner-section mb-0 relative overflow-hidden">
        <div className="banner-container pcr-banner-gradient py-[50px] px-[36px] tab-sm:p-4">
          <div className="flex flex-col-reverse md:flex-row xl:gap-28 gap-2">
            {/* Left Content */}
            <div className="flex flex-col text-left text-white lg:w-11/12">
              <h1 className="stn-h1 font-medium mb-4 capitalize">
                {h1Text || `${productName} Production Cost Reports`} 
              </h1>
              {/* <p className="text-md text-gray-5 mb-4 lg:pr-28 leading-8">
                The report provides a detailed analysis essential for
                establishing a 1,1-Difluoroethane manufacturing plant. It
                encompasses all critical aspects necessary for
                1,1-Difluoroethane production, including the cost of
                1,1-Difluoroethane production, 1,1-Difl...
              </p> */}
              <Btn
                href="/cost-analysis"
                pressScale={0.97}
                className="py-3 px-5 w-fit relative z-50 font-light text-white inline-block mb-6 bg-white/16 hover:bg-white hover:text-black border border-white rounded-xl"
                >
                View All Reports
              </Btn>

              <BreadCrumbs>
                <BreadCrumb name="Home" href="/" />
                <BreadCrumb
                  name="All Products"
                  href="/industrial-products-list"
                  separator={<span className={`mx-1 text-gray-2`}>/</span>}
                  />
                {/* Visible last crumb. Previously hard-coded to `productName`,
                    which diverged from the BreadcrumbList JSON-LD emitted in
                    layout.tsx (`seoData?.BreadCrumb || productName`). Now the
                    editorial `seoData.BreadCrumb` (threaded as `breadcrumb`
                    from PCRPageContainer) wins, with `productName` as the
                    safety net — so visible + structured-data labels agree.
                    OLD (preserved per repo rule "never delete old code"):
                    <BreadCrumb
                      name={productName}
                      isCurrent={true}
                      classes="capitalize"
                    /> */}
                <BreadCrumb
                  name={breadcrumb || productName}
                  isCurrent={true}
                  classes="capitalize"
                />
              </BreadCrumbs>

              {/* "Last Updated <date>" line (2026-05-18) + author byline pill
                  (2026-06-04, PCR product authors API wired). WrittenBySection
                  stacks the date line above the dark "Written By <Name>" pill;
                  with `authors` null/empty it renders just the date line (or
                  nothing if the date is blank too). Sits at the bottom of the
                  left banner content, mirroring the MCR / cost-analysis banner
                  placement. `pt-4` gives it rhythm below the breadcrumbs. */}
              <WrittenBySection
                authors={authors}
                lastUpdated={lastUpdated}
                className="pt-4 mt-auto"
                // Localized labels (2026-06-10). Falsy → "Last Updated" /
                // "Written By" English literals (EN banner byte-identical).
                lastUpdatedLabel={staticWords?.last_updated}
                writtenByLabel={staticWords?.written_by}
              />

              {/* Mobile-only CTA twin (2026-05-27). The desktop CTA
                  lives in the right column with the image, which is
                  `hidden lg:flex`. Below 1024px that whole column
                  disappears, so this `lg:hidden` instance keeps the
                  CTA visible inside the banner on mobile/tablet.
                  Same href, label, and BarChart3 icon as the desktop
                  twin. `max-w-sm` prevents the pill from spanning the
                  full banner width on wider tablet viewports. */}
              <BannerCta
                className="lg:hidden w-full max-w-sm mt-4 overflow-hidden"
                // Localized-aware (2026-06-10): lang-prefixed href on the
                // localized tree, EN pattern otherwise. See `ctaHref` above.
                href={ctaHref}
                // Localized CTA label (2026-06-11); undefined on EN → English.
                label={
                  staticWords?.get_production_cost_insights ||
                  "Get a Free Production Cost Sample"
                }
                caption={staticWords?.trusted_by_clients || "Trusted by 200+ Clients"}
                icon={<BarChart3 size={16} strokeWidth={2.25} />}
                // 2026-09-03 — PCR-product team request: drop the pulsing
                // amber glow on this CTA (BannerCta defaults `pulse` to
                // true for every other caller, e.g. the MCR banner).
                pulse={false}
                // 2026-09-03 — PCR-product team request: keep the label on
                // one line without growing the pill past the image column's
                // width (BannerCta's `dense` tightens padding/icon/text
                // instead of wrapping).
                dense
                // 2026-09-08 — PCR-product team request: the longer "Get a
                // Free Production Cost Sample" copy was crowding/overlapping
                // the trailing arrow inside this dense, nowrap pill — drop
                // the arrow rather than let the label wrap or widen the
                // column (see BannerCta.tsx `showArrow`).
                showArrow={false}
              />
            </div>

            {/* Right Image */}
            {/* 2026-05-27 — wrapper switched from plain flex to
                `flex-col gap-3` so the BannerCta yellow pill stacks
                directly beneath the image. Image dimensions LEFT
                UNTOUCHED (user feedback: image size shouldn't change);
                the pill uses `w-full` so its width matches the column
                (and therefore the image edges) — aligns left/right
                edge-to-edge with the image above.
                OLD (preserved per repo rule "never delete old code"):
                <div className="min-w-[250px] hidden lg:flex lg:w-1/12">
                  <Image
                    src={"/banner-right-img.webp"}
                    alt="Production Cost Report"
                    width={500}
                    height={500}
                    priority
                    />
                </div> */}
            <div className="min-w-[250px] hidden lg:flex lg:w-1/12 flex-col gap-3">
              <Image
                src={"/banner-right-img-v2.webp"} // Replace with your actual path
                alt="Production Cost Report"
                width={500}
                height={500}
                // `w-full h-auto` so the image honors the wrapper's
                // width (`min-w-[250px]`) instead of its intrinsic
                // 500×500 — keeps its edges flush with the BannerCta
                // pill below (also `w-full` of the same wrapper).
                // Matches the MCR banner image treatment so the two
                // banners read consistently.
                // OLD className (preserved per repo rule):
                // className="w-full xl:w-[85%] h-auto shadow-lg rounded-md"
                className="w-full h-auto"
                priority
                />
              {/* Request Sample CTA — deep-links to the existing
                  `/production-cost-report-store/[slug]/request-sample`
                  child route. `slug` threaded from PCRPageContainer;
                  falls back to "#" defensively when missing.
                  Label/icon picked for PCR (production-cost analysis). */}
              <BannerCta
                // Localized-aware (2026-06-10): see `ctaHref` above.
                href={ctaHref}
                // Localized CTA label (2026-06-11); undefined on EN → English.
                label={
                  staticWords?.get_production_cost_insights ||
                  "Get a Free Production Cost Sample"
                }
                caption={staticWords?.trusted_by_clients || "Trusted by 200+ Clients"}
                icon={<BarChart3 size={16} strokeWidth={2.25} />}
                // 2026-09-03 — PCR-product team request: drop the pulsing
                // amber glow on this CTA (BannerCta defaults `pulse` to
                // true for every other caller, e.g. the MCR banner).
                pulse={false}
                // 2026-09-03 — PCR-product team request: keep the label on
                // one line without growing the pill past the image column's
                // width (BannerCta's `dense` tightens padding/icon/text
                // instead of wrapping).
                dense
                // 2026-09-08 — PCR-product team request: the longer "Get a
                // Free Production Cost Sample" copy was crowding/overlapping
                // the trailing arrow inside this dense, nowrap pill — drop
                // the arrow rather than let the label wrap or widen the
                // column (see BannerCta.tsx `showArrow`).
                showArrow={false}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PreseabilityReportBanner;

{/* <div className="absolute w-[60%] desk-xl:bottom-[-350px] bottom-[-300px] xl:left-[-50px] hidden xl:hidden">
  <Image
    src={"/banner-left-img.png"}
    width={500}
    height={500}
    alt={"white waves"}
    className="w-full h-full object-contain"
  />
</div> */}