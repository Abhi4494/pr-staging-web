"use client";
import Icon from "@/components/svgs";
import { ButtonItem, Buttons } from "../../common/ButtonsGroup";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { ReportDetails } from "./MCRReportsContainerPage";
import React from "react";
import { usePathname } from "next/navigation";
// Request-Sample move (2026-05-12): the Request Sample CTA was promoted from
// the second nav strip (<NavLinks/>) into this top external-links strip to
// match the PCR product detail page UI (see preseability-report/ExtLinks.tsx).
// `EnhancedTextLink` is the same component PCR uses for that slot — keeps the
// typing/flash animation + back-to-product-details swap consistent across the
// two report types. URL is unchanged: /reports/{slug}/request-sample.
import EnhancedTextLink from "../../common/EnhancedTextLink";

const links = [
  {
    idx: 1,
    // Request-Sample move (2026-05-12): renamed "Report Sample" → "Request Sample"
    // to match the user-facing label that previously lived in <NavLinks/>. Type
    // flipped from "button" → "link" because we now route via <EnhancedTextLink/>
    // instead of opening a popup. Old values preserved below per memory rule
    // "never delete old code".
    // OLD: label: "Report Sample", type: "button", popUpName: ""
    label: "Request Sample",
    popUpName: "",
    // href: "/",
    type: "link",
    // icon: <SquareMenu size={16} />,
    icon: <Icon name="sample" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 2,
    label: "Methodology",
    popUpName: "",
    href: "/methodology/manufacturing-plant-project-report",
    type: "link",
    icon: <Icon name="document" className="w-5 h-5" />,
    // icon: <Icon name="analytics" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 3,
    label: "Request Customization", // was: "Request Customisation"
    popUpName: "request-customisation",
    // href: "/",
    type: "button",
    icon: <Icon name="customize" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 4,
    label: "Ask an Analyst",
    popUpName: "ask-an-analyst",
    // href: "/",
    type: "button",
    icon: <Icon name="analytics" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 5,
    label: "How to Order Report",
    popUpName: "",
    // href: "/",
    type: "button",
    icon: <ArrowUpRight size={22} />,
    onclick: function (func?: () => void) {
      if (func) func();
    },
  },
];

function AdditionalLinks() {
  const context = React.useContext(ReportDetails);
  // Static-words wiring (2026-05-26): the module-scope `links` array above
  // carries hardcoded English labels for back-compat with the EN tree
  // (/reports/[slug]) where context.staticWords is undefined — those literals
  // render verbatim and nothing changes. On the localized tree
  // (/reports/{lang}/[slug]), the layout threads the API's `static_words`
  // object through ReportDetails context and we resolve each label here at
  // render. `resolveLabel` falls back to the hardcoded English string when
  // the key isn't shipped yet — today only `request_sample` (idx 1) and
  // `methodology` (idx 2) are in the API payload. The three remaining
  // labels (Request Customisation, Ask an Analyst, How to Order Report)
  // need backend additions to `static_words` before they can translate;
  // adding the keys requires NO frontend change here, this switch already
  // handles them via the typed MCRStaticKey union (see static-translations.ts).
  const staticWords = context?.staticWords;
  // `||` (not `??`) so that null, undefined, AND empty-string API values
  // all fall through to `link.label` — an empty translation = missing
  // translation, not "render blank."
  // OLD (preserved per memory rule "never delete old code"):
  //   case 1: return staticWords?.request_sample ?? link.label;
  //   case 2: return staticWords?.methodology ?? link.label;
  //   case 3: return staticWords?.request_customisation ?? link.label;
  //   case 4: return staticWords?.ask_an_analyst ?? link.label;
  //   case 5: return staticWords?.how_to_order_report ?? link.label;
  const resolveLabel = (link: { idx: number; label: string }): string => {
    switch (link.idx) {
      case 1:
        return staticWords?.request_sample || link.label;
      case 2:
        return staticWords?.methodology || link.label;
      // Wired 2026-05-26 — backend started shipping the remaining three
      // button-label keys in this batch. EN tree continues to fall back to
      // the hardcoded link.label via `||` (context.staticWords is undefined
      // there), so the existing /reports/[slug] visuals are untouched.
      case 3:
        return staticWords?.request_customisation || link.label;
      case 4:
        return staticWords?.ask_an_analyst || link.label;
      case 5:
        return staticWords?.how_to_order_report || link.label;
      default:
        return link.label;
    }
  };
  // Request-Sample move (2026-05-12): pathname is read so the Request Sample
  // slot can swap to a "Back to Product Details" affordance when the user is
  // currently on the /request-sample subroute — same behavior PCR's ExtLinks
  // implements for its Request Sample slot. Without this, clicking the active
  // tab would loop the user back to the same page.
  const pathname = usePathname();
  const isOnRequestSample = pathname.endsWith("/request-sample");
  // Destination for the forward navigation (not on /request-sample yet).
  // OLD (preserved per memory rule "never delete old code") — hardcoded the
  // `/reports/` base, so on the localized tree (/{lang}/reports/{slug}) the
  // Request Sample button bounced the user back to the EN page (same bug class
  // as the NavLinks tab links, found 2026-06-02):
  //   const requestSampleHref = `/reports/${context?.slug ?? ""}/request-sample`;
  // NEW: prefer the lang-aware href the localized layout threads through the
  // ReportDetails context; fall back to the un-prefixed path on the EN tree
  // (context value undefined there → EN behavior unchanged).
  const requestSampleHref =
    context?.requestSampleHref ??
    `/reports/${context?.slug ?? ""}/request-sample`;
  // Strip the /request-sample segment off the current path to compute the
  // back link (i.e. the report summary / detail root). Mirrors PCR's
  // ExtLinks back-link logic verbatim.
  const backToProductLink = pathname.replace("/request-sample", "");

  const linkRefs = React.useRef(
    links.map(() => React.createRef<HTMLDivElement>())
  );

  function handleScrollIntoView(idx: number) {
    linkRefs.current[idx].current?.scrollIntoView({
      behavior: "smooth", // Smooth scrolling
      block: "center", // Center the tab vertically within the container
      inline: "center", // Center the tab horizontally
    });
  }
  return (
    <>
      <section className="external-links-section bg-gray-1 border-b border-gray-1 sticky top-0 z-50  mb-0">
        <div className="extlinks-container px-[36px] tab-sm:px-4">
          <Buttons
            className={
              "py-4 overflow-x-auto flex-nowrap! scrollbar-hide truncate"
            } //tab-sm:flex-col
          >
            {links.map((link, idx) => {
              // Request-Sample move (2026-05-12): idx === 0 is the Request Sample
              // slot. Previously hidden via `${idx === 0 ? "hidden" : ""}`. Now
              // rendered using <EnhancedTextLink/> — the exact same component
              // and styling PCR uses for this slot in ExtLinks.tsx, so the
              // visual treatment (animated-gradient pill, hover, typing flash,
              // back-arrow swap) matches across both report types.
              if (idx === 0) {
                const linkHref = isOnRequestSample
                  ? backToProductLink
                  : requestSampleHref;
                // Forward-state label runs through resolveLabel() so the
                // Spanish/etc. tree gets the API's `request_sample` value.
                // "Back to Product Details" stays hardcoded — no
                // back_to_product_details key exists in MCRStaticKey yet
                // (needs both static-translations.ts type union update AND
                // backend static_words shipping). Flag this as another
                // backend ticket alongside the three idx 3/4/5 labels.
                const linkLabel = isOnRequestSample
                  ? "Back to Product Details"
                  : resolveLabel(link);
                const linkIcon = isOnRequestSample ? (
                  <ArrowLeft size={20} />
                ) : (
                  link.icon
                );

                return (
                  <div key={idx} ref={linkRefs.current[idx]} className="flex-[1_1_max-content]">
                    {/* 2026-09-03 — swapped the animated blue/orange
                        gradient for a solid colour (team request: match
                        the "Explore Plant Setup Costs" banner CTA style).
                        Colour tightened to `#ffbc00` (round 2, team
                        request) so this button, BannerCta.tsx and the
                        cost-analysis Request-Sample pill (report-sample/
                        banner.tsx) all share one exact token. "Back to
                        Product Details" (isOnRequestSample) keeps the
                        plain blue solid it always had.
                        OLD ROUND 1 (preserved per repo rule "never delete
                        old code"):
                          className={`${
                            !isOnRequestSample
                              ? "bg-[#FFB83C] hover:bg-[#FFC72C] text-[#06243A]"
                              : "bg-blue-5 text-white hover:opacity-90"
                          } rounded-sm px-4 py-2 w-full h-full lg:flex-1 justify-center whitespace-nowrap transition-colors`}
                        OLD ROUND 0 (preserved per repo rule "never delete
                        old code"):
                          className={`${
                            !isOnRequestSample && "animated-gradient"
                          } bg-blue-5 text-white rounded-sm px-4 py-2 w-full h-full lg:flex-1 justify-center whitespace-nowrap hover:opacity-90 transition-opacity`} */}
                    {/* 2026-09-03 — `btn-highlighted` (style.css) added
                        to the actual "Request Sample" state only; the
                        "Back to Product Details" swap keeps its plain
                        blue look. */}
                    {/* 2026-09-03 (round 2) — instant `hover:bg-[#FFCA33]`
                        swapped for `.btn-fill-hover` (style.css): same
                        target colour, now sweeps in left-to-right. */}
                    {/* 2026-09-08 — team request: swap the amber pill for a
                        WHITE bg / RED text treatment, matching the same
                        change on PCR product (preseability-report/ExtLinks.tsx)
                        and PCR report (report-sample/ReportOverview.tsx) so
                        the three "Request Sample" pills read as one family.
                        Same red as the other two (#B91C1C); `border` gives it
                        definition against this strip's `bg-gray-1`; hover
                        uses `.btn-fill-hover-invert` so the sweep fills solid
                        red and the text flips white. Glow retint uses the
                        `.btn-glow-red` class (style.css), NOT a
                        `[--btn-glow-color:...]` Tailwind arbitrary utility —
                        that utility silently lost to the default amber
                        `.btn-highlighted-contained` sets on this same element
                        (unlayered CSS always beats a Tailwind `@layer
                        utilities` rule for the same custom property,
                        regardless of source order), which is why this pill's
                        pulse still read as yellow after the first pass — see
                        the comment on `.btn-glow-red` in style.css. Bold
                        bumped from `font-semibold` to `font-bold` (2026-09-08
                        follow-up, same request).
                        2026-09-08 (round 3) — user feedback: the inset
                        box-shadow pulse "is not looking good" on this white
                        pill. Two dead-end attempts (kept in style.css's
                        `.btn-border-loader` comment, not repeated here): a
                        `mask-composite` ring (rendered as a raw diagonal
                        wedge — the mask silently failed to apply) and a
                        wrapper `<span>` "double box" (worked, but needed its
                        own separate radius decision the user didn't want).
                        ROUND 4 (current) — applied directly to THIS element,
                        no wrapper, no mask, and using ONLY solid colours
                        (user request: no gradient blending):
                        `.btn-border-loader` (style.css) is a transparent
                        border + two flat `background-clip` layers (a white
                        padding-box fill, a hard-stop two-colour border-box
                        ring), the ring's rotation driven by an animated
                        `@property` angle. Respects whatever radius this
                        element already has (`rounded-sm` below) — no new
                        radius introduced.
                        OLD (preserved per repo rule "never delete old code"):
                          "font-semibold bg-[#ffbc00] text-[#06243A] btn-highlighted-contained btn-fill-hover [--btn-fill-color:#FFCA33]"
                        OLD ROUND 2 (box-shadow pulse, preserved):
                          "font-bold bg-white text-[#B91C1C] border border-[#B91C1C] btn-highlighted-contained btn-glow-red btn-fill-hover btn-fill-hover-invert [--btn-fill-color:#B91C1C] [--btn-fill-text:#ffffff]"
                        OLD ROUND 4 (red border-loader + text pulse,
                        preserved per repo rule "never delete old code" —
                        REVERTED 2026-09-08 per user request, back to the
                        original yellow/blink/hover below):
                          className: "font-bold text-[#B91C1C] btn-border-loader btn-fill-hover btn-fill-hover-invert [--btn-fill-color:#B91C1C] [--btn-fill-text:#ffffff]"
                          children: {!isOnRequestSample ? (<span className="btn-text-pulse-red">{linkLabel}</span>) : (linkLabel)} */}
                    <EnhancedTextLink
                      href={linkHref}
                      icon={linkIcon}
                      iconPosition="left"
                      className={`${
                        !isOnRequestSample
                          ? "font-semibold bg-[#ffbc00] text-[#06243A] btn-highlighted-contained btn-fill-hover [--btn-fill-color:#FFCA33]"
                          : "bg-blue-5 text-white hover:opacity-90"
                      } rounded-sm px-4 py-2 w-full h-full lg:flex-1 justify-center whitespace-nowrap transition-colors`}
                    >
                      {linkLabel}
                    </EnhancedTextLink>
                  </div>
                );
              }

              // OLD render path (preserved per memory rule "never delete old
              // code") — this was the only branch before 2026-05-12 and applied
              // `hidden` to idx === 0 to suppress the Request Sample slot.
              // Restoring the legacy MCR layout is a one-block revert: drop the
              // EnhancedTextLink branch above and re-add `${idx === 0 ? "hidden" : ""}`
              // to the wrapper className below.
              return (
                <div
                  key={idx}
                  ref={linkRefs.current[idx]}
                  className="flex-[1_1_max-content]"
                >
                  <ButtonItem
                    key={idx}
                    type={link.type}
                    // OLD (preserved per memory rule "never delete old code"):
                    //   label={link.label}
                    // Now resolved through staticWords for the localized tree;
                    // EN tree falls through to link.label via the `||` in
                    // resolveLabel — visually identical for /reports/[slug].
                    label={resolveLabel(link)}
                    href={link.href}
                    icon={link.icon}
                    className={`w-full h-full bg-blue-5 text-white rounded-sm items-center lg:flex-1 justify-center`}
                    onClick={() => {
                      if (link.type === "button") {
                        handleScrollIntoView(idx);
                      }
                      if (typeof link.onclick === "function") {
                        link.onclick(context?.handleHowToOrderReport);
                      } else {
                        context?.handlePopUp(link.popUpName);
                      }
                    }}
                  />
                </div>
              );
            })}
          </Buttons>
        </div>
      </section>
    </>
  );
}

export default AdditionalLinks;
