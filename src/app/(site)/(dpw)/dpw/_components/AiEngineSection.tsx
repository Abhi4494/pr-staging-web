/**
 * AiEngineSection — mid-purple section (#271C40): left column has the
 * yellow "Our Core AI Engine" chip, H2 "Inrity Our Procurement First AI
 * Engine", intro copy, "5 AI Modules In Procure 360" + 2-column circle
 * bullet list. Right column is a soft card (#3A2B54) with a 2×2 grid:
 * 70B / 95%+ / 92%+ stats and the "Powered by" cell.
 *
 * Server component — fully static.
 */
import { AI_ENGINE } from "./content";

export default function AiEngineSection() {
  return (
    <section id="ai-engine" className="scroll-mt-20 bg-[#271C40]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-14 px-8 py-20 tab-md:grid-cols-1 tab-sm:px-5 tab-sm:py-12">
        {/* Left — copy + modules list. */}
        <div>
          <span className="inline-block rounded-full bg-[#FFE31F] px-5 py-2.5 font-poppins text-sm font-bold text-[#1B1338]">
            {AI_ENGINE.chip}
          </span>
          <h2 className="mt-6 whitespace-pre-line font-poppins text-5xl font-bold leading-[1.15] text-white desk-md:text-4xl tab-sm:whitespace-normal tab-sm:text-3xl">
            {AI_ENGINE.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#C9C3DB] tab-sm:text-base">
            {AI_ENGINE.description}
          </p>

          <h3 className="mt-8 font-poppins text-xl font-semibold text-white">
            {AI_ENGINE.modulesTitle}
          </h3>
          {/* Circle-bullet module list — 2 columns like the design. */}
          <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-3.5 mob-lg:grid-cols-1">
            {AI_ENGINE.modules.map((module) => (
              <li key={module} className="flex items-center gap-3 font-semibold text-white">
                {/* Teal ring marker (○) per the design's list style. */}
                <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#4FD1C5]" aria-hidden="true" />
                {module}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — stat card, 2×2 grid with "Powered by" as the 4th cell. */}
        <div className="rounded-2xl border border-white/10 bg-[#3A2B54] p-9 tab-sm:p-6">
          <div className="grid grid-cols-2 gap-x-10 gap-y-10 mob-lg:grid-cols-1">
            {AI_ENGINE.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-poppins text-4xl font-bold text-[#FFE31F]">
                  {stat.value}
                </p>
                <p className="mt-2 font-medium text-white">{stat.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#C9C3DB]">{stat.description}</p>
              </div>
            ))}
            {/* Powered by — styled as a display cell, not a stat. */}
            <div>
              <p className="font-poppins text-4xl font-bold text-[#FFE31F]">
                {AI_ENGINE.poweredBy.title}
              </p>
              <p className="mt-2 font-medium text-white">{AI_ENGINE.poweredBy.subtitle}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#C9C3DB]">
                {AI_ENGINE.poweredBy.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
