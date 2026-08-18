/**
 * DpwHero — dark-plum hero (#221944): yellow eyebrow, split-accent H1,
 * intro paragraph, 2 CTAs, stat strip (8% / 7% / 3,500+ / 50+) and the
 * dual outbound link bars (Visit Procurement Resource / Visit Claight —
 * hover flips to yellow fill per Figma "Section 4" variants).
 *
 * Server component — fully static; the two in-page CTAs use the client
 * <DpwScrollLink> button (ref-based smooth scroll, 2026-08-18 brief).
 */
import { HERO, HERO_STATS, HERO_LINKS } from "./content";
import { ArrowRightIcon, ExternalArrowIcon } from "./DpwIcons";
// Client scroll-button — replaces the #hash anchor CTAs.
import { DpwScrollLink } from "./DpwScrollNav";

export default function DpwHero() {

  const style =  {
    background: "var(--purple-darker, linear-gradient(0deg, rgba(0, 0, 0, 0.67) 0%, rgba(0, 0, 0, 0.67) 100%), linear-gradient(102deg, #4F46E5 6.63%, #7951BD 57.9%, #000 99.86%))"
  }

  return (
    <section id="top" className="bg-[#221944]" style={style}>
      {/* Subtle purple glow — the Figma bg has a soft radial highlight. */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/3 h-[480px] w-[720px] rounded-full bg-[#7951BD]/20 blur-[140px]"
        />
        <div className="relative mx-auto max-w-[1280px] px-8 pb-16 pt-20 tab-sm:px-5 tab-sm:pt-12">
          {/* Eyebrow — yellow, semi-bold. */}
          <p className="font-poppins text-lg font-semibold text-[#FFE31F] tab-sm:text-base">
            {HERO.eyebrow}
          </p>

          {/* H1 — white with the "Decision Ready" run in accent yellow. */}
          <h1 className="mt-4 max-w-[1000px] font-poppins text-[60px] font-bold leading-[1.12] text-white desk-md:text-5xl tab-sm:text-4xl">
            {HERO.titlePre}
            <span className="text-[#FFE31F]">{HERO.titleAccent}</span>
            {HERO.titlePost}
          </h1>

          <p className="mt-6 max-w-[1060px] text-lg leading-relaxed text-[#D7CBEF] tab-sm:text-base">
            {HERO.description}
          </p>

          {/* CTAs — yellow pill + outline pill. v3 (2026-08-18): ref-based
              smooth scroll via DpwScrollLink. OLD (#hash anchor jumps):
                <a href={HERO.primaryCta.href} className="...">...</a>
                <a href={HERO.secondaryCta.href} className="...">...</a> */}
          <div className="mt-8 flex flex-wrap gap-4">
            <DpwScrollLink
              // href "#platforms" → registered section name "platforms".
              target={HERO.primaryCta.href.slice(1)}
              className="inline-flex items-center gap-2 rounded-full bg-[#FFE31F] px-7 py-3.5 text-base font-bold text-[#241A3B] transition hover:brightness-95"
            >
              {HERO.primaryCta.label}
              <ArrowRightIcon className="h-4 w-4" />
            </DpwScrollLink>
            <DpwScrollLink
              target={HERO.secondaryCta.href.slice(1)}
              className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.16)] px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
            >
              {HERO.secondaryCta.label}
            </DpwScrollLink>
          </div>

          {/* Stat strip — thin top rule, 4 columns collapsing to 2 on mobile. */}
          {/* <div className="mt-12 grid grid-cols-4 gap-6 border-t border-white/15 pt-8 tab-sm:grid-cols-2"> */}
          <div className="mt-12 flex flex-wrap gap-9 border-t border-white/15 pt-8 ">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-poppins text-[26px] font-bold text-[#FFE31F]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[12.5px] text-[#D7CBEF]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Outbound link bars — outline by default, yellow fill on hover
              (both states present in the Figma "Section 4" component set). */}
          <div className="mt-12 grid grid-cols-2 gap-6 tab-sm:grid-cols-1">
            {HERO_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(255,255,255,0.16)] py-3.5 text-sm font-bold text-white underline underline-offset-4 transition hover:border-[#FFE31F] hover:bg-[#FFE31F] hover:text-[#1B1338]"
              >
                {link.label}
                <ExternalArrowIcon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
