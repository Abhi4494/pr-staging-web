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
  useRef,
  type ReactNode,
} from "react";

type ScrollApi = {
  // attach(name) → callback ref that registers/unregisters a section node.
  attach: (name: string) => (el: HTMLElement | null) => void;
  // scrollTo(name) → smooth-scrolls the registered section into view.
  scrollTo: (name: string) => void;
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

  return (
    <DpwScrollContext.Provider value={{ attach, scrollTo }}>
      {children}
    </DpwScrollContext.Provider>
  );
}

/** Safe accessor — no-provider fallback keeps consumers crash-proof. */
export function useDpwScroll(): ScrollApi {
  const ctx = useContext(DpwScrollContext);
  if (ctx) return ctx;
  // Fallback API (outside provider): id-based lookup, still smooth.
  return {
    attach: () => () => {},
    scrollTo: (name: string) => {
      document
        .getElementById(name)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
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
    <button type="button" onClick={() => scrollTo(target)} className={className}>
      {children}
    </button>
  );
}
