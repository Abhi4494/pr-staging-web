/**
 * DigitalSolutions — light section (#F6F4F1), center-aligned header,
 * 5 equal cards in a row (wrap on smaller screens). The middle card
 * ("Sourcing Compass") is the filled-purple variant (#543585) with
 * white text and a yellow icon; the rest are white with purple line
 * icons.
 *
 * Server component — fully static.
 */
import { DIGITAL } from "./content";
import { CompassIcon, CrosshairIcon, DropIcon, TrendIcon, WaveIcon } from "./DpwIcons";

// Icon lookup keyed by the string stored in content.ts.
const ICONS = {
  crosshair: CrosshairIcon,
  trend: TrendIcon,
  compass: CompassIcon,
  drop: DropIcon,
  wave: WaveIcon,
} as const;

export default function DigitalSolutions() {
  return (
    <section id="digital-tools" className="scroll-mt-20 bg-[#F6F4F1]">
      <div className="mx-auto max-w-[1280px] px-8 py-20 text-center tab-sm:px-5 tab-sm:py-12">
        <p className="font-poppins text-xl font-semibold text-[#7951BD] tab-sm:text-lg">
          {DIGITAL.eyebrow}
        </p>
        <h2 className="mx-auto mt-2 max-w-[820px] whitespace-pre-line font-poppins text-5xl font-bold leading-[1.15] text-[#1B1338] desk-md:text-4xl tab-sm:whitespace-normal tab-sm:text-3xl">
          {DIGITAL.title}
        </h2>
        <p className="mt-4 text-lg text-[#4A4458] tab-sm:text-base">{DIGITAL.description}</p>

        {/* 5-up card row — grid-cols-5 desktop, 2/1 as space shrinks. */}
        <div className="mt-12 grid grid-cols-5 gap-6 desk-md:grid-cols-3 tab-md:grid-cols-2 mob-lg:grid-cols-1">
          {DIGITAL.cards.map((card) => {
            const Icon = ICONS[card.icon];
            return (
              <div
                key={card.title}
                className={
                  card.highlighted
                    ? // Filled purple variant (center card in the design).
                      "rounded-xl bg-[#543585] p-6 text-white shadow-[0_10px_24px_rgba(84,53,133,0.35)]"
                    : "rounded-xl border border-[#E8E5E0] bg-white p-6 shadow-[0_1px_3px_rgba(27,19,56,0.06)]"
                }
              >
                <Icon
                  className={`mx-auto h-8 w-8 ${card.highlighted ? "text-[#FFE31F]" : "text-[#543585]"}`}
                />
                <h3
                  className={`mt-4 font-poppins text-lg font-bold ${
                    card.highlighted ? "text-white" : "text-[#1B1338]"
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    card.highlighted ? "text-[#E4DCF3]" : "text-[#6E687C]"
                  }`}
                >
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
