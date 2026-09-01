"use client";

/**
 * DpwHeader — page-local purple header bar (this surface does NOT use
 * PR_Header). Left: "Procurement Resource | claight" wordmark. Center:
 * anchor nav (Flagship Solutions / Digital Tools / Platforms / AI Engine /
 * Contact). Right: yellow "Book a demo" pill.
 *
 * v2 (2026-08-18): "Book a demo" now REDIRECTS to the PR site's
 * /contact-us page (per brief) instead of opening the contact modal.
 * The modal still exists, but it auto-opens on page load via
 * DpwAutoContactModal (rendered from page.tsx) — the header no longer
 * owns it. OLD wiring kept commented per the never-delete-old-code rule:
 *   const [modalOpen, setModalOpen] = useState(false);
 *   <button onClick={() => setModalOpen(true)}>Book a demo</button>
 *   <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
 *
 * Client component: owns the mobile disclosure menu state (the Figma
 * frame is desktop-only, so mobile collapses to a burger).
 */
import { useState } from "react";
// next/image — logo lockup (see wordmark block below).
import Image from "next/image";
import { NAV_LINKS } from "./content";
// Ref-based smooth scroll to sections (replaces #hash anchors, 2026-08-18).
import { useDpwScroll } from "./DpwScrollNav";
import Btn from "@/components/ui/common/Btn";

// Active-tab accent (design yellow, same token as the "Book a demo" pill).
// 2026-08-18 brief: "make the tabs active inactive ... #FFE31F for active".
const NAV_ACTIVE_CLS = "text-[#FFE31F]";
const NAV_INACTIVE_CLS = "text-white/95 hover:text-white";

export default function DpwHeader() {
  // menuOpen — mobile nav disclosure.
  const [menuOpen, setMenuOpen] = useState(false);
  // scrollTo(name) — smooth scrollIntoView on the registered section ref.
  // activeSection — name of the section currently under the header line,
  // fed by the provider's scroll spy; "" (or "top") means no tab is active.
  const { scrollTo, activeSection } = useDpwScroll();

  return (
    // STICKY header (2026-08-18 brief) — pins to the top while the page
    // scrolls. z-50 keeps it above section content but BELOW the contact
    // modal (z-[100]) and thank-you popup (z-[110]).
    <header className="sticky top-0 z-50 bg-[#7951BD] border-b border-[rgba(255,255,255,0.16)]">
      {/* NOTE: repo breakpoints are MAX-width (desktop-first) — `tab-lg:` fires ≤1023px. */}
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-8 py-4 tab-sm:px-5">
        {/* Wordmark — user-supplied Figma export (2026-08-18), served from
            public/pr-claight-logo-white.svg (172x31, white-on-purple variant
            of the "Procurement / Resource | claight↗" lockup).

            Vector, NOT the shared pr_claight_logo_v2.webp: that asset is the
            colour lockup, and flattening it with `brightness-0 invert` would
            wash out the arrow mark, which carries real grey shading in this
            export (#B3B3B3 / #D9D9D9 / #DFDFDF) rather than being pure white.

            OLD (interim approaches, kept per never-delete-old-code rule):
            (a) text-based wordmark, used while no image asset existed here:
              <span className="font-poppins text-right text-[13px] font-semibold leading-[1.1]">
                Procurement<br />Resource
              </span>
              <span className="h-7 w-px bg-white/40" aria-hidden="true" />
              <span className="font-poppins text-xl font-medium tracking-wide">
                claight<span className="align-super text-[10px]">&#8599;</span>
              </span>
            (b) recoloured shared raster, before the SVG export landed:
              <Image src="/pr_claight_logo_v2.webp" width={172} height={31}
                className="... brightness-0 invert" /> */}
        {/* OLD (anchor jump): <a href="#top" className="flex items-center gap-2 text-white"> */}
        <Btn
          type="button"
          onClick={() => scrollTo("top")}
          pressScale={0.97}
          className="flex shrink-0 items-center text-white"
          aria-label="Back to top"
        >
          <Image
            src="/pr-claight-logo-white.svg"
            // Figma spec dimensions. Explicit width/height reserve the box so
            // the sticky bar never reflows once the asset loads (CLS = 0).
            width={172}
            height={31}
            alt="Procurement Resource | claight"
            // Topmost element of the page — preload rather than lazy-load so
            // it is not a late-arriving paint in the sticky header.
            priority
            // REQUIRED for .svg: next.config.ts does not set
            // `dangerouslyAllowSVG`, so /_next/image would 400 on this source.
            // `unoptimized` serves the file straight from /public — and a
            // vector has nothing for the optimizer to do anyway.
            unoptimized
            className="h-[31px] w-auto object-contain tab-sm:h-[26px]"
          />
        </Btn>

        {/* Desktop nav — hidden at ≤1023px (tab-lg is a max-width variant).
            v3 (2026-08-18): buttons + ref-based smooth scroll instead of
            #hash anchors. OLD:
              <a key={link.href} href={link.href} className="...">{link.label}</a> */}
        <nav className="flex items-center gap-7 tab-lg:hidden" aria-label="Page sections">
          {NAV_LINKS.map((link) => {
            // href "#platforms" → registered section name "platforms".
            const section = link.href.slice(1);
            const isActive = activeSection === section;
            return (
              <Btn
                key={link.href}
                type="button"
                onClick={() => scrollTo(section)}
                // aria-current marks the tab for screen readers, not just colour.
                aria-current={isActive ? "true" : undefined}
                pressScale={0.97}
                className={`text-sm font-medium transition hover:underline hover:underline-offset-4 ${
                  isActive ? NAV_ACTIVE_CLS : NAV_INACTIVE_CLS
                }`}
              >
                {link.label}
              </Btn>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* Book a demo — yellow pill, dark text (design accent #FFE31F).
              Redirects to the PR site's /contact-us page (2026-08-18 brief).
              ≤425px: hidden here (bar too cramped) — the pill moves into
              the hamburger menu instead (user request 2026-08-18). */}
          {/* next/link (was <a href>) — eslint no-html-link-for-pages. */}
          <Btn
            href="/contact-us"
            pressScale={0.97}
            className="rounded-full bg-[#FFE31F] px-5 py-2.5 text-sm font-semibold text-[#1B1338] transition hover:brightness-95 max-[425px]:hidden"
          >
            Book a demo
          </Btn>

          {/* Mobile burger — toggles the collapsed anchor list. */}
          <Btn
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            pressScale={0.9}
            className="hidden flex-col gap-1.5 p-1 tab-lg:flex"
          >
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
          </Btn>
        </div>
      </div>

      {/* Mobile nav — stacked section buttons; closes on selection.
          v3 (2026-08-18): ref-based smooth scroll. OLD:
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
               className="block py-2.5 text-sm font-medium text-white/95">{link.label}</a> */}
      {menuOpen && (
        <nav
          className="hidden border-t border-white/20 px-5 pb-4 tab-lg:block"
          aria-label="Page sections mobile"
        >
          {NAV_LINKS.map((link) => {
            const section = link.href.slice(1);
            const isActive = activeSection === section;
            return (
              <Btn
                key={link.href}
                type="button"
                onClick={() => {
                  // Close the disclosure first so the collapsing menu doesn't
                  // shift the scroll destination mid-animation.
                  setMenuOpen(false);
                  scrollTo(section);
                }}
                aria-current={isActive ? "true" : undefined}
                pressScale={0.98}
                className={`block w-full py-2.5 text-left text-sm font-medium ${
                  isActive ? NAV_ACTIVE_CLS : "text-white/95"
                }`}
              >
                {link.label}
              </Btn>
            );
          })}
          {/* Book a demo inside the menu — ONLY ≤425px, where the top-bar
              pill is hidden (user request 2026-08-18). Redirects to the PR
              /contact-us page like the top-bar pill. */}
          {/* next/link (was <a href>) — eslint no-html-link-for-pages. */}
          <Btn
            href="/contact-us"
            onClick={() => setMenuOpen(false)}
            pressScale={0.97}
            className="mt-3 hidden w-full rounded-full bg-[#FFE31F] px-5 py-2.5 text-center text-sm font-semibold text-[#1B1338] transition hover:brightness-95 max-[425px]:block"
          >
            Book a demo
          </Btn>
        </nav>
      )}
    </header>
  );
}
