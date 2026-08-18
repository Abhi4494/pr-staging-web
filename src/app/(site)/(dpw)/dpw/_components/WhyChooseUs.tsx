/**
 * WhyChooseUs — light section (#F6F4F1): purple eyebrow, big H2
 * "Three layers, one recommendation.", intro copy, 3 white cards
 * (DATA / AI / HI chips), "↓ The Result ↓" divider and 3 purple pills.
 *
 * Server component — fully static.
 */
import { WHY_CHOOSE } from "./content";
import { ArrowDownIcon, ArrowRightIcon } from "./DpwIcons";

export default function WhyChooseUs() {
  return (
    <section className="bg-[#F6F4F1]">
      <div className="mx-auto max-w-[1280px] px-8 py-20 tab-sm:px-5 tab-sm:py-12">
        <p className="font-poppins text-xl font-semibold text-[#7951BD] tab-sm:text-lg">
          {WHY_CHOOSE.eyebrow}
        </p>
        <h2 className="mt-2 font-poppins text-5xl font-bold text-[#1B1338] desk-md:text-4xl tab-sm:text-3xl">
          {WHY_CHOOSE.title}
        </h2>
        <p className="mt-5 max-w-[640px] text-lg leading-relaxed text-[#4A4458] tab-sm:text-base">
          {WHY_CHOOSE.description}
        </p>

        {/* 3 white cards — chip + title + copy. */}
        <div className="mt-12 grid grid-cols-3 gap-7 tab-md:grid-cols-1">
          {WHY_CHOOSE.cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-[#E8E5E0] bg-white p-7 shadow-[0_1px_3px_rgba(27,19,56,0.06)]"
            >
              <span
                className={`inline-block rounded px-2.5 py-1 text-xs font-bold tracking-widest ${card.chipClass}`}
              >
                {card.chip}
              </span>
              <h3 className="mt-4 font-poppins text-2xl font-bold text-[#1B1338]">
                {card.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[#6E687C]">{card.description}</p>
            </div>
          ))}
        </div>

        {/* "↓ The Result ↓" — muted lavender divider text. */}
        <p className="mt-12 flex items-center justify-center gap-2 text-2xl font-medium text-[#B7ADCB] tab-sm:text-xl">
          <ArrowDownIcon className="h-5 w-5" />
          {WHY_CHOOSE.resultLabel}
          <ArrowDownIcon className="h-5 w-5" />
        </p>

        {/* 3 purple result pills with leading arrows. */}
        <div className="mt-8 grid grid-cols-3 gap-7 tab-md:grid-cols-1">
          {WHY_CHOOSE.resultPills.map((pill) => (
            <div
              key={pill}
              className="flex items-center justify-center gap-2.5 rounded-full bg-[#7951BD] py-4 font-poppins text-lg font-semibold text-white"
            >
              <ArrowRightIcon className="h-5 w-5" />
              {pill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
