"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { ReactNode } from "react";
import PCRPricingCard from "../preseability-report/PCRPricingCard";
import Btn from "../../common/Btn";
import { PCRPricingPlan } from "@/interfaces";
// "Latest Developments" card (2026-06-01): ported from /resource-center/[slug]
// per user ask. Now LIVE — the layout SSR-fetches the first page
// (owner_type="pcr-report", limit 4) and threads it in as `latestNews`, so the
// card renders its rows at first paint (no fetch-on-mount → no CLS) directly
// ABOVE the pricing card. Empty/error → the card self-hides.
import LatestDevelopmentsRD from "../../common/LatestDevelopmentsRD";
import type { LatestDevelopmentItem } from "../../common/LatestDevelopmentsView";
import { PCRStaticKey } from "@/lib/pcr/static-translations";
// Author Module (2026-04-27 — PCR pass):
//   AuthorsSection USED to live inside this component below the children
//   (gated on the summary-tab pathname). Moved out 2026-04-27 per user
//   spec — now rendered at the LAYOUT level between ReportFAQ and
//   PricingDetails (`src/app/cost-analysis/[slug]/layout.tsx`). Imports
//   for AuthorsSection / Author kept commented (not deleted) per memory
//   rule "never delete old code" so reverting is a one-line uncomment.
// import AuthorsSection from "../../common/AuthorsSection";
// import type { Author } from "@/lib/author/api";

type tab = {
  id: number;
  label: string;
  classNames: string;
  href: string;
};

type Props = {
  tabs: tab[];
  children: ReactNode;
  className?: string;
  onTabChange?: (value: unknown) => void;
  // handleTabClick?: (buttonText: string) => void;
  report?: Record<string, unknown>;
  slug?: string;
  pricingDetails?: PCRPricingPlan[];
  // "Latest Developments" SSR first-page items (owner_type="pcr-report",
  // limit 4), threaded from the layout. Passed straight to the sidebar card;
  // [] / undefined → the card's empty-state gate hides it (no shell, no CLS).
  latestNews?: LatestDevelopmentItem[];
  // OLD (preserved per memory rule "never delete old code"):
  //   `authors` prop fed the in-grid AuthorsSection. The card now lives at
  //   the layout level, so this component no longer needs to know about
  //   authors. Kept commented in case a future spec asks for the in-grid
  //   layout again.
  // authors?: Author[] | null;
  staticWords?: Readonly<Partial<Record<PCRStaticKey, string>>>;
};

export const ActiveTabContext = React.createContext<{
  // activeTab: number;
  report?: Record<string, unknown>;
  slug?: string;
  staticWords?: Readonly<Partial<Record<PCRStaticKey, string>>>;
}>({
  // activeTab: 0,
});

function ReportOverview({
  children,
  tabs,
  onTabChange,
  report,
  slug,
  pricingDetails,
  latestNews,
  staticWords,
}: Props) {

  const navGradient = {
    background: "linear-gradient(90deg, #1E0047 0%, #5837D1 100%)",
  };

  const pathName = usePathname();
  const activeTabPath = pathName.split("/").splice(-1)[0];
  const router = useRouter(); // Get the router object

  const handleTabClick = (buttonText: string) => {
    // Get the current URL path
    // const currentPath = pathName.split("/").slice(0,3).join("/"); // E.g., "/abc"
    // const currentSlugPathName = `/cost-analysis/${slug}`;

    // Construct the new URL by appending the button text
    const newPath = `${buttonText}`;

    // Use router.push or router.replace with shallow routing to update the URL
    router.replace(newPath, undefined);
  };

  function handleClick(id: number) {
    handleTabClick(tabs.find((tab) => tab.id === id)?.href ?? "");
    if (onTabChange) {
      onTabChange(id === 1 ? true : false);
    }
  }

  return (
    <>
      <ActiveTabContext.Provider value={{ report, slug, staticWords }}>
        <div className="grid grid-cols-12 gap-6 lg:px-[36px]">
          <div className="col-span-12 lg:col-span-8 xl:col-span-9 flex flex-col tab-lg:px-[36px] tab-sm:px-4">
            <nav
              className="text-white flex rounded-t-xl overflow-hidden"
              // style={navGradient}
            >
              {tabs.map(({ id, label, classNames }) => {
                // `activeTab` no longer drives the className below (see the
                // commented-out OLD block) — kept as a comment, not deleted,
                // per repo rule "never delete old code".
                //   const activeTab = pathName === href;
                //   // `/cost-analysis/${slug}${href ? `/${href}` : ""}`;
                return (
                  // 2026-09-03 — team request: the "Request sample" tab
                  // (id 2) no longer uses the orange/purple gradient —
                  // swapped for the same solid `#ffbc00`/navy-text token
                  // used everywhere else (BannerCta.tsx, ExtLinks.tsx,
                  // AdditionalLinks.tsx, report-sample/banner.tsx). The
                  // "Report summary" tab (id 1) keeps its purple
                  // navGradient — not part of this request.
                  // OLD (preserved per repo rule "never delete old code"):
                  //   className={`capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "bg-gradient-to-r to-[#4908D9] from-[#FF6A2E] rounded-tr-xl" : ""} ${
                  //     activeTab ? "bg-purple-1 font-medium" : ""
                  //   }`}
                  // 2026-09-03 — `btn-highlighted-contained` (style.css),
                  // NOT the plain `btn-highlighted` outer glow: the parent
                  // <nav> above uses `overflow-hidden` to keep this tab's
                  // top-right corner flush against "Report summary", which
                  // would clip an outer box-shadow glow entirely. The
                  // contained variant pulses an INSET ring + brightness
                  // instead, so it survives the clip.
                  // 2026-09-08 (round 3) — user feedback: the inset
                  // box-shadow pulse "is not looking good" on this white
                  // tab. Two dead-end attempts (kept in style.css's
                  // `.btn-border-loader` comment, not repeated here): a
                  // `mask-composite` ring (rendered as a raw diagonal wedge
                  // — the mask silently failed to apply) and a wrapper
                  // `<span>` "double box" (worked, but needed its own
                  // separate radius decision the user didn't want). ROUND 4
                  // (current) — applied directly to THIS `<Btn>`, no
                  // wrapper, no mask, and using ONLY solid colours (user
                  // request: no gradient blending): `.btn-border-loader`
                  // (style.css) is a transparent border + two flat
                  // `background-clip` layers (a white padding-box fill, a
                  // hard-stop two-colour border-box ring), the ring's
                  // rotation driven by an animated `@property` angle.
                  // Respects whatever radius this element already has
                  // (`rounded-tr-xl` below) — no new radius introduced.
                  // OLD (preserved per repo rule "never delete old code"):
                  //   className={`capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "font-semibold bg-[#ffbc00] text-[#06243A] rounded-tr-xl btn-highlighted-contained btn-fill-hover [--btn-fill-color:#FFCA33]" : ""}`}
                  // OLD ROUND 2 (box-shadow pulse, preserved):
                  //   className={`capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "font-bold bg-white text-[#B91C1C] border border-[#B91C1C] rounded-tr-xl btn-highlighted-contained btn-glow-red btn-fill-hover btn-fill-hover-invert [--btn-fill-color:#B91C1C] [--btn-fill-text:#ffffff]" : ""}`}
                  // OLD ROUND 4 (red border-loader + text pulse, preserved
                  // per repo rule "never delete old code" — REVERTED
                  // 2026-09-08 per user request, back to the original
                  // yellow/blink/hover treatment below):
                  //   className={`capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "font-bold text-[#B91C1C] rounded-tr-xl btn-border-loader btn-fill-hover btn-fill-hover-invert [--btn-fill-color:#B91C1C] [--btn-fill-text:#ffffff]" : ""}`}
                  //   children:
                  //     {id === 2 ? (
                  //       <span className="btn-text-pulse-red">{label}</span>
                  //     ) : (
                  //       label
                  //     )}
                  <Btn
                    key={label}
                    onClick={() => handleClick(id)}
                    pressScale={0.98}
                    className={`capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "font-semibold bg-[#ffbc00] text-[#06243A] rounded-tr-xl btn-highlighted-contained btn-fill-hover [--btn-fill-color:#FFCA33]" : ""}`}
                    style={id === 1 ? navGradient : {}}
                  >
                    {label}
                  </Btn>
                );
              })}
            </nav>
            {children}
            {/* OLD (preserved per memory rule "never delete old code"):
                AuthorsSection used to live HERE — inside the left column,
                gated on the summary-tab pathname. Moved 2026-04-27 to
                the layout level (between ReportFAQ and PricingDetails)
                per user spec — closer to MCR's vertical position and out
                of the grid's column constraints.
            {isSummaryTab && authors && authors.length > 0 && (
              <div className="xl:py-[25px]">
                <AuthorsSection authors={authors} />
              </div>
            )}
            */}
          </div>
          <div className="col-span-12 lg:col-span-4 xl:col-span-3 tab-lg:px-[36px] tab-sm:px-4 mt-0">
            {/* "Latest Developments" card (2026-06-01) — ABOVE the pricing
                card (user spec). SSR first-page items → no CLS on the sticky
                pricing card below. Gate the WHOLE wrapper on data so the
                `mb-6` div + its 24px margin disappear when there's no news —
                otherwise the empty wrapper leaves an orphan-margin gap above
                the pricing card ("no component" must mean "no space"). */}
            {latestNews && latestNews.length > 0 && (
              <div className="mb-6">
                <LatestDevelopmentsRD
                  ownerType="pcr-report"
                  items={latestNews}
                  productId={report?.id as string}
                  productName={(report?.name as string) ?? ""}
                  latestDevelopmentsLabel={staticWords?.latest_developments || "Latest Developments"}
                  readMoreLabel={staticWords?.read_more || "Read more"}
                  newsUpdatesLabel={staticWords?.news_regulation_operational_updates || "News, regulation, operational updates"}
                />
              </div>
            )}
            <PCRPricingCard
              reportId={report?.id as string}
              className="top-0!"
              pricingDetails={pricingDetails}
              displayPayementMethods={activeTabPath === slug}
              staticWords={staticWords}
            />
          </div>
        </div>
      </ActiveTabContext.Provider>
    </>
  );
}

export default ReportOverview;
