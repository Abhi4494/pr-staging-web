"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { lowestPlan, usd } from "@/components/pcr6/pricingUtil";
import { tr } from "@/lib/pcr/tr";
import type { Pcr6Data, Pcr6Tab } from "@/components/pcr6/types";

export type TocItem = { id: string; label: string };

/** Left "On this page" rail (sticky on desktop, a horizontal chip bar under 1020px) with scroll-spy + the Basic-price conversion card. */
export function Pcr6Sidebar({ d, items }: { d: Pcr6Data; items: TocItem[] }) {
  const w = d.w;
  const low = lowestPlan(d.pricing);
  const listRef = useRef<HTMLUListElement>(null);
  const tocRef = useRef<HTMLElement>(null);

  // Scroll-spy (port of the design's script): the last section whose top has passed 28% of the viewport is active; page bottom = last item.
  useEffect(() => {
    const links = [...(listRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
    const entries = links.map((a) => [document.getElementById(a.getAttribute("href")!.slice(1)), a] as const).filter((x): x is readonly [HTMLElement, HTMLAnchorElement] => !!x[0]);
    if (!entries.length) return;
    let cur: HTMLAnchorElement | null = null;
    let queued = false;
    const update = () => {
      queued = false;
      const line = window.innerHeight * 0.28;
      let act: readonly [HTMLElement, HTMLAnchorElement] | null = entries[0];
      entries.forEach((it) => { if (it[0].getBoundingClientRect().top <= line) act = it; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) act = entries[entries.length - 1];
      if (!act || (act[1] === cur && cur.classList.contains("active"))) return;
      cur = act[1];
      links.forEach((l) => l.classList.remove("active"));
      cur.classList.add("active");
      const toc = tocRef.current;
      if (!toc) return;
      if (window.innerWidth <= 1020) {
        let sc: HTMLElement | null = cur.parentElement;
        while (sc && sc.scrollWidth <= sc.clientWidth + 1) sc = sc.parentElement;
        if (sc) sc.scrollTo({ left: sc.scrollLeft + cur.getBoundingClientRect().left - sc.getBoundingClientRect().left - sc.clientWidth / 2 + cur.offsetWidth / 2, behavior: "smooth" });
      } else toc.scrollTo({ top: cur.offsetTop - toc.clientHeight / 2, behavior: "smooth" });
    };
    // CSS vars the sticky tab bar needs (heights of the mobile chip bar + the tab bar) — port of the design's sync()
    const rootEl = tocRef.current?.closest<HTMLElement>(".pcr6");
    const sync = () => {
      if (!rootEl) return;
      rootEl.style.setProperty("--toc-h", (tocRef.current && window.innerWidth <= 1020 ? tocRef.current.offsetHeight : 0) + "px");
      rootEl.style.setProperty("--rt-h", (rootEl.querySelector<HTMLElement>(".rtabs")?.offsetHeight ?? 0) + "px");
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("resize", sync);
    sync();
    update();
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); window.removeEventListener("resize", sync); };
  }, [items]);

  return (
    <aside className="toc" aria-label="On this page" ref={tocRef}>
      <div className="toc-title">{tr(w, "on_this_page", "On this page")}</div>
      <ul id="toc-list" ref={listRef}>
        {items.map((it) => (
          <li key={it.id}><a href={`#${it.id}`}>{it.label}</a></li>
        ))}
      </ul>
      {low ? (
        <div className="side-card">
          <div className="side-price"><small>{tr(w, "basic_report_starts_from", "Basic report starts from")}</small><b>{usd(low.ClusterPrice)}</b></div>
          <a className="btn btn-primary" href="#get-report" data-open-popup data-popup-kind="inquiry-before-buying">{tr(w, "inquiry_before_buying", "Inquiry before buying")}</a>
          <a className="btn btn-outline" href="#pricing">{tr(w, "compare_licenses_2", "Compare Licenses")}</a>
        </div>
      ) : null}
    </aside>
  );
}

/** Report Summary / Table of Contents tabs — real links (the routes stay indexable), styled as the design's tab bar. */
export function Pcr6Tabs({ tabs, activeTab }: { tabs: Pcr6Tab[]; activeTab: string }) {
  return (
    <div className="rtabs" role="tablist" aria-label="Report sections">
      {tabs.map((t) => (
        <Link key={t.tab} href={t.href} role="tab" aria-selected={t.tab === activeTab} id={`tab-${t.tab || "overview"}`} scroll={false}>{t.label}</Link>
      ))}
    </div>
  );
}

/*
 * ───────────────────────────── NOTES (added 2026-12-18) ─────────────────────────────
 * Pcr6Sidebar contains the only DOM-heavy logic of the page: scroll-spy + two CSS variables.
 *
 * Scroll-spy (the `update` function):
 *   1. `entries` pairs every sidebar link with the section element its #href points to (links whose section is not on the page are skipped).
 *   2. "Active section" = the LAST section whose top edge has scrolled above 28% of the viewport height (`line`). Starting from entries[0]
 *      means something is always active. At the very bottom of the page (within 4px) the last item wins, otherwise short last sections
 *      could never become active.
 *   3. Only touches the DOM when the active link changed (`cur` cache) — no class churn on every scroll tick.
 *   4. Keeps the active link visible inside the rail: <= 1020px the rail is a horizontal chip bar, so it scrolls sideways (`scrollTo left`,
 *      walking up to the first ancestor that really scrolls); above that it is a sticky vertical list and scrolls vertically.
 *   5. `queue()` throttles with requestAnimationFrame (one update per frame); scroll listener is `passive` so it never blocks scrolling.
 *   Effect depends on `items`, so it re-binds when tabs change which sections exist; cleanup removes all three listeners.
 *
 * `sync()` writes --toc-h (height of the mobile chip bar) and --rt-h (height of the report tab bar) onto the .pcr6 root. The CSS uses them
 * for `position: sticky; top: calc(...)` so the tab bar sits exactly under the chip bar. Re-run on resize because the bar wraps differently.
 *
 * Pcr6Tabs: real <Link>s (not buttons) so /toc stays a crawlable URL; `scroll={false}` stops Next jumping to the top on tab switch.
 */


/* NOTE (2026-12-23): PCR static-word keys remapped to the real API keys (same English text). Old key -> new key:
 *   compare_licenses_title -> compare_licenses_2
 */