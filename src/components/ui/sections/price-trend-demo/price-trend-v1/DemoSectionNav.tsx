"use client";

import { useEffect, useState } from "react";
import Btn from "@/components/ui/common/Btn";
import {
  FileDown,
  Send,
  TrendingUp,
  Rss,
  Globe2,
  History,
  FileText,
  ListChecks,
  HelpCircle,
  Link2,
} from "lucide-react";

export type DemoNavIcon =
  | "trend"
  | "news"
  | "globe"
  | "history"
  | "overview"
  | "specs"
  | "faq"
  | "related";

export type DemoNavTab = { id: string; label: string; icon: DemoNavIcon };

// Icons resolve HERE, inside the client bundle — a Server Component can only
// hand this file plain, serializable data (the `icon` string key), never a
// component reference.
const NAV_ICON = {
  trend: TrendingUp,
  news: Rss,
  globe: Globe2,
  history: History,
  overview: FileText,
  specs: ListChecks,
  faq: HelpCircle,
  related: Link2,
};

export default function DemoSectionNav({
  tabs,
  pricerequestHref,
}: {
  tabs: DemoNavTab[];
  pricerequestHref: string;
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id);

  useEffect(() => {
    if (tabs.length === 0) return;
    const targets = tabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => !!el);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -70% 0px", threshold: 0 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tabs]);

  if (tabs.length === 0) return null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveId(id);
  };

  return (
    // `backgroundColor` inline is a deliberate fallback, not decoration: this
    // route previously shipped with the nonexistent class `bg-purple-dark-1`
    // (real token is `dark-purple-1`, #2c0065) — Tailwind v4 silently drops an
    // unrecognized utility instead of erroring, so the bar rendered fully
    // transparent (white page behind it, white tab text on top = invisible)
    // until a real product screenshot caught it. Keeping both the class AND
    // the inline color means a future typo like this can't repeat unnoticed.
    <div
      id="pt-section-nav"
      style={{ backgroundColor: "#2c0065" }}
      className="sticky top-0 z-20 bg-dark-purple-1 shadow-[0_4px_12px_rgba(0,0,0,0.25)] flex flex-col md:flex-row md:items-stretch"
    >
      <div className="flex flex-1 min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => {
          const Icon = NAV_ICON[tab.icon];
          const isActive = activeId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollTo(tab.id)}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3.5 text-sm font-medium transition-colors ${
                isActive
                  ? "border-white text-white bg-white/10"
                  : "border-transparent text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {tab.label}
            </button>
          );
        })}
      </div>
      {/* Same row at every breakpoint. On mobile the two buttons split the
          row 50/50 (`flex-1`); from `md` up they shrink back to their own
          content width, matching the tab pills beside them. */}
      <div className="flex shrink-0">
        {/* Base `backgroundColor` fallback matches BannerEnquireStrip.tsx: the
            blink class only animates background-color on top of it, so a
            reduced-motion browser still gets a solid red button, never a
            transparent one. */}
        <Btn
          href={pricerequestHref}
          pressScale={0.98}
          style={{ backgroundColor: "#D50000" }}
          className="pr-enquire-blink is-blinking flex flex-1 items-center justify-center gap-2 whitespace-nowrap px-5 py-3.5 text-sm font-semibold text-white transition-[filter] hover:brightness-110 md:flex-none"
        >
          <FileDown className="h-4 w-4" />
          Price Request
        </Btn>
        <Btn
          href={pricerequestHref}
          pressScale={0.98}
          style={{ backgroundColor: "#D50000", animationDelay: "0.6s" }}
          className="pr-enquire-blink is-blinking flex flex-1 items-center justify-center gap-2 whitespace-nowrap border-l border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition-[filter] hover:brightness-110 md:flex-none"
        >
          <Send className="h-4 w-4" />
          Enquire Now
        </Btn>
      </div>
    </div>
  );
}
