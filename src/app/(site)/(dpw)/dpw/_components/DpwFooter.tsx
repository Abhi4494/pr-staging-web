/**
 * DpwFooter — the page's footer IS the "Get In Touch" CTA block in the
 * design (dark rounded panel #241A3B closing the page; there is no
 * separate link-columns footer in the Figma frame).
 *
 * Left: yellow eyebrow, big H2, copy, then 3 contact rows (#2F2645):
 * phone / email / websites. Right: purple panel (#543585) framing the
 * white ContactForm card.
 *
 * Server component overall; only the nested ContactForm is client.
 */
import { CONTACT } from "./content";
import ContactForm from "./ContactForm";
import { GlobeIcon, MailIcon, PhoneIcon } from "./DpwIcons";

export default function DpwFooter() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-[#FEEC64] tab-sm:px-2 tab-sm:pb-2">
      {/* Rounded dark panel — the design rounds the section's top corners
          against the yellow testimonial band above it. */}
      <section className="rounded-t-[40px] bg-[#241A3B]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-14 px-8 py-20 tab-md:grid-cols-1 tab-sm:px-5 tab-sm:py-12">
          {/* Left — pitch + direct contact rows. */}
          <div>
            <p className="font-poppins text-xl font-semibold text-[#FFE31F] tab-sm:text-lg">
              {CONTACT.eyebrow}
            </p>
            <h2 className="mt-4 font-poppins text-[40px] font-bold leading-[1.15] text-white desk-md:text-3xl tab-sm:text-2xl">
              {CONTACT.title}
            </h2>
            <p className="mt-6 text-[20px] leading-relaxed text-[#D7CBEF] tab-sm:text-base">
              {CONTACT.description}
            </p>

            {/* Contact rows.
                ≤425px hardening (2026-08-18): the three rows share the same
                narrow-screen fixes, applied per element below —
                  (a) icons get `shrink-0`: an inline SVG is a flex item with
                      the default flex-shrink:1, so when the text beside it
                      overflows the browser squashes the ICON rather than
                      wrapping the text (the reported "globe gets smaller");
                  (b) the text gets `min-w-0 break-words`: a flex item's
                      automatic minimum size is its min-content width, and
                      "sales@procurementresource.com" / "www.procurementresource.com"
                      have NO break opportunity, so their min-content is the
                      whole string — it cannot shrink and spills past the
                      rounded border. min-w-0 lifts that floor, break-words
                      (overflow-wrap) then breaks the string only as a LAST
                      resort, i.e. never on wider screens;
                  (c) padding/gap/type step down below 425px so the string
                      usually still fits on one line and (b) never fires.
                Desktop rendering is untouched — every change is either
                inert (shrink-0/min-w-0 with room to spare) or max-[425px]:. */}
            <div className="mt-10 space-y-4">
              {/* Phone row. */}
              {/* OLD (pre ≤425px fix): className="flex items-center gap-4 text-[15px] rounded-[14px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.05)] px-6 py-4 font-semibold text-white transition hover:border-[#FFE31F]/60" */}
              <a
                href={`tel:${CONTACT.phone}`}
                className="flex items-center gap-4 text-[15px] rounded-[14px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.05)] px-6 py-4 font-semibold text-white transition hover:border-[#FFE31F]/60 max-[425px]:gap-3 max-[425px]:px-4 max-[425px]:text-[13px]"
              >
                {/* OLD: <PhoneIcon className="h-5 w-5 text-[#FFE31F]" /> */}
                <PhoneIcon className="h-5 w-5 shrink-0 text-[#FFE31F]" />
                {/* Wrapped in a span so it is a real flex item that can be
                    given min-w-0 (a bare text node becomes an anonymous flex
                    item we cannot target). */}
                <span className="min-w-0 break-words">{CONTACT.phone}</span>
              </a>
              {/* Email row — the worst offender: 29 unbreakable characters. */}
              {/* OLD (pre ≤425px fix): className="flex items-center gap-4 text-[15px] rounded-[14px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.05)] px-6 py-4 font-semibold text-white transition hover:border-[#FFE31F]/60" */}
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-4 text-[15px] rounded-[14px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.05)] px-6 py-4 font-semibold text-white transition hover:border-[#FFE31F]/60 max-[425px]:gap-3 max-[425px]:px-4 max-[425px]:text-[13px]"
              >
                {/* OLD: <MailIcon className="h-5 w-5 text-[#FFE31F]" /> */}
                <MailIcon className="h-5 w-5 shrink-0 text-[#FFE31F]" />
                {/* OLD: {CONTACT.email} (bare text node — could not shrink) */}
                <span className="min-w-0 break-words">{CONTACT.email}</span>
              </a>
              {/* Websites row — two outbound links separated by a pipe. */}
              {/* OLD (pre ≤425px fix): className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] rounded-[14px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.05)] px-6 py-4 font-semibold text-white" */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] rounded-[14px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.05)] px-6 py-4 font-semibold text-white max-[425px]:px-4 max-[425px]:text-[13px]">
                {/* OLD: <GlobeIcon className="h-5 w-5 text-[#FFE31F]" />
                    This is the icon the user reported shrinking: the row DOES
                    wrap, but once a single domain string is wider than the
                    available line the SVG is the only item left that can give. */}
                <GlobeIcon className="h-5 w-5 shrink-0 text-[#FFE31F]" />
                {CONTACT.websites.map((site, index) => (
                  // OLD: className="flex items-center gap-2"
                  <span key={site.href} className="flex min-w-0 items-center gap-2">
                    <a
                      href={site.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      // OLD: className="transition hover:text-[#FFE31F]"
                      className="min-w-0 break-words transition hover:text-[#FFE31F]"
                    >
                      {site.label}
                    </a>
                    {/* Comma separator between the two domains (design shows "a , b"). */}
                    {index < CONTACT.websites.length - 1 && (
                      // shrink-0 so the pipe is never squashed to nothing.
                      <span aria-hidden="true" className="shrink-0">
                        |
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — purple frame around the white form card. */}
          <div className="rounded-[28px] bg-[#543585] p-6 tab-sm:p-4">
            <ContactForm />
          </div>
        </div>
      </section>
    </footer>
  );
}
