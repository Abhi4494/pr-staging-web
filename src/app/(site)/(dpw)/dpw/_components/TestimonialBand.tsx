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
        <p className="font-poppins text-[28px] leading-snug text-[#241A3B] desk-md:text-2xl tab-sm:text-xl">
          {TESTIMONIAL.quote}
        </p>
        <p className="mt-6 font-poppins font-semibold text-[#3D2861]">
          {TESTIMONIAL.author}
        </p>
      </div>
    </section>
  );
}
