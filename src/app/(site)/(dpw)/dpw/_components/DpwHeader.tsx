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
import { NAV_LINKS } from "./content";

export default function DpwHeader() {
  // menuOpen — mobile nav disclosure.
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#7951BD] border-b border-[rgba(255,255,255,0.16)]">
      {/* NOTE: repo breakpoints are MAX-width (desktop-first) — `tab-lg:` fires ≤1023px. */}
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-8 py-4 tab-sm:px-5">
        {/* Wordmark — text-based (no image asset in the design export).
            "Procurement Resource" stacked small + "claight" beside it,
            separated by a thin rule, mirroring the Figma lockup. */}
        <a href="#top" className="flex items-center gap-2 text-white">
          <span className="font-poppins text-right text-[13px] font-semibold leading-[1.1]">
            Procurement
            <br />
            Resource
          </span>
          <span className="h-7 w-px bg-white/40" aria-hidden="true" />
          <span className="font-poppins text-xl font-medium tracking-wide">
            claight<span className="align-super text-[10px]">&#8599;</span>
          </span>
        </a>

        {/* Desktop anchor nav — hidden at ≤1023px (tab-lg is a max-width variant). */}
        <nav className="flex items-center gap-7 tab-lg:hidden" aria-label="Page sections">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/95 transition hover:text-white hover:underline hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Book a demo — yellow pill, dark text (design accent #FFE31F).
              Redirects to the PR site's /contact-us page (2026-08-18 brief).
              ≤425px: hidden here (bar too cramped) — the pill moves into
              the hamburger menu instead (user request 2026-08-18). */}
          <a
            href="/contact-us"
            className="rounded-full bg-[#FFE31F] px-5 py-2.5 text-sm font-semibold text-[#1B1338] transition hover:brightness-95 max-[425px]:hidden"
          >
            Book a demo
          </a>

          {/* Mobile burger — toggles the collapsed anchor list. */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="hidden flex-col gap-1.5 p-1 tab-lg:flex"
          >
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
          </button>
        </div>
      </div>

      {/* Mobile nav — simple stacked anchors; closes on selection. */}
      {menuOpen && (
        <nav
          className="hidden border-t border-white/20 px-5 pb-4 tab-lg:block"
          aria-label="Page sections mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-white/95"
            >
              {link.label}
            </a>
          ))}
          {/* Book a demo inside the menu — ONLY ≤425px, where the top-bar
              pill is hidden (user request 2026-08-18). Redirects to the PR
              /contact-us page like the top-bar pill. */}
          <a
            href="/contact-us"
            onClick={() => setMenuOpen(false)}
            className="mt-3 hidden w-full rounded-full bg-[#FFE31F] px-5 py-2.5 text-center text-sm font-semibold text-[#1B1338] transition hover:brightness-95 max-[425px]:block"
          >
            Book a demo
          </a>
        </nav>
      )}
    </header>
  );
}
