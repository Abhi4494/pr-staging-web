/**
 * Sticky header for the Get in Touch page.
 * Matches HTML: 64px height, px-[52px], border-bottom, logo + nav.
 */
"use client";

import Link from "next/link";

const NAV_ITEMS = [
  { label: "Home", href: "/", active: false },
  { label: "Reports", href: "/reports", active: false },
  { label: "Insights", href: "/blog", active: false },
  { label: "Contact", href: "/get-in-touch", active: true },
] as const;

export default function Header() {
  return (
    <header className="sticky top-0 z-[100] bg-white border-b border-[#e5e5e5] h-[64px] flex items-center justify-between px-[52px] tab-sm:px-[20px] a1">
      {/* Logo — matches HTML: logo-mark 36x36 rounded-9px + logo-name Sora 15px */}
      <Link href="/" className="flex items-center gap-[10px] no-underline">
        <div
          className="w-[36px] h-[36px] rounded-[9px] bg-[#7847DC] flex items-center justify-center text-white font-bold text-[13px]"
          style={{ fontFamily: "var(--font-lora), serif" }}
        >
          PR
        </div>
        <span
          className="text-[15px] font-bold text-black"
          style={{ fontFamily: "var(--font-lora), serif" }}
        >
          Procurement <em className="text-[#7847DC] not-italic">Resource</em>
        </span>
      </Link>

      {/* Nav — matches HTML: gap 30px, 13.5px, #555 color, active = purple + font-600 */}
      <nav className="flex gap-[30px] tab-sm:hidden">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`text-[13.5px] no-underline transition-colors duration-[180ms] ${
              item.active
                ? "text-[#7847DC] font-semibold"
                : "text-[#555] font-medium hover:text-[#7847DC]"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
