/**
 * FlagshipSolutions — dark section (#1C184A): yellow eyebrow, 2-line H2,
 * 2×2 card grid (#2A224C cards). Each card: yellow icon tile, title,
 * description, outlined tag pills; the top two cards also carry a
 * yellow-stat row under a thin divider.
 *
 * Server component — fully static.
 */
import { FLAGSHIP } from "./content";
import { ChartIcon, CompassIcon, SupplierIcon, TargetIcon } from "./DpwIcons";

// Icon lookup — content.ts stores a string key so the data stays serializable.
const ICONS = {
  compass: CompassIcon,
  target: TargetIcon,
  supplier: SupplierIcon,
  chart: ChartIcon,
} as const;

export default function FlagshipSolutions() {
  const style = {
    background:
      "var(--purple-darker, linear-gradient(0deg, rgba(0, 0, 0, 0.67) 0%, rgba(0, 0, 0, 0.67) 100%), linear-gradient(102deg, #4F46E5 6.63%, #7951BD 57.9%, #000 99.86%))",
  };

  const flagShipCardBGStyle = {
    borderRadius: "18px",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    background:
      "linear-gradient(160deg, rgba(255, 255, 255, 0.06) 8.49%, rgba(255, 255, 255, 0.02) 91.51%)",
  };

  return (
    <section
      id="flagship-solutions"
      className="scroll-mt-20 bg-[#1C184A]"
      style={style}
    >
      <div className="mx-auto max-w-[1280px] px-8 py-20 tab-sm:px-5 tab-sm:py-12">
        <p className="font-poppins text-xl font-semibold text-[#FFE31F] tab-sm:text-lg">
          {FLAGSHIP.eyebrow}
        </p>
        {/* whitespace-pre-line honors the designed 2-line break in the title. */}
        <h2 className="mt-2 whitespace-pre-line font-poppins text-[40px] font-bold leading-[1.15] text-white desk-md:text-4xl tab-sm:whitespace-normal tab-sm:text-3xl">
          {FLAGSHIP.title}
        </h2>
        <p className="mt-5 max-w-[640px] leading-relaxed text-[#D7CBEF] tab-sm:text-base">
          {FLAGSHIP.description}
        </p>

        <div className="mt-12 grid grid-cols-2 gap-8 tab-md:grid-cols-1">
          {FLAGSHIP.cards.map((card) => {
            const Icon = ICONS[card.icon];
            return (
              <div
                key={card.title}
                style={flagShipCardBGStyle}
                className="rounded-2xl border border-white/10 bg-[#2A224C] p-8 tab-sm:p-6"
              >
                {/* Yellow icon tile + card title. */}
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFE31F] text-[#1B1338]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-poppins text-xl font-bold text-white tab-sm:text-xl">
                    {card.title}
                  </h3>
                </div>

                <p className="mt-5 leading-relaxed text-[#D7CBEF] text-[14.5px]">
                  {card.description}
                </p>

                {/* Outlined tag pills. */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 px-4 py-1.5 text-[12.5px] text-[#D7CBEF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stat row — only the two top cards define stats in the design. */}
                {card.stats.length > 0 && (
                  <div className="mt-7 flex gap-10 border-t border-white/10 pt-6 tab-sm:flex-wrap tab-sm:gap-6">
                    {card.stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-poppins text-2xl font-bold text-[#FFE31F]">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs text-[rgba(255,255,255,0.70)]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
