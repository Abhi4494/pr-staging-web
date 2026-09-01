/**
 * Sticky header for the DPW landing page.
 * Matches HTML: 64px height, px-[52px], border-bottom, logo + nav.
 *
 * Page-local FORK of @/components/ui/sections/get-in-touch/Header.tsx
 * (2026-08-19) so this surface can diverge from the still-live napes page.
 * Markup is byte-identical to the original at fork time — nothing in it was
 * napes-branded (the logo is the site-wide PR|claight lockup).
 */
"use client";

import Image from "next/image";
import Btn from "@/components/ui/common/Btn";

// const NAV_ITEMS = [
//   { label: "Home", href: "/", active: false },
//   { label: "Reports", href: "/reports", active: false },
//   { label: "Insights", href: "/blog", active: false },
//   { label: "Contact", href: "/get-in-touch", active: true },
// ];

export default function Header() {
  return (
    <header className="sticky top-0 z-[100] bg-white border-b border-[#e5e5e5] h-[64px] flex items-center justify-between px-[52px] tab-sm:px-[20px]">
      {/* Logo */}
      <Btn href="/" pressScale={0.97} className="block">
        <Image
          src="/pr_claight_logo_v2.webp"
          width={214}
          height={38}
          alt="Procurement Resource Logo"
          priority
          className="object-contain"
        />
      </Btn>

      {/* Nav — commented out for now */}
      {/* <nav className="flex gap-[30px] tab-sm:hidden">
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
      </nav> */}
    </header>
  );
}
