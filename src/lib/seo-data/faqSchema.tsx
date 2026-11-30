import type { API_ProductFaqs } from "@/interfaces";

// Generates a schema.org FAQPage node from the SAME `*_faqs` array each detail
// route passes to its visible <ProductFaqs/> accordion, so the structured data
// always matches the on-page FAQs (a Google Rich Results requirement: FAQ
// markup must reflect content the user can actually see).
//
// Used at the route level — the returned node is appended to that route's
// existing JSON-LD `@graph` (alongside breadcrumb / article / report / product
// schemas), so it carries NO own `@context` (the graph's top-level context
// covers it), matching the other generators in this folder.
//
// Answer text: the API ships `faq_content` as HTML (rendered with
// dangerouslySetInnerHTML in the accordion). Schema `text` must be clean prose,
// so we strip tags + decode the handful of HTML entities the CMS content
// actually uses here.

// Decode the HTML entities CMS content actually uses, plus any numeric entity
// generically. `&amp;` is decoded LAST so an escaped entity like `&amp;lt;`
// resolves to the literal text `&lt;` rather than being double-decoded to `<`.
function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/gi, " ")
    .replace(/&mdash;/gi, "—")
    .replace(/&ndash;/gi, "–")
    .replace(/&rsquo;/gi, "’")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&rdquo;/gi, "”")
    .replace(/&ldquo;/gi, "“")
    .replace(/&hellip;/gi, "…")
    .replace(/&deg;/gi, "°")
    .replace(/&times;/gi, "×")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    // Numeric entities (decimal + hex) → their codepoint; bad values drop out.
    .replace(/&#(\d+);/g, (_, n) => {
      try {
        return String.fromCodePoint(parseInt(n, 10));
      } catch {
        return "";
      }
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => {
      try {
        return String.fromCodePoint(parseInt(h, 16));
      } catch {
        return "";
      }
    })
    .replace(/&amp;/gi, "&"); // must run last
}

// SSR-safe HTML → plain-text. Regex-based (no DOM) so it runs anywhere a route
// renders (server / edge). Tags become spaces; entities are decoded; collapsed
// whitespace keeps the result tidy. Pure function.
function stripHtml(html: string): string {
  return decodeEntities(
    (html || "").replace(/<[^>]*>/g, " ") // strip tags → space (word boundaries)
  )
    .replace(/\s+/g, " ") // collapse the whitespace the tag-strip introduced
    .trim();
}

/**
 * Build a schema.org FAQPage node from a route's `*_faqs` array.
 *
 * @param faqs - The same `API_ProductFaqs[]` ({ id, faq_heading, faq_content })
 *   the route hands to <ProductFaqs/>.
 * @returns A `@graph`-ready FAQPage node (no `@context`), or `null` when there
 *   are no valid Q&A pairs — so the caller can omit it from the graph entirely
 *   (an empty FAQPage is a Rich Results error, and a page with no visible FAQs
 *   must not advertise one). Use as: `...(faqSchema ? [faqSchema] : [])`.
 */
export function generateFaqSchema(faqs: API_ProductFaqs[] | null | undefined) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  const mainEntity = faqs
    // Mirror ProductFaqs' own normalization (faq_heading → question,
    // faq_content → answer) so schema rows line up 1:1 with rendered rows.
    .map((f) => ({
      question: stripHtml(String(f?.faq_heading ?? "")),
      answer: stripHtml(String(f?.faq_content ?? "")),
    }))
    // Drop rows missing a question or answer after stripping so we never emit
    // an empty Question / Answer node (Google flags those).
    .filter((r) => r.question.length > 0 && r.answer.length > 0)
    .map((r) => ({
      "@type": "Question",
      name: r.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: r.answer,
      },
    }));

  if (mainEntity.length === 0) return null;

  return {
    "@type": "FAQPage",
    mainEntity,
  };
}
