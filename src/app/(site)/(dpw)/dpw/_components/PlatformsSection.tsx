/**
 * PlatformsSection — light section (#F6F4F1): left-aligned header, then two
 * large product cards side by side:
 *   - Procure360 (near-black #161320, "ONE TOOL" yellow eyebrow)
 *   - Claight HUB (purple #543585, "ONE PLATFORM" yellow eyebrow)
 * Each card: title, sub-copy, yellow-check bullet list, divider, stat row.
 *
 * Server component — fully static.
 */
import { PLATFORMS } from "./content";
import { CheckIcon } from "./DpwIcons";

export default function PlatformsSection() {
  return (
    <section id="platforms" className="scroll-mt-20 bg-[#F6F4F1]">
      <div className="mx-auto max-w-[1280px] px-8 py-20 tab-sm:px-5 tab-sm:py-12">
        <p className="font-poppins text-xl font-semibold text-[#543585] tab-sm:text-lg">
          {PLATFORMS.eyebrow}
        </p>
        <h2 className="mt-2 whitespace-pre-line font-poppins text-[40px] font-bold leading-[1.15] text-[#161320] desk-md:text-4xl tab-sm:whitespace-normal tab-sm:text-3xl">
          {PLATFORMS.title}
        </h2>
        <p className="mt-5 max-w-[680px] leading-relaxed text-[#514C5F] tab-sm:text-base">
          {PLATFORMS.description}
        </p>

        <div className="mt-12 grid grid-cols-2 gap-8 tab-md:grid-cols-1">
          {PLATFORMS.cards.map((card) => (
            <div
              key={card.title}
              className={`rounded-[28px] p-9 tab-sm:p-6 ${
                card.variant === "dark" ? "bg-[#161320]" : "bg-[#543585]"
              }`}
            >
              {/* Yellow letter-spaced eyebrow (ONE TOOL / ONE PLATFORM). */}
              <p className="text-xs font-semibold tracking-[0.2em] text-[#FFE31F]">{card.eyebrow}</p>
              <h3 className={`mt-4 font-poppins text-2xl font-bold leading-snug text-white tab-sm:text-xl ${
                card.variant === "dark" ? "xl:pr-4" : ""
              }`}>
                {card.title}
              </h3>
              <p
                className={`mt-4 leading-relaxed text-[rgba(255,255,255,0.75)]`}
              >
                {card.description}
              </p>

              {/* Yellow-check bullets. */}
              <ul className="mt-6 space-y-3.5">
                {card.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-white text-sm">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#FFE31F]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Divider + stat row (yellow value / grey label). */}
              <div className="mt-8 flex gap-14 border-t border-white/15 pt-7 tab-sm:flex-wrap tab-sm:gap-8">
                {card.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-poppins text-2xl font-bold text-[#FFE31F]">
                      {stat.value}
                    </p>
                    <p
                      className={`mt-1 text-xs text-[rgba(255,255,255,0.70)]`}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
