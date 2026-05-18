import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import Image from "next/image";
// Author Module (2026-04-27 — PCR pass): byline pill that mirrors the
// MCR banner's `<WrittenBySection>` placement. Wrapper handles all four
// shapes — null/empty (renders nothing), 1 author (avatar + name pill),
// 2+ authors (no avatar, names joined "A, B and C"). The filter has
// already been applied upstream in the layout, so this component just
// consumes the curated array.
import WrittenBySection from "../../common/WrittenBySection";
import type { Author } from "@/lib/author/api";
import Link from "next/link";

type Props = {
  reportDetail: Record<string, unknown>;
  pricingDetails?: Record<string, string | number>[];
  // Author Module (2026-04-27): real authors from `fetchPCReportAuthors`,
  // pre-filtered through `hasPublicProfile`. Optional + nullable so the
  // legacy callers (none currently, but defensive) don't break.
  authors?: Author[] | null;
  // 2026-05-11: slug threaded through from `cost-analysis/[slug]/layout.tsx`
  // so the new "Request Sample" CTA can link to the `[tab]` child route.
  // The matching href pattern is the same one the second tab in
  // `navTabsList` uses (href: "requestsample") and what PCR card lists
  // build (PCRReportListItem / PCRCardsList → `/cost-analysis/<slug>/requestsample`).
  slug?: string;
};

function Banner({ reportDetail, pricingDetails, authors, slug }: Props) {
  const plan = pricingDetails?.[0];
  if (false) console.log(plan);

  if (!reportDetail) return null;

  return (
    <>
      <section>
        <div className="stn-pad-x py-[25px] space-y pr-gradient-1 text-white">
          <div>
            {/* <h1 className="stn-h1">Ammonia Production from Heavy Oils</h1> */}
            <h1 className="stn-h1">{reportDetail.shortName as string}</h1>
          </div>
          <div>
            <BreadCrumbs className="py-2">
              <BreadCrumb href={"/"} name="Home" />
              <BreadCrumb
                // href={"/products/industrial-products-covered"}
                href={"/cost-analysis"}
                name="All Product"
              />
              <BreadCrumb
                name={reportDetail.breadcrumb as string}
                isCurrent={true}
              />
            </BreadCrumbs>
          </div>
          <div className="bg-black/16 min-h-10">
            <div className="flex gap-2 py-2 pt-5 lg:pt-8 xl:pb-0 xl:min-h-[236px]">
              <div className="h-full md:min-w-[150px] mob-md:max-w-[90px]">
                {true && (
                  <Image
                    src={"/report-detail-img-without-shadow.webp"}
                    width={500}
                    height={500}
                    alt="Report Cover"
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
              <div className="flex-1 flex flex-col space-y-4">
                <p className="text-lg lg:text-xl">
                  {/* {report.title} */}
                  {/* Isopropyl Alchohol Production from Acetone */}
                  {reportDetail.name as string}
                </p>
                <p className="font-normal mt-1 line-clamp-3 xl:pr-4 lg:mb-5 leading-7">
                  {/* {report.description} */}
                  {/* Colloidal Silica Manufacturing Plant Project Report 2025:
                  Market by Region, Market by Application, Key Players,
                  Pre-feasibility, Capital Investment Costs, Production Cost
                  Analysis, Expenditure Projections, Return on Investment (ROI),
                  Economic Feasibility, CAPEX, OPEX, Plant Machinery Cost */}
                  {reportDetail.shortDescription as string}
                </p>
                <div className="flex flex-col  lg:flex-row justify-between gap-4 lg:mt-2 pb-2 pr-2">
                  {/* <p className="text-purple-2 mt-1">{report.details}</p> */}
                  <div className="flex text-purple-lg lg:p-2 pl-0">
                    {/* <p>Details : Germany - based plant Q1 2025</p> */}
                    <p>
                      Details :{" "}
                      {
                        (reportDetail.country as Record<string, string>)
                          .CountryName
                      }{" "}
                      - based plant {reportDetail.quarter as string}
                    </p>
                  </div>
                  {/* {plan && (
                    <div className="bg-white/11 sm:self-end p-2 rounded flex flex-col mt-2 md:mt-0">
                      <span className="text-gray-4">
                        {plan.Name} Report From
                      </span>
                      <div className="text-lg  flex gap-3">
                        {!!Number(plan.StrikePrice) && (
                          <span className="line-through text-purple-lg mr-1 mob-sm:block">
                            ${plan.StrikePrice}
                          </span>
                        )}
                        {!!Number(plan.ClusterPrice) && (
                          <span className="mob-sm:block">
                            ${plan.ClusterPrice}
                          </span>
                        )}
                      </div>
                    </div>
                  )} */}
                  {/* 2026-05-11: link target mirrors the second tab in
                      `cost-analysis/[slug]/layout.tsx` navTabsList
                      (href: "requestsample") and the existing PCR card
                      lists (PCRReportListItem / PCRCardsList). Falls back
                      to "#" only if `slug` somehow isn't threaded — the
                      layout always passes it, so the fallback is purely
                      defensive against future callers. */}
                  <Link
                    href={slug ? `/cost-analysis/${slug}/requestsample` : "#"}
                    className="inline-flex items-center justify-center gap-2 bg-[#FFB83C] hover:bg-[#FFC72C] text-[#06243A] font-bold text-sm leading-normal text-center px-5 py-3 rounded-full whitespace-nowrap transition-colors btn-highlighted"
                  >
                    Request Sample
                  </Link>
                </div>
              </div>
            </div>
          </div>
          {/* Author Module byline pill — sits at the BOTTOM of the banner
              content, inside the section's outer `py-[25px]` padding so it
              doesn't extend the banner height past the gradient. User
              spec 2026-04-27: "very bottom of content but above the
              padding given to the entire section". Renders nothing when
              `authors` is null/empty so the banner collapses cleanly for
              reports with no qualifying authors.

              `lastUpdated` (2026-05-18, PCR pass): API `ModifiedDate`,
              carried inside the reportDetail bag (see pcr/api.ts) and
              forwarded as the "Last Updated <date>" line stacked above
              the byline. Blank/missing → WrittenBySection drops the line
              (and the whole component still self-hides when authors are
              also empty). */}
          <WrittenBySection
            authors={authors}
            lastUpdated={reportDetail.lastUpdated as string | null | undefined}
          />
        </div>
      </section>
    </>
  );
}

export default Banner;
