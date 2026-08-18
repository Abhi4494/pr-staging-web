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
    <footer id="contact" className="scroll-mt-20 bg-[#F6F4F1] px-4 pb-4 tab-sm:px-2 tab-sm:pb-2">
      {/* Rounded dark panel — the design rounds the section's top corners
          against the yellow testimonial band above it. */}
      <section className="rounded-3xl bg-[#241A3B]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-14 px-8 py-20 tab-md:grid-cols-1 tab-sm:px-5 tab-sm:py-12">
          {/* Left — pitch + direct contact rows. */}
          <div>
            <p className="font-poppins text-xl font-semibold text-[#FFE31F] tab-sm:text-lg">
              {CONTACT.eyebrow}
            </p>
            <h2 className="mt-4 font-poppins text-5xl font-bold leading-[1.15] text-white desk-md:text-4xl tab-sm:text-3xl">
              {CONTACT.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#C9C3DB] tab-sm:text-base">
              {CONTACT.description}
            </p>

            <div className="mt-10 space-y-4">
              {/* Phone row. */}
              <a
                href={`tel:${CONTACT.phone}`}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#2F2645] px-6 py-4 font-semibold text-white transition hover:border-[#FFE31F]/60"
              >
                <PhoneIcon className="h-5 w-5 text-[#FFE31F]" />
                {CONTACT.phone}
              </a>
              {/* Email row. */}
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#2F2645] px-6 py-4 font-semibold text-white transition hover:border-[#FFE31F]/60"
              >
                <MailIcon className="h-5 w-5 text-[#FFE31F]" />
                {CONTACT.email}
              </a>
              {/* Websites row — two outbound links separated by a comma. */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-white/10 bg-[#2F2645] px-6 py-4 font-semibold text-white">
                <GlobeIcon className="h-5 w-5 text-[#FFE31F]" />
                {CONTACT.websites.map((site, index) => (
                  <span key={site.href} className="flex items-center gap-2">
                    <a
                      href={site.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-[#FFE31F]"
                    >
                      {site.label}
                    </a>
                    {/* Comma separator between the two domains (design shows "a , b"). */}
                    {index < CONTACT.websites.length - 1 && <span aria-hidden="true">,</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — purple frame around the white form card. */}
          <div className="rounded-2xl bg-[#543585] p-6 tab-sm:p-4">
            <ContactForm />
          </div>
        </div>
      </section>
    </footer>
  );
}
