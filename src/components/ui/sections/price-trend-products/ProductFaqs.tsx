"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { API_ProductFaqs } from "@/interfaces";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { cleanCmsHtml } from "@/utils/cleanCmsHtml";
import { REF } from "@/types";
import Btn from "@/components/ui/common/Btn";

/**
 * Reusable dynamic FAQ accordion. Originally built for
 * /resource-center/[slug] (price-trend product) but designed to be shared
 * across the other RD detail routes too — /reports/[slug] and
 * /production-cost-report-store/[slug] — which each render their own FAQ
 * data with a slightly different heading treatment (bg colour, alignment,
 * font size, spacing). Everything heading-related is therefore prop-driven;
 * the accordion body (cards / Q&A styling) stays constant across routes.
 *
 * Data source: a `*_faqs` array on the route's API response, threaded down
 * through the route container. Confirmed live shape is snake_case
 * (`id`, `faq_heading`, `faq_content`). When the array is empty/missing the
 * whole section renders `null`, so there's no empty shell / layout shift.
 *
 * Heading defaults reproduce the price-trend route exactly (full-bleed
 * dark-purple band, centred Lora stn-h2), so existing callers that pass
 * only `productName`/`faqs` render unchanged. Other routes override via the
 * `heading*` props.
 *
 * Accordion body — 1:1 port of the Figma spec (constant across routes):
 *  - question  : Inter 18/500, -0.36px tracking, var(--purple-3) #5E49EC
 *  - answer    : Inter 16/400, 160% line-height, var(--black-1) #141414
 *  - open card : radius 14, border #E2DDF4, bg #F4F3FB
 *  - closed    : radius 14, border var(--gray-4) #EAEEFE, bg #FFF
 *  - divider   : #D9D4ED hairline between question and answer
 */

type HeadingAlign = "left" | "center" | "right";
// Restricted to real heading elements + <p> so a caller can't pass an
// arbitrary tag; all of these are valid JSX intrinsic elements.
type HeadingTag = "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type Props = {
  productName?: string | null;
  faqs?: API_ProductFaqs[] | null;
  /** Heading copy. Defaults to the price-trend wording. */
  heading?: string;
  /**
   * Tailwind background utility for the heading band, e.g.
   * "bg-dark-purple-1" (default) or "bg-purple-1". Kept as a class string
   * (not a raw colour) so callers stay on design-system tokens.
   */
  headingBgClassName?: string;
  /** Heading alignment — drives both the flex justify and text-align. */
  headingAlign?: HeadingAlign;
  /**
   * Font face / size / weight / colour classes for the heading text.
   * Default = the route's Lora stn-h2 white treatment. Alignment is added
   * separately from `headingAlign`, so don't include text-* here.
   */
  headingTextClassName?: string;
  /**
   * Spacing utilities (padding + margin) for the heading band wrapper,
   * e.g. "pt-6 pb-4" (default) or "py-8 mb-6". Lets each route tune the
   * band's vertical rhythm without forking the component.
   */
  headingBandClassName?: string;
  sectionBandClassName?: string;
  /**
   * Element the heading renders as. Default "p" (preserves the price-trend
   * route's existing markup). Switch to an h1–h6 when the heading should
   * carry document-outline / SEO weight on a route. Note: the global
   * stylesheet defaults h1–h6 to the Lora serif face, so with an h-tag you
   * usually won't need a font-face class in headingTextClassName.
   */
  headingAs?: HeadingTag;
  /**
   * Zero-based index of the FAQ open on first render. Default 0 (first
   * item open — mirrors the Figma mock). Pass -1 to start fully collapsed,
   * or any other index to open a different item by default. Out-of-range
   * values simply mean "nothing open" (no item matches).
   */
  defaultOpenIndex?: number;
  /*
   * Optional ref forwarding for parent routes that want to scroll to the FAQ
   * section directly (e.g. from a "FAQs" link in the sticky nav). Not currently used on any route but added pre-emptively for flexibility. The ref is typed as a generic REF (e.g. `RefObject<HTMLElement>`) so the parent can choose what element to attach it to (e.g. the section wrapper, or the heading for a more specific scroll target).
   * Ref forwarding for potential future use cases where a parent route needs to scroll to the FAQ section directly.
   * Not currently used on any route but added pre-emptively for flexibility.
   * The ref is typed as a generic REF (e.g. `RefObject<HTMLElement>`) so the parent can choose what element to attach it to (e.g. the section wrapper, or the heading for a more specific scroll target).
   */
  faqRef?: REF<HTMLElement | null> | null;
};

// Map the semantic align prop onto the flex + text-align utilities so a
// caller only has to think "left | center | right", not Tailwind classes.
const ALIGN_JUSTIFY: Record<HeadingAlign, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};
const ALIGN_TEXT: Record<HeadingAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

function ProductFaqs({
  productName,
  faqs,
  heading = "Frequently Asked Questions",
  headingBgClassName = "bg-dark-purple-1",
  headingAlign = "center",
  headingTextClassName = "main-lora stn-h2 text-white font-normal!",
  headingBandClassName = "py-6",
  sectionBandClassName = "py-6 md:py-12",
  headingAs = "h2",
  defaultOpenIndex = 0,
  faqRef,
}: Props) {
  // Capitalised so JSX treats it as a component; the union is all valid
  // intrinsic elements so `<HeadingTag>` type-checks against JSX.
  const HeadingTag = headingAs;
  // Fall back to centre if a caller passes an out-of-set value (the type
  // says it can't, but this is API/route-fed and types are only a contract).
  const alignJustify = ALIGN_JUSTIFY[headingAlign] ?? ALIGN_JUSTIFY.center;
  const alignText = ALIGN_TEXT[headingAlign] ?? ALIGN_TEXT.center;

  // Normalise the API rows into a flat {id, question, answer} shape and
  // drop any entry without a question so a half-filled CMS row can't
  // render an empty accordion item.
  // Confirmed live keys are snake_case: `id` (string-encoded number),
  // `faq_heading`, `faq_content`. `String(... ?? "")` coerces defensively:
  // the field is CMS-driven so a non-string / null heading would otherwise
  // crash on `.trim()`. The map tolerates null/undefined rows (`f?.`) and
  // they fall out via the `.question` length filter below. The list index
  // is the final key fallback so a missing/duplicate `id` can't break React
  // reconciliation.
  const list = isArrayValidAndNotEmpty(faqs)
    ? (faqs as API_ProductFaqs[])
        .map((f, i) => ({
          id: f?.id ?? i,
          question: String(f?.faq_heading ?? "").trim(),
          answer: String(f?.faq_content ?? ""),
        }))
        .filter((f) => f.question.length > 0)
    : [];

  // Which item is open on first render is caller-controlled via
  // `defaultOpenIndex` (default 0 = first item, mirrors the Figma mock and
  // the existing FaqAccordion behaviour). -1 = start fully collapsed.
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  // No FAQs configured for this product → render nothing (no shell, no CLS).
  if (list.length === 0) return null;

  const toggle = (index: number) =>
    setOpenIndex((prev) => (prev === index ? -1 : index));

  return (
    <section
      ref={faqRef}
      className={`product-faqs-section scroll-m-[140px] bg-white ${sectionBandClassName} ${
        productName ?? ""
      }`}
    >
      {/* Heading band — fully prop-driven so each RD route can theme it
          (bg colour / alignment / font size / spacing) without forking the
          component. Defaults reproduce the price-trend route exactly:
          full-bleed bg-dark-purple-1 band, centred Lora stn-h2 white text.
          stn-pad-x is intentionally NOT on the <section> so this band can
          bleed edge-to-edge like the sibling methodology band. */}
      <div className="relative w-full">
        <div
          className={`flex items-center w-full relative z-10 ${alignJustify} ${headingBgClassName} ${headingBandClassName}`}
        >
          <HeadingTag className={`${headingTextClassName} ${alignText}`}>
            {heading}
          </HeadingTag>
        </div>
      </div>

      {/* Accordion list — width-constrained + standard section x-padding
          so the cards align with the rest of the route content. */}
      <div className="stn-pad-x  w-full  pt-8 md:pt-10">
        <div className="space-y-3 md:space-y-4">
          {list.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.id}
                className={`rounded-[14px] border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#E2DDF4] bg-[#F4F3FB]"
                    : "border-gray-4 bg-white"
                }`}
              >
                {/* W3C: a heading is not allowed INSIDE a <button>. Standard
                    accordion pattern is the reverse — the <button> lives inside
                    the <h3> — so the FAQ question keeps its h3 semantics (SEO)
                    and the markup is valid. Layout is unchanged: preflight
                    zeroes heading margins/size, and the Btn keeps every class.
                    OLD (preserved): <Btn …><h3>{faq.question}</h3>{toggle}</Btn> */}
                <h3 className="w-full">
                  <Btn
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    pressScale={0.99}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left md:p-5"
                  >
                    {/* Question — Inter 18/500, -0.36px, purple-3 */}
                    {/* <span className="font-body text-[18px] font-medium leading-normal tracking-[-0.36px] text-purple-3">
                    {faq.question}
                  </span> */}
                    <span className="font-body text-[18px] font-medium leading-normal tracking-[-0.36px] text-purple-3">
                      {faq.question}
                    </span>

                    {/* Toggle — filled purple-1 (#7847DC) circle, white +/- */}
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-purple-1 text-white">
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={2.5} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={2.5} />
                      )}
                    </span>
                  </Btn>
                </h3>

                {/* Grid-rows 0fr→1fr collapse: animates without a hard-coded
                    max-height, so tall answers never get clipped and the
                    closed state contributes 0 height (CLS-safe). */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 md:px-5 md:pb-5">
                      {/* Hairline divider — #D9D4ED */}
                      <div className="h-px w-full bg-[#D9D4ED]" />
                      {/* Answer — Inter 16/400, 160%, black-1 */}
                      <div
                        className="faq-content font-body pt-3 text-[16px] font-normal leading-[160%] text-black-1 md:pt-4"
                        dangerouslySetInnerHTML={{
                          __html: cleanCmsHtml(faq.answer),
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProductFaqs;
