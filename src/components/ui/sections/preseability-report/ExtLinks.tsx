"use client";

import Icon from "@/components/svgs";
import { ButtonItem, Buttons } from "../../common/ButtonsGroup";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import React from "react";
import { usePathname } from "next/navigation";
import EnhancedTextLink from "../../common/EnhancedTextLink";
// Localized PCR-product chrome (2026-06-10; second static-words batch
// 2026-06-11). Every button on this nav strip now has a matching `static_words`
// key — Request Sample, Methodology, Inquiry Before Buying, Request
// Customization, How to Order Report — carried as `swKey` on each entry and
// resolved in the render below. Threaded from PCRPageContainer ONLY on the
// localized tree — EN callers pass nothing → English literal (byte-identical).
import type { PCRStaticWords } from "@/lib/pcr/lang";

type Props = {
  handleHowToOrderReport?: () => void;
  handlePopUpOpen?: (popUpName: string) => void;
  requestSampleLink?: string;
  staticWords?: PCRStaticWords;
};

const links = [
  // {
  //   idx: 1,
  //   label: "Download Free Sample",
  //   popUpName: "",
  //   // href: "/",
  //   type: "button",
  //   // icon: <SquareMenu size={16} />,
  //   icon: <Icon name="sample" className="w-5 h-5" />,
  //   onclick: {},
  // },
  {
    idx: 1,
    label: "Request Sample",
    // `static_words` key for the localized label (2026-06-11). idx 0 is
    // special-cased in the render (uses staticWords?.request_sample directly),
    // so this field is carried for parity but read only by the other buttons.
    swKey: "request_sample",
    popUpName: "",
    href: "/",
    type: "link",
    // icon: <SquareMenu size={16} />,
    icon: <Icon name="sample" className="w-5 h-5" />,
    onclick: {},
  },
  // {
  //   idx: 2,
  //   label: "Ask an Analyst",
  //   popUpName: "ask-an-analyst",
  //   // href: "/",
  //   type: "button",
  //   icon: <Icon name="analytics" className="w-5 h-5" />,
  //   onclick: {},
  // },
  {
    idx: 2,
    label: "Methodology",
    swKey: "methodology",
    popUpName: "",
    href: "/methodology/production-cost-report",
    // SEO team request (2026-06-02): the Methodology button had its link
    // removed and rendered as a dead <button> (it only scrolled to itself).
    // Switching `type` from "button" → "link" makes the render below pass its
    // href through to <ButtonItem>, which then renders a real <Link> to the
    // methodology page. OLD (preserved per "never delete old code"):
    //   type: "button",
    type: "link",
    icon: <Icon name="document" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 3,
    label: "Inquiry Before Buying",
    swKey: "inquiry_before_buying",
    popUpName: "inquiry-before-buying",
    // href: "/",
    type: "button",
    icon: <Icon name="inquiry" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 4,
    label: "Request Customization",
    swKey: "request_customization",
    popUpName: "request-customisation",
    // href: "/",
    type: "button",
    icon: <Icon name="customize" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 5,
    label: "How to Order Report",
    swKey: "how_to_order_report",
    popUpName: "",
    // href: "/",
    type: "button",
    icon: <ArrowUpRight size={22} />,
    onclick: function (func?: () => void) {
      if (func) func();
    },
  },
];

function ExtLinks({
  handleHowToOrderReport,
  handlePopUpOpen,
  requestSampleLink = "#",
  staticWords,
}: Props) {
  const pathname = usePathname();
  const isOnRequestSample = pathname.endsWith("/request-sample");

  const linkRefs = React.useRef(
    links.map(() => React.createRef<HTMLDivElement>()),
  );

  // Compute the back link (remove /request-sample from path)
  const backToProductLink = pathname.replace("/request-sample", "");

  function handleScrollIntoView(idx: number) {
    linkRefs.current[idx].current?.scrollIntoView({
      behavior: "smooth", // Smooth scrolling
      block: "center", // Center the tab vertically within the container
      inline: "center", // Center the tab horizontally
    });
  }

  return (
    <>
      <section
        className={`${isOnRequestSample ? "internal-nav-links" : ""} external-links-section bg-gray-1 border-b border-gray-1 sticky top-0 z-50  mb-0`}
      >
        <div className="extlinks-container px-[36px] tab-sm:px-4">
          <Buttons
            className={
              "py-4 overflow-x-auto flex-nowrap! scrollbar-hide truncate" //tab-sm:flex-col
            }
          >
            {links.map((link, idx) => {
              // Use EnhancedTextLink for Request Sample / Back to Product Details (idx === 0)
              if (idx === 0) {
                const linkHref = isOnRequestSample
                  ? backToProductLink
                  : requestSampleLink;
                // "Request Sample" gets the localized label when present;
                // "Back to Product Details" has no static_words key → English.
                const linkLabel = isOnRequestSample
                  ? "Back to Product Details"
                  : staticWords?.request_sample || link.label;
                const linkIcon = isOnRequestSample ? (
                  <ArrowLeft size={20} />
                ) : (
                  link.icon
                );

                return (
                  <div key={idx} ref={linkRefs.current[idx]}  className="flex-[1_1_max-content]">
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
                    {/* 2026-09-08 (round 5, PCR-product-only) — team request:
                        flip round 4's red pill (red bg / white text) to a
                        WHITE bg / RED text treatment, applied identically to
                        the matching pills on MCR (AdditionalLinks.tsx) and
                        PCR report (report-sample/ReportOverview.tsx) so all
                        three "Request Sample" surfaces read as one family
                        again. `border` added because a flat white fill needs
                        definition against this strip's `bg-gray-1` — round 4
                        didn't need one (red already popped). Hover now uses
                        `.btn-fill-hover-invert` (style.css) so the sweep
                        fills solid red AND flips the text white once it
                        lands — the mirror image of round 4's white-on-red.
                        `--btn-glow-color` retuned from red-600 (220,38,38)
                        to red-700 (185,28,28) to match the new text/border/
                        fill red exactly (#B91C1C) instead of the brighter
                        shade that used to sit on the bg — via the new
                        `.btn-glow-red` class (style.css), NOT a
                        `[--btn-glow-color:...]` Tailwind arbitrary utility:
                        that utility silently lost to the default amber
                        `.btn-highlighted-contained` sets on this same
                        element (unlayered CSS always beats a Tailwind
                        `@layer utilities` rule for the same custom property,
                        regardless of source order) — see the comment on
                        `.btn-glow-red` in style.css for the full mechanism.
                        Bold bumped from `font-semibold` to `font-bold`
                        (2026-09-08 follow-up, same request).
                        2026-09-08 (round 6) — user feedback: the inset
                        box-shadow pulse "is not looking good" on this white
                        pill. Two dead-end attempts (kept in style.css's
                        `.btn-border-loader` comment, not repeated here):
                        a `mask-composite` ring (rendered as a raw diagonal
                        wedge — the mask silently failed to apply) and a
                        wrapper `<span>` "double box" (worked, but needed its
                        own separate radius decision the user didn't want,
                        and risked rotating the whole box including the
                        label if the rotation were ever applied one level
                        too high). ROUND 4 (current) — applied directly to
                        THIS element, no wrapper, no mask, and using ONLY
                        solid colours (user request: no gradient blending):
                        `.btn-border-loader` (style.css) is a transparent
                        border + two flat `background-clip` layers (a white
                        padding-box fill, a hard-stop two-colour border-box
                        ring), the ring's rotation driven by an animated
                        `@property` angle. Respects whatever radius this
                        element already has (`rounded-sm` below) — no new
                        radius introduced.
                        OLD ROUND 4 (preserved per repo rule "never delete
                        old code"):
                          "font-semibold bg-[#B91C1C] text-white btn-highlighted-contained btn-fill-hover [--btn-fill-color:#991B1B] [--btn-glow-color:220,38,38]"
                        OLD ROUND 3 (emerald, retired same day, preserved):
                          "font-semibold bg-[#10B981] text-white btn-highlighted-contained btn-fill-hover [--btn-fill-color:#059669] [--btn-glow-color:16,185,129]"
                        OLD ROUND 0 (amber, preserved):
                          "font-semibold bg-[#ffbc00] text-[#06243A] btn-highlighted-contained btn-fill-hover [--btn-fill-color:#FFCA33]"
                        OLD ROUND 5 (box-shadow pulse, preserved):
                          "font-bold bg-white text-[#B91C1C] border border-[#B91C1C] btn-highlighted-contained btn-glow-red btn-fill-hover btn-fill-hover-invert [--btn-fill-color:#B91C1C] [--btn-fill-text:#ffffff]"
                        OLD ROUND 6 (red border-loader + text pulse,
                        preserved per repo rule "never delete old code" —
                        REVERTED 2026-09-08 per user request, back to
                        ROUND 0's yellow/blink/hover below):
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

              // Other buttons use ButtonItem
              return (
                <div key={idx} ref={linkRefs.current[idx]}  className="flex-[1_1_max-content]">
                  <ButtonItem
                    type={link.type}
                    // Localized label (2026-06-11): swap to the API
                    // `static_words` value for this button's key when present
                    // (Methodology / Inquiry Before Buying / Request
                    // Customization / How to Order Report). undefined on EN →
                    // English literal (byte-identical).
                    label={
                      staticWords?.[link.swKey as keyof PCRStaticWords] ||
                      link.label
                    }
                    // SEO team request (2026-06-02): pass the declared href
                    // through for link-type items (e.g. Methodology) so
                    // <ButtonItem> renders a real <Link>; popup/scroll buttons
                    // stay hrefless. OLD: href={undefined}
                    href={link.type === "link" ? link.href : undefined}
                    icon={link.icon}
                    className="w-full h-full bg-blue-5 text-white rounded-sm items-center lg:flex-1 justify-center whitespace-nowrap"
                    onClick={() => {
                      if (link.type === "button") {
                        handleScrollIntoView(idx);
                      }
                      if (typeof link.onclick === "function") {
                        link.onclick(handleHowToOrderReport);
                      } else {
                        handlePopUpOpen?.(link.popUpName);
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

export default ExtLinks;
