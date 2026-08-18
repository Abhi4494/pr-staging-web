/**
 * TestimonialBand — full-width soft-yellow strip (#FEEC64) with the
 * ProPurchaser quote centered and the attribution in bold purple below.
 *
 * Server component — fully static.
 */
import { TESTIMONIAL } from "./content";

export default function TestimonialBand() {
  return (
    <section className="bg-[#FEEC64]">
      <div className="mx-auto max-w-[900px] px-8 py-16 text-center tab-sm:px-5 tab-sm:py-10">
        <p className="font-poppins text-4xl font-semibold leading-snug text-[#2B2140] desk-md:text-3xl tab-sm:text-2xl">
          {TESTIMONIAL.quote}
        </p>
        <p className="mt-6 font-poppins font-bold text-[#543585]">
          {TESTIMONIAL.author}
        </p>
      </div>
    </section>
  );
}
