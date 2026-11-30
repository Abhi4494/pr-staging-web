"use client";

/**
 * FloatingNav — single floating action button (middle-right) that opens a
 * dropdown panel containing all quick-access controls.
 *
 * Ported from the V3 floating nav (FrontendV3/Procurement_Resource), but
 * trimmed to what the user asked for in V2:
 *   - V3 has accordion nav groups, dynamic categories from SiteDataProvider,
 *     auth-aware Login/Dashboard, search link, and drag-to-reposition.
 *   - V2 keeps only the bare quick-access set: Back-to-Top, FAQs, Contact Us,
 *     Login, Go-to-Footer. Static position, no SiteDataProvider dependency
 *     (V2 doesn't have it yet — see project_route_groups_followups memory).
 *
 * Structural parity with V3:
 *   - ONE FAB only; scroll-to-top / scroll-to-bottom live INSIDE the panel
 *     (top row + bottom row), not as separate floating buttons.
 *   - Hidden until the user scrolls past 200 px (no point cluttering the
 *     fold; header is still in view up there).
 *   - Backdrop overlay closes the panel on outside click.
 *   - Middle-right placement so we don't collide with LiveChat in the
 *     bottom-right corner (same reasoning as V3's Phase-1 audit).
 *
 * Mount point: src/app/(site)/(public)/layout.tsx (public chrome only).
 * It's a "use client" component imported directly from the server layout;
 * Next.js 15 forbids `dynamic({ ssr: false })` in Server Components, so the
 * "use client" boundary is what defers it from RSC. Render output is gated
 * by `visible` (scrollY > 200) so on initial mount it returns null — zero
 * paint / zero CLS contribution.
 *
 * CWV stance:
 *   LCP / FCP / TTFB → unaffected (no SSR work, no critical-path render).
 *   CLS              → zero (position: fixed; first paint returns null).
 *   INP              → trivial (local state, native scrollTo / scrollIntoView).
 *   TTI              → ~2 KB extra JS, tree-shaken icons only.
 */

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowUp, ArrowDown, Menu, X, LogIn, HelpCircle, Mail } from "lucide-react";

// --------------------------------------------------------------------------
// Tuning constants — same values as the V3 widget so behaviour matches.
// --------------------------------------------------------------------------

/** Show the FAB only after the user has scrolled this many px. Matches V3. */
const SCROLL_THRESHOLD = 200;

/** FAB size in px — used for the middle-right vertical centring. */
const FAB_SIZE = 48;

export default function FloatingNav() {
  // Whether the FAB itself is visible. Driven by scrollY > SCROLL_THRESHOLD.
  // Mirrors V3's `visible` state.
  const [visible, setVisible] = useState(false);

  // Whether the dropdown panel is open. V3 calls this `expanded`; I'm
  // keeping the same name for direct comparability.
  const [expanded, setExpanded] = useState(false);

  // see note 1
  const [cookieBannerVisible, setCookieBannerVisible] = useState(() =>
    typeof document === "undefined" ? false : !document.cookie.includes("cookie-consent=")
  );

  useEffect(() => {
    const handleCookieBannerVisibility = (e: Event) => {
      setCookieBannerVisible((e as CustomEvent<{ visible: boolean }>).detail.visible);
    };
    window.addEventListener("cookie-banner-visibility", handleCookieBannerVisibility);
    return () =>
      window.removeEventListener("cookie-banner-visibility", handleCookieBannerVisibility);
  }, []);

  // --- scroll visibility -------------------------------------------------
  useEffect(() => {
    // Single handler reads scrollY once per event, sets visibility, AND
    // closes the panel if the user has scrolled all the way back to the
    // top (same as V3 — when the FAB hides, the panel must hide too,
    // otherwise you'd get an orphaned panel floating in the middle of the
    // viewport).
    const handleScroll = () => {
      const past = window.scrollY > SCROLL_THRESHOLD;
      setVisible(past);
      if (!past) setExpanded(false);
    };

    // `passive: true` — we never preventDefault on scroll, so let the
    // browser keep its scrolling fast-path.
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount in case the user landed mid-page (route change /
    // anchor link / browser restore).
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- panel actions -----------------------------------------------------
  // All four panel actions close the panel after firing. Matches V3 UX —
  // once you've picked an action, the panel gets out of the way.

  const closePanel = useCallback(() => setExpanded(false), []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setExpanded(false);
  }, []);

  const scrollToFooter = useCallback(() => {
    // V3 scrolls to `#root-footer` — the same DOM id wraps PR_FooterServer
    // in V2's (public) layout, so the selector works as-is.
    const footer = document.getElementById("root-footer");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    } else {
      // Defensive fallback: if the id ever moves, still scroll to the
      // bottom of the document rather than failing silently.
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      });
    }
    setExpanded(false);
  }, []);

  // Don't render anything until the user has scrolled past the threshold.
  // This is what keeps initial paint clean (no CLS, no above-the-fold
  // clutter on the homepage hero). Also hidden while the cookie consent
  // banner is showing — see note 1.
  if (!visible || cookieBannerVisible) return null;

  return (
    <>
      {/* Backdrop overlay — only when the panel is open. Click anywhere
          outside the panel/FAB to dismiss. Fully transparent: the user
          asked explicitly (2026-05-19) that opening the panel must NOT
          dim, tint, or blur the page behind it — the page must look
          identical with the panel open vs. closed. The overlay is still
          there to capture outside clicks (that's its only job now);
          visibility is gone. */}
      {expanded && (
        <div
          className="fixed inset-0 z-[9998] bg-transparent"
          onClick={closePanel}
          aria-hidden="true"
        />
      )}

      {/* Dropdown panel — anchored to the bottom-left, opens to the RIGHT
          of the FAB and grows UPWARD from its bottom edge. V3 calculates
          this dynamically because its FAB is draggable; V2's FAB is static
          (bottom-left, above the Next.js dev indicator), so the offsets
          are hard-coded:
            - `left-[80px]` puts the panel's left edge just past the 48-px
              FAB + 8 px gap.
            - `bottom-20` anchors the panel's BOTTOM edge at the same 80 px
              the FAB uses, so the two share a baseline and the panel grows
              up into open space.
          z-[9999] sits above the backdrop (z-[9998]) and matches V3's stack. */}
      {expanded && (
        <div
          // Panel visual refresh (2026-05-19):
          //   - `rounded-2xl` (was xl) — softer corners read as more premium.
          //   - `shadow-2xl shadow-purple-1/20` — replaces the flat shadow-xl
          //     with a purple-tinted glow so the popover feels related to
          //     the FAB instead of generic chrome.
          //   - `w-[280px]` (was 260px) — extra ~20 px buys breathing room
          //     for the new icon "chips" on each row without crowding text.
          //   - `a1` (global fadeUp class, 0.55s, see app/globals.css) gives
          //     the popover a soft slide-up entrance instead of popping in.
          //     One-shot CSS animation — no INP cost beyond the first frame.
          className="a1 fixed bottom-5 left-[75px] z-[9999] md:w-[280px] overflow-hidden rounded-2xl border border-gray-2 bg-white shadow-2xl shadow-purple-1/20"
          role="menu"
        >
          {/* Panel header strip — small uppercase eyebrow on a faint
              purple gradient. Gives the popover an identity so it doesn't
              read as just a stack of rows; also visually anchors the top
              edge against the white card body. */}
          <div className="border-b border-gray-2 bg-gradient-to-r from-purple-1/5 to-purple-3/5 px-4 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-purple-1">
              Quick Access
            </p>
          </div>

          {/* Top row: Back to Top — purple-1 accent so it reads as a primary
              action, with a bottom border separating it from the link list.
              Icon now sits in a soft purple chip (`bg-purple-1/10`) and is
              nudged UP slightly on row hover (`group-hover:-translate-y-0.5`)
              to telegraph the upward scroll action. */}
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex w-full cursor-pointer items-center gap-3 border-b border-gray-2 px-4 py-2.5 text-sm font-medium text-purple-1 transition-colors hover:bg-purple-1/5"
            role="menuitem"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-1/10 text-purple-1 transition-transform duration-200 group-hover:-translate-y-0.5">
              <ArrowUp size={14} />
            </span>
            Back to Top
          </button>

          {/* Middle rows: the three quick-access links the user asked for.
              Each row closes the panel on click via `closePanel` (the Link
              still navigates — onClick fires alongside Next's routing).
              Icons sit in neutral gray chips that swap to a purple tint on
              row hover via `group-hover:` so the whole row feels alive
              instead of just colouring the text. */}
          <Link
            href="/faqs"
            onClick={closePanel}
            role="menuitem"
            className="group flex items-center gap-3 border-b border-gray-2 px-4 py-2.5 text-sm text-black-1 transition-colors hover:bg-gray-0 hover:text-purple-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-0 text-gray-6 transition-colors group-hover:bg-purple-1/10 group-hover:text-purple-1">
              <HelpCircle size={14} />
            </span>
            FAQs
          </Link>

          <Link
            href="/contact-us"
            onClick={closePanel}
            role="menuitem"
            className="group flex items-center gap-3 border-b border-gray-2 px-4 py-2.5 text-sm text-black-1 transition-colors hover:bg-gray-0 hover:text-purple-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-0 text-gray-6 transition-colors group-hover:bg-purple-1/10 group-hover:text-purple-1">
              <Mail size={14} />
            </span>
            Contact Us
          </Link>

          {/* Login → /account/login. Same path the header's login button
              uses (see pr_header/index.tsx — `redirectUrl = "account/login"`
              when logged out). Hard-coded here rather than reading from
              useAuth so the floating widget stays dependency-free; if/when
              SiteDataProvider lands in V2 (see project_route_groups_followups
              memory), this could become auth-aware like the V3 widget. */}
          <Link
            href="/account/login"
            onClick={closePanel}
            role="menuitem"
            className="group flex items-center gap-3 px-4 py-2.5 text-sm text-black-1 transition-colors hover:bg-gray-0 hover:text-purple-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-0 text-gray-6 transition-colors group-hover:bg-purple-1/10 group-hover:text-purple-1">
              <LogIn size={14} />
            </span>
            Login
          </Link>

          {/* Bottom row: Go to Footer — mirrors the Back-to-Top row at the
              top of the panel. Top border + purple-1 text so the two scroll
              actions visually bracket the link list. Icon nudges DOWN on
              hover (mirror of Back-to-Top's nudge-up) for visual symmetry.
              `rounded-b-2xl` matches the panel's new larger radius so the
              hover background respects the corner curve. */}
          <button
            type="button"
            onClick={scrollToFooter}
            className="group flex w-full cursor-pointer items-center gap-3 rounded-b-2xl border-t border-gray-2 px-4 py-2.5 text-sm font-medium text-purple-1 transition-colors hover:bg-purple-1/5"
            role="menuitem"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-1/10 text-purple-1 transition-transform duration-200 group-hover:translate-y-0.5">
              <ArrowDown size={14} />
            </span>
            Go to Footer
          </button>
        </div>
      )}

      {/* FAB — the only thing the user sees when the panel is closed.
          Bottom-LEFT positioning per user request (2026-05-19): sits just
          above where the Next.js dev-mode "N" indicator renders in
          development, so the two never overlap. In production the dev
          indicator isn't there, so the FAB simply reads as a bottom-left
          floating button — still clear of LiveChat (bottom-right) and
          CookiesStrip (bottom-spanning, but only on first visit).
            - `bottom-20` ≈ 80 px from the bottom edge (safely above the
              ~40 px tall Next.js indicator).
            - `left-6` ≈ 24 px in from the left edge — same inset the V3
              widget used on its right side, so visual rhythm matches.
          Hover bumps to purple-2 (darker) + slight scale so the affordance
          is obvious. */}
      {/* FAB visual refresh (2026-05-19):
            - `bg-gradient-to-br from-purple-1 to-purple-2` — diagonal gradient
              replaces the flat purple-1 fill, giving the button depth so it
              reads as a primary CTA rather than a plain circle.
            - `shadow-lg shadow-purple-1/50` + `hover:shadow-xl hover:shadow-purple-1/60`
              — the hover state grows the purple glow instead of swapping bg
              (the gradient already covers the darker hover tone).
            - Icon is wrapped in a span that rotates 90° on toggle so the
              Menu→X transition has motion, not just an icon snap.
          Position is unchanged: bottom-20 left-6, clear of the Next.js dev
          "N" indicator in the bottom-left corner. */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-label={expanded ? "Close navigation menu" : "Open navigation menu"}
        title={expanded ? "Close menu" : "Open menu"}
        style={{ width: FAB_SIZE, height: FAB_SIZE }}
        className="fixed bottom-5 left-5 z-[9999] flex items-center justify-center rounded-full bg-gradient-to-br from-purple-1 to-purple-2 text-white shadow-lg shadow-purple-1/50 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-purple-1/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-3 focus-visible:ring-offset-2"
      >
        <span
          className="transition-transform duration-300"
          style={{ transform: expanded ? "rotate(90deg)" : "rotate(0deg)" }}
        >
          {expanded ? <X size={20} /> : <Menu size={20} />}
        </span>
      </button>
    </>
  );
}

/* NOTES
[1] cookieBannerVisible (2026-09-10): the FAB is `fixed bottom-5 left-5`,
    same corner as CookiesStrip's "Accept" button once a user has scrolled
    past SCROLL_THRESHOLD without yet accepting/rejecting cookies — the FAB
    painted on top of the button, clipping its text (reported as the
    hamburger icon covering "Accept" down to "ept"). CookiesStrip now
    dispatches a `cookie-banner-visibility` CustomEvent whenever its own
    visibility changes (mount check, accept, reject — see CookiesStrip.tsx
    note 1); this component also reads the `cookie-consent` cookie directly
    on init so the very first render (before CookiesStrip's own effects have
    had a chance to fire) already knows whether the banner is showing,
    instead of racing sibling mount-effect order in ClientOnlyWidgets.
*/
