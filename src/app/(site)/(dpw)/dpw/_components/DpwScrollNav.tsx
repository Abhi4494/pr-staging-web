"use client";

/**
 * DpwScrollNav — ref-based smooth in-page navigation for /dpw
 * (2026-08-18 brief: "instead of using anchor tag to go to the section use
 * ref and make the scroll smooth not instant").
 *
 * How it works:
 *   - <DpwScrollProvider> (wraps the whole page from page.tsx) owns a
 *     registry of section DOM nodes keyed by name (a plain useRef map — no
 *     re-renders when sections register).
 *   - <DpwSectionAnchor name="..."> wraps each nav-target section and
 *     registers its wrapper div into the registry via a callback ref.
 *     The wrapper carries scroll-mt-20 (~80px) so the now-STICKY header
 *     never covers the section heading after a scroll.
 *   - useDpwScroll().scrollTo(name) → element.scrollIntoView({ behavior:
 *     "smooth" }) — consumed by DpwHeader's nav buttons and the hero CTAs
 *     (via <DpwScrollLink>).
 *
 * Resilience: consumers must NEVER crash if rendered outside the provider
 * (see repo rule about throwing context consumers) — useDpwScroll falls
 * back to a document.getElementById lookup (the sections still carry their
 * original id attributes), so navigation degrades gracefully instead of
 * throwing.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Btn from "@/components/ui/common/Btn";

/**
 * Y-offset (px from the viewport top) of the imaginary line that decides
 * which section is "current". Sits just below the sticky header (~73px tall)
 * so a section counts as active the moment its top slides under the bar,
 * matching the scroll-mt-20 (80px) offset used by DpwSectionAnchor.
 */
const ACTIVE_LINE = 100;

type ScrollApi = {
  // attach(name) → callback ref that registers/unregisters a section node.
  attach: (name: string) => (el: HTMLElement | null) => void;
  // scrollTo(name) → smooth-scrolls the registered section into view.
  scrollTo: (name: string) => void;
  // Name of the section currently under the header line ("" before the first
  // measurement). Drives the header nav's active-tab highlight.
  activeSection: string;
};

const DpwScrollContext = createContext<ScrollApi | null>(null);

export function DpwScrollProvider({ children }: { children: ReactNode }) {
  // Plain ref map — registering sections must not trigger re-renders.
  const sections = useRef<Record<string, HTMLElement | null>>({});

  const attach = useCallback(
    (name: string) => (el: HTMLElement | null) => {
      sections.current[name] = el;
    },
    []
  );

  const scrollTo = useCallback((name: string) => {
    // Prefer the registered ref; fall back to the section's id attribute.
    const el =
      sections.current[name] ??
      (typeof document !== "undefined" ? document.getElementById(name) : null);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  /**
   * Scroll spy (2026-08-18 brief: "make the tabs active inactive") — tracks
   * which registered section is currently under the header line so the nav
   * can highlight it.
   *
   * Deliberately a rAF-throttled scroll listener rather than an
   * IntersectionObserver:
   *   - sections register through a callback ref AFTER the observer would be
   *     created, so an IO needs extra re-observe plumbing for no gain here
   *     (6 sections total);
   *   - IO can't cleanly express "the LAST section whose top has passed the
   *     header", which is what a tab highlight should follow;
   *   - the bottom-of-document case (a short final section that never fills
   *     the viewport, i.e. Contact) needs an explicit rule either way.
   *
   * Cost is bounded: at most ONE measurement pass per animation frame while
   * scrolling, the listener is passive (never blocks scroll), and
   * setActiveSection is called with the same string on most frames, which
   * React bails out of without re-rendering. No layout is written, so this
   * cannot thrash.
   */
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    // Pending rAF handle — 0 means "no frame queued".
    let frame = 0;

    const measure = () => {
      frame = 0;

      // Snapshot registered sections in document order (top ascending).
      const entries = Object.entries(sections.current)
        .filter((pair): pair is [string, HTMLElement] => pair[1] !== null)
        .map(([name, el]) => ({ name, top: el.getBoundingClientRect().top }))
        .sort((a, b) => a.top - b.top);

      if (entries.length === 0) return;

      /**
       * Bottom of the document → the LAST section wins outright. Without
       * this the final section (Contact) could never light up: the page
       * stops scrolling before its top ever reaches the header line.
       */
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveSection(entries[entries.length - 1].name);
        return;
      }

      // Otherwise: the last section whose top has crossed the line.
      let current = "";
      for (const entry of entries) {
        if (entry.top <= ACTIVE_LINE) current = entry.name;
        else break;
      }
      // Above every section (rubber-band / anchor overshoot) → first one.
      setActiveSection(current || entries[0].name);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    // Initial pass — the page can load already scrolled (back/forward nav).
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <DpwScrollContext.Provider value={{ attach, scrollTo, activeSection }}>
      {children}
    </DpwScrollContext.Provider>
  );
}

/** Safe accessor — no-provider fallback keeps consumers crash-proof. */
export function useDpwScroll(): ScrollApi {
  const ctx = useContext(DpwScrollContext);
  if (ctx) return ctx;
  // Fallback API (outside provider): id-based lookup, still smooth.
  // activeSection is "" — no provider means no spy, so no tab highlights.
  // Degrading to "nothing active" is correct; it can never throw.
  return {
    attach: () => () => {},
    scrollTo: (name: string) => {
      document
        .getElementById(name)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    activeSection: "",
  };
}

/**
 * Wraps a nav-target section and registers it in the scroll registry.
 * scroll-mt-20 (80px) offsets the sticky header (~73px tall) so section
 * headings land just below it, not underneath it.
 */
export function DpwSectionAnchor({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const { attach } = useDpwScroll();
  return (
    <div ref={attach(name)} className="scroll-mt-20">
      {children}
    </div>
  );
}

/**
 * Button styled like the anchor it replaces — used inside SERVER sections
 * (hero CTAs) that can't call useDpwScroll themselves.
 */
export function DpwScrollLink({
  target,
  className,
  children,
}: {
  target: string;
  className?: string;
  children: ReactNode;
}) {
  const { scrollTo } = useDpwScroll();
  return (
    <Btn type="button" onClick={() => scrollTo(target)} pressScale={0.97} className={className}>
      {children}
    </Btn>
  );
}
