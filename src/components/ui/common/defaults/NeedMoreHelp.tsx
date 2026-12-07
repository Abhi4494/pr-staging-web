import Icon from "@/components/svgs";
import { Phone } from "lucide-react";
import Image from "next/image";

type Props = {
  displayImage?: boolean;
  imageUrl?: string;
  footer1?: boolean;
  footer2?: boolean;
  // Static-words label overrides (2026-05-26): NeedMoreHelpSection is a
  // shared component (used by MCR, press-release, etc.). Only the MCR
  // localized tree currently passes translated labels; everywhere else
  // these stay undefined and the existing English literals render via
  // the `||` fallbacks below. `||` (not `??`) so that null, undefined,
  // AND empty-string API values all fall through to the EN literal —
  // an empty translation = missing translation, not "render blank."
  // This keeps non-MCR consumers byte-for-byte identical and avoids
  // coupling the shared component to MCRStaticKey.
  needMoreHelpLabel?: string;
  stillNeedHelpLabel?: string;
  // Bullet-point label overrides (2026-06-02): the five list items in the help
  // card. Same shared-component contract as the two labels above — only the MCR
  // localized tree passes translated strings (from the API `static_words` map);
  // every other consumer omits them and the English literals below render via
  // the `||` fallback. `||` (not `??`) so null / undefined / "" all fall through
  // to English (empty translation = missing translation, not "render blank").
  // Order matches the rendered list:
  //   1 plantLevelEconomicsLabel        → "Get plant-level economics …"
  //   2 excelCostModelsLabel            → "We offer interactive Excel cost models …"
  //   3 expertAnalystsLabel             → "Work directly with expert … analysts …"
  //   4 strengthenPositionLabel         → "Strengthen your competitive position …"
  //   5 furtherAssistanceLabel          → "For further assistance, share your …"
  plantLevelEconomicsLabel?: string;
  excelCostModelsLabel?: string;
  expertAnalystsLabel?: string;
  strengthenPositionLabel?: string;
  furtherAssistanceLabel?: string;
  // Footer-2 layout override (2026-06-02): when true, the footer-2 contact
  // banner keeps its heading STACKED ABOVE the three contact columns at all
  // widths, instead of switching to heading-beside-columns at ≥1281px. Set by
  // the MCR LOCALIZED tree only — translated headings (e.g. Spanish "¿Todavía
  // necesita ayuda?") are wider than the English "Still Need Help ?" and, in
  // the side-by-side layout, starve the columns so the APAC column clips off
  // the card's right edge. Stacking gives the columns the full card width so
  // they never overflow, regardless of language. EN omits it → undefined →
  // false → side-by-side layout byte-identical to before.
  stackFooter2Heading?: boolean;
};

function NeedMoreHelpSection({
  displayImage = true,
  imageUrl,
  footer1 = true,
  footer2 = false,
  needMoreHelpLabel,
  stillNeedHelpLabel,
  stackFooter2Heading = false,
  plantLevelEconomicsLabel,
  excelCostModelsLabel,
  expertAnalystsLabel,
  strengthenPositionLabel,
  furtherAssistanceLabel,
}: Props) {
  // Resolve once, reuse at the three call-sites (heading + both footer
  // variants). EN: undefined override → hardcoded fallback. Localized:
  // override threaded in from the parent. `||` catches "" too (see prop
  // doc above).
  // OLD (preserved per memory rule "never delete old code"):
  //   const resolvedNeedMoreHelp = needMoreHelpLabel ?? "Need more help?";
  //   const resolvedStillNeedHelp = stillNeedHelpLabel ?? "Still Need Help ?";
  const resolvedNeedMoreHelp = needMoreHelpLabel || "Need more help?";
  const resolvedStillNeedHelp = stillNeedHelpLabel || "Still Need Help?";
  // Bullet resolutions (2026-06-02): same `||`-fallback chain as the headings.
  // Localized tree threads in `static_words` values; everyone else → undefined
  // → the original English sentence renders. The English literals are kept
  // verbatim here as the fallback so they stay visible to code reviewers at the
  // call site (no centralized EN table — matches the existing label pattern).
  const resolvedPlantLevelEconomics =
    plantLevelEconomicsLabel ||
    "Get plant-level economics customised to your capacity, technology route, location shortlist, financing assumptions, and expansion plans.";
  const resolvedExcelCostModels =
    excelCostModelsLabel ||
    "We offer interactive Excel cost models and dashboards so you can test scenarios on feedstock, utilities, prices, and margins in seconds.";
  const resolvedExpertAnalysts =
    expertAnalystsLabel ||
    "Work directly with expert Procurement Resource analysts for insights on recent market trends, technology shifts, best practices, key risks, pricing, margins, ROI, and relevant standards and regulations.";
  const resolvedStrengthenPosition =
    strengthenPositionLabel ||
    // was: "Strengthen your competitive position by using these insights to optimise operations, sharpen sourcing strategies, and maximise profitability."
    "Strengthen your competitive position by using these insights to optimize operations, refine sourcing strategies, and maximize profitability.";
  const resolvedFurtherAssistance =
    furtherAssistanceLabel ||
    "For further assistance, share your requirements with our analysts using the options below, and we will quickly come back with tailored solutions and recommended next steps.";
  const innerDivStyle = {
    borderRadius: "16px",
    border: "1px solid var(--gray-2, #EBEBEB)",
    background: "linear-gradient(180deg, #EAEEFE 0%, #FFF0FF 100%)",
    boxShadow: "1px 2px 4px 0 #EBEFFF",
  };

  return (
    <>
      <div className="bg-gray-1 stn-pad-x py-6">
        <div className="p-2 md:p-6 bg-gray-2" style={innerDivStyle}>
          {/* OLD (preserved per memory rule "never delete old code"):
                <h3 className="stn-h3 text-purple-1">Need more help?</h3>
              Heading demoted from <h3> to <p.font-heading> on 2026-05-27
              as part of the cross-page non-H1 retune. Text now driven by
              the resolved label so the MCR localized tree can swap in
              the API translation; everyone else gets "Need more help?"
              via the `||` fallback in the variable definition above. */}
          <p className="stn-h3 text-purple-1 font-heading">{resolvedNeedMoreHelp}</p>
          <div className="flex flex-col lg:flex-row gap-4">
            <div
              className={`${
                displayImage
                  ? "left-area lg:w-1/2 w-full order-2 lg:order-1"
                  : "w-full"
              }`}
            >
              {/* OLD (preserved per memory rule "never delete old code"): the
                  five bullets were hardcoded English. Now each renders its
                  resolved label so the MCR localized tree can swap in the API
                  `static_words` translation (plant_level_economics,
                  excel_cost_models, expert_procurement_resource_analysts,
                  strengthen_competitive_position, further_assistance_requirements);
                  every other consumer passes nothing → the English literal
                  renders via the `||` fallback in each resolved* variable above.
                    <li>Get plant-level economics customised to your capacity, technology route, location shortlist, financing assumptions, and expansion plans.</li>
                    <li>We offer interactive Excel cost models and dashboards so you can test scenarios on feedstock, utilities, prices, and margins in seconds.</li>
                    <li>Work directly with expert Procurement Resource analysts for insights on recent market trends, technology shifts, best practices, key risks, pricing, margins, ROI, and relevant standards and regulations.</li>
                    <li>Strengthen your competitive position by using these insights to optimise operations, sharpen sourcing strategies, and maximise profitability.</li>
                    <li>For further assistance, share your requirements with our analysts using the options below, and we will quickly come back with tailored solutions and recommended next steps.</li>
              */}
              <ul className="list-disc pl-6 py-4 text-black-1 flex flex-col justify-between gap-4 h-full">
                <li>{resolvedPlantLevelEconomics}</li>
                <li>{resolvedExcelCostModels}</li>
                <li>{resolvedExpertAnalysts}</li>
                <li>{resolvedStrengthenPosition}</li>
                <li>{resolvedFurtherAssistance}</li>
              </ul>
            </div>
            {displayImage && (
              <div className="right-area lg:w-1/2 w-full lg:max-h-[450px] order-1 lg:order-2">
                <Image
                  src={imageUrl ?? "/report-help-img.webp"}
                  width={600} // Replace with your actual path
                  height={600} // Replace with your actual path
                  alt="call center"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
          {/* footer design 1 */}
          {footer1 && (
            <div className="flex flex-col lg:flex-row justify-between lg:items-center rounded-lg bg-blue-4 text-white">
              <div className="var-fsize flex items-center tab-lg:h-20 tab-lg:mb-2">
                {/* semi-circle */}
                <div className="mr-2 tab-lg:overflow-hidden tab-lg:rotate-45">
                  <Icon name="disc" className="" />
                  {/* <span className="h-15 w-15 rounded-full bg-blue-4"></span> */}
                </div>
                {/* OLD (preserved per memory rule "never delete old code"):
                      <p>Still Need Help?</p>
                    Driven by the resolved label — same `||` fallback chain
                    as the heading above. */}
                <p>{resolvedStillNeedHelp}</p>
              </div>
              <div className="flex flex-col md:flex-row gap-3 md:gap-6 md:items-center self-center tab-lg:pb-5 md:mr-8 mob-sm:text-sm">
                <span className="flex gap-2 bg-indigo-9 p-3 rounded-lg items-center">
                  <Phone size={18} />
                  +1 254 254 1750
                </span>
                <span className="text-center md:text-left">Or</span>
                <span className="flex gap-2 bg-indigo-9 p-3 rounded-lg">
                  <Icon name="mail" />
                  sales@procurementresource.com
                </span>
              </div>
            </div>
          )}
          {/* footer design 2 */}
          {footer2 && (
            // OLD (preserved per memory rule): the side-by-side switch was
            // unconditional — `min-[1281px]:flex-row min-[1281px]:items-center`
            // always applied:
            //   className="flex flex-col gap-2 min-[1281px]:flex-row justify-between min-[1281px]:items-center rounded-lg bg-blue-4 text-white py-4"
            // Then gated: when `stackFooter2Heading` is set (localized tree) we
            // DROP those two classes so the heading stays stacked above the
            // full-width columns — the wider translated heading can't starve
            // them (no APAC clip).
            //
            // BREAKPOINT RAISED 1281px → 1427px (2026-06-02): the contact-email
            // typo fix lengthened "Sales@prourementresource.com" →
            // "Sales@procurementresource.com" (+1 char ×3 columns), which pushed
            // the three regional columns past the card's right edge in the
            // side-by-side layout on the EN tree (the APAC column clipped off
            // the rounded right edge).
            // MEASURED clip point (Playwright, this report page): heading +
            // columns need 1289px of card width; page chrome (stn-pad-x +
            // scrollbar) is a constant 137px → the columns fit cleanly only at
            // viewport ≥ 1427px (1289 + 137 = 1426). At 1366px the columns
            // overflow the card by ~16px (clip); at 1427px they sit 45px inside
            // (clean). So the side-by-side switch now waits until 1427px; below
            // that, EN stacks the heading above the columns (the posture the
            // localized tree always uses), giving them the full card width.
            // ≥1427px is the unchanged side-by-side design. (Note: browser zoom
            // shifts the EFFECTIVE css width — 90% zoom on a 1366px screen ≈
            // 1518 css px, which is why it looked fine zoomed out.)
            // Localized (stackFooter2Heading=true) stays always-stacked — its
            // translated heading is wider still, so it never goes side-by-side.
            // OLD: min-[1281px]:flex-row min-[1281px]:items-center
            // OLD (intermediate guess): min-[1566px]:...
            <div
              className={`flex flex-col gap-2 justify-between rounded-lg bg-blue-4 text-white py-4 ${
                stackFooter2Heading
                  ? ""
                  : "min-[1427px]:flex-row min-[1427px]:items-center"
              }`}
            >
              <div className="var-fsize flex items-center desk-sm:h-20 desk-sm:mb-2">
                {/* semi-circle */}
                <div className="mr-2 desk-sm:overflow-hidden desk-sm:rotate-45 rotate-7">
                  <Icon name="disc" className="" />
                  {/* <span className="h-15 w-15 rounded-full bg-blue-4"></span> */}
                </div>
                <p className="-translate-x-10 bg-blue-4 py-1/2 truncate">
                  {/* OLD (preserved per memory rule "never delete old code"):
                        Still Need Help?
                      footer2 variant — same resolved label as footer1 above. */}
                  {resolvedStillNeedHelp}
                </p>
              </div>
              <div className="flex flex-col xl:flex-row gap-4 xl:-translate-x-5 xl:items-center xl:self-center desk-sm:px-4 tab-lg:pb-5 xl:mr-8 mob-sm:text-sm mob-sm:p-2">
                <div className="flex flex-col xl:flex-col md:flex-row md:justify-between gap-2 bg-indigo-9 p-3 rounded-lg">
                  <span className="flex gap-2">Europe & Africa</span>
                  <span className="flex gap-2">
                    <Phone size={18} />
                    +1 254 254 1750
                  </span>
                  <span className="flex gap-2 truncate">
                    <Icon name="mail" />
                    Sales@procurementresource.com
                  </span>
                </div>
                <div className="flex flex-col xl:flex-col md:flex-row md:justify-between gap-2 bg-indigo-9 p-3 rounded-lg">
                  <span className="flex gap-2">USA & Canada</span>
                  <span className="flex gap-2">
                    <Phone size={18} />
                    +1 254 254 1750
                  </span>
                  <span className="flex gap-2 truncate">
                    <Icon name="mail" />
                    Sales@procurementresource.com
                  </span>
                </div>
                <div className="flex flex-col xl:flex-col md:flex-row md:justify-between gap-2 bg-indigo-9 p-3 rounded-lg">
                  <span className="flex gap-2 xl:w-auto lg:w-[13%] md:w-[20%]">
                    APAC
                  </span>
                  <span className="flex gap-2">
                    <Phone size={18} />
                    +91 8850629517
                  </span>
                  <span className="flex gap-2 truncate">
                    <Icon name="mail" />
                    Sales@procurementresource.com
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default NeedMoreHelpSection;
