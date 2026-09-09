"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { ReactNode } from "react";
import PCRPricingCard from "../preseability-report/PCRPricingCard";
import Btn from "../../common/Btn";
import { PCRPricingPlan } from "@/interfaces";
import LatestDevelopmentsRD from "../../common/LatestDevelopmentsRD"; // see note 1
import type { LatestDevelopmentItem } from "../../common/LatestDevelopmentsView";
import { PCRStaticKey } from "@/lib/pcr/static-translations";
// import AuthorsSection from "../../common/AuthorsSection"; // see note 2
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
  // handleTabClick?: (buttonText: string) => void; // see note 3
  report?: Record<string, unknown>;
  slug?: string;
  pricingDetails?: PCRPricingPlan[];
  latestNews?: LatestDevelopmentItem[]; // see note 1
  // authors?: Author[] | null; // see note 2
  staticWords?: Readonly<Partial<Record<PCRStaticKey, string>>>;
};

export const ActiveTabContext = React.createContext<{
  // activeTab: number; // see note 3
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
  const router = useRouter();

  const handleTabClick = (buttonText: string) => {
    // see note 5
    const newPath = `${buttonText}`;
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
            <nav className="text-white flex rounded-t-xl overflow-hidden sticky top-0 z-20">
              {/* see note 4 */}
              {tabs.map(({ id, label, classNames }) => {
                return (
                  <Btn
                    key={label}
                    onClick={() => handleClick(id)}
                    pressScale={0.98}
                    className={`capitalize px-4 py-3 grow-1 xl:w-[35%] xl:grow-0  ${classNames} ${id === 2 ? "font-semibold bg-[#ffbc00] text-[#06243A] rounded-tr-xl btn-highlighted-contained btn-fill-hover [--btn-fill-color:#FFCA33]" : ""}`}
                    style={id === 1 ? navGradient : {}}
                  >
                    {label}
                  </Btn>
                );
              })}
            </nav>
            {children}
            {/* see note 2 */}
          </div>
          <div className="col-span-12 lg:col-span-4 xl:col-span-3 tab-lg:px-[36px] tab-sm:px-4 mt-0">
            {/* see note 1 */}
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

/* ============================================================================
 * NOTES (repo comment convention — see report-sample/banner.tsx for the
 * original adoption, 2026-09-09): no inline multi-line comments —
 * explanations live here, one-line "see note N" pointers mark the spot
 * above. Old/removed JSX or code is preserved below rather than deleted,
 * per repo rule.
 * ==========================================================================
 *
 * [1] `LatestDevelopmentsRD` import (line 8) + `latestNews` prop (line 27) +
 *     the render site in the right column above `<PCRPricingCard>` —
 *     "Latest Developments" card (2026-06-01), ported from
 *     /resource-center/[slug] per user ask. Now LIVE — the layout
 *     SSR-fetches the first page (owner_type="pcr-report", limit 4) and
 *     threads it in as `latestNews`, so the card renders its rows at first
 *     paint (no fetch-on-mount -> no CLS), directly ABOVE the pricing card.
 *     The wrapper `<div className="mb-6">` is gated on `latestNews.length >
 *     0` so the empty state contributes no shell / no orphan margin above
 *     the pricing card when there's no news.
 *
 * [2] Author Module (2026-04-27, PCR pass) — `AuthorsSection` used to live
 *     inside this component, in the left column below `{children}`, gated
 *     on the summary-tab pathname:
 *       {isSummaryTab && authors && authors.length > 0 && (
 *         <div className="xl:py-[25px]">
 *           <AuthorsSection authors={authors} />
 *         </div>
 *       )}
 *     Moved out 2026-04-27 per user spec — now rendered at the LAYOUT level
 *     between ReportFAQ and PricingDetails
 *     (`src/app/cost-analysis/[slug]/layout.tsx`), closer to MCR's vertical
 *     position and out of the grid's column constraints. This component no
 *     longer needs the `authors` prop or the `isSummaryTab` gate; the
 *     `AuthorsSection`/`Author` imports (top of file) and the old `authors`
 *     prop (Props type) are kept commented rather than deleted, so
 *     reverting to the in-grid layout is a one-line uncomment.
 *
 * [3] `handleTabClick` prop (Props type), `activeTab` field on
 *     `ActiveTabContext`'s value type and its default (`activeTab: 0`) —
 *     dead since the tab-active styling was reworked to static per-tab
 *     colours instead of pathname-driven highlighting (see note 4). Kept
 *     commented rather than deleted per repo rule.
 *
 * [4] Nav / tab `<Btn>` styling history (the `tabs.map` block):
 *     - Original active-tab highlighting compared `pathName === href` and
 *       added `bg-purple-1 font-medium` (that `activeTab` boolean is what's
 *       preserved in note 3) — dropped in favour of the static per-tab
 *       colours below.
 *     - 2026-09-03: "Request sample" (id 2) dropped its orange/purple
 *       gradient for the solid `#ffbc00`/navy-text token used everywhere
 *       else (BannerCta.tsx, ExtLinks.tsx, AdditionalLinks.tsx,
 *       report-sample/banner.tsx). "Report summary" (id 1) keeps its purple
 *       `navGradient`. Old className:
 *         `capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "bg-gradient-to-r to-[#4908D9] from-[#FF6A2E] rounded-tr-xl" : ""} ${activeTab ? "bg-purple-1 font-medium" : ""}`
 *     - 2026-09-03: pulsing highlight on the "Request sample" tab went
 *       through several rounds, all preserved for rollback:
 *       ROUND 1 — `btn-highlighted-contained` (style.css) instead of the
 *         plain `btn-highlighted` outer glow, because the parent `<nav>`'s
 *         `overflow-hidden` (keeps this tab's top-right corner flush
 *         against "Report summary") would clip an outer box-shadow glow
 *         entirely; the contained variant pulses an INSET ring +
 *         brightness instead, surviving the clip. This is also the CURRENT
 *         className (round 4 below reverted back to it):
 *           `capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "font-semibold bg-[#ffbc00] text-[#06243A] rounded-tr-xl btn-highlighted-contained btn-fill-hover [--btn-fill-color:#FFCA33]" : ""}`
 *       ROUND 2 — red border/box-shadow pulse variant:
 *           `capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "font-bold bg-white text-[#B91C1C] border border-[#B91C1C] rounded-tr-xl btn-highlighted-contained btn-glow-red btn-fill-hover btn-fill-hover-invert [--btn-fill-color:#B91C1C] [--btn-fill-text:#ffffff]" : ""}`
 *       ROUND 3 (2026-09-08) — user feedback: the inset box-shadow pulse
 *         "is not looking good" on this white tab. Two dead ends (kept in
 *         style.css's `.btn-border-loader` comment, not repeated here): a
 *         `mask-composite` ring (rendered as a raw diagonal wedge — the
 *         mask silently failed to apply) and a wrapper `<span>` "double
 *         box" (worked, but needed its own separate radius decision the
 *         user didn't want).
 *       ROUND 4 — applied directly to this `<Btn>`, no wrapper, no mask,
 *         solid colours only (user request: no gradient blending):
 *         `.btn-border-loader` (style.css) is a transparent border + two
 *         flat `background-clip` layers (white padding-box fill, hard-stop
 *         two-colour border-box ring), ring rotation driven by an animated
 *         `@property` angle. REVERTED 2026-09-08 the same day, back to
 *         round 1, per user request:
 *           `capitalize px-4 py-3 grow-1 sm:grow-0  ${classNames} ${id === 2 ? "font-bold text-[#B91C1C] rounded-tr-xl btn-border-loader btn-fill-hover btn-fill-hover-invert [--btn-fill-color:#B91C1C] [--btn-fill-text:#ffffff]" : ""}`
 *           children: `{id === 2 ? <span className="btn-text-pulse-red">{label}</span> : label}`
 *     - Sticky nav (2026-09-09, user spec): "Report summary"/"Request
 *       sample" now stay pinned to the viewport once scrolled past —
 *       `sticky top-0 z-20` on the `<nav>`, same `top-0` the
 *       `<PCRPricingCard>` sidebar already sticks at (`className="top-0!"`
 *       below). No conflict: each is sticky within its own grid column
 *       (this column is `col-span-12 lg:col-span-8 xl:col-span-9`, the
 *       sidebar is `lg:col-span-4 xl:col-span-3`), so their sticky
 *       containing blocks are independent — matching top offsets just
 *       makes them visually align, not interact. Originally shipped
 *       `lg:`-only (to match `PCRPricingCard`'s own `lg:sticky`, avoiding a
 *       sticky nav competing with a sticky sidebar on a stacked mobile
 *       layout) — widened same day to unconditional `sticky` (user spec:
 *       sticky on small screens too). Safe on mobile/tablet because
 *       `PCRPricingCard` only sticks from `lg:` up (`lg:sticky` in
 *       PCRPricingCard.tsx) — below `lg` the grid stacks the two columns
 *       into separate rows (both are `col-span-12`), so the nav's sticky
 *       containing block is just this column, and it naturally stops
 *       sticking once that column's content ends, well before the
 *       non-sticky pricing card row begins beneath it.
 *     - First pass of the sticky change had the `<nav>` itself take
 *       `style={navGradient}` as a background, to cover the transparent
 *       gap left of any tab that doesn't stretch to fill the nav's width
 *       (`sm:grow-0`) — needed once content scrolls underneath a sticky
 *       bar. User reverted that (dropped the `style` prop entirely) and
 *       added `min-w-[300px]` to each tab instead (2026-09-09) so the tabs
 *       fill the nav width on their own, with no separate background
 *       needed. SUPERSEDED same day, twice: first to `max-lg:w-[35%]
 *       lg:grow-1` (fixed 35% below `lg`, `grow-1` fill at `lg`+), then
 *       (user spec) to the CURRENT `grow-1 xl:w-[35%] xl:grow-0` — `grow-1`
 *       fills the nav completely on every screen up to and including `lg`,
 *       and only at `xl`+ (1280px, matching the description's own
 *       `xl`-gated clamp in banner.tsx) does each tab lock to a fixed 35%.
 *
 * [5] `handleTabClick` (function body) — originally built the target path
 *     from the current pathname/slug before settling on using `buttonText`
 *     (each tab's `href`) directly as the new path:
 *       // const currentPath = pathName.split("/").slice(0,3).join("/"); // E.g., "/abc"
 *       // const currentSlugPathName = `/cost-analysis/${slug}`;
 * ==========================================================================
 */
