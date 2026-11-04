/**
 * @fileoverview Left sidebar panel for the DPW landing page.
 *
 * Page-local FORK of @/components/ui/sections/get-in-touch/SidePanel.tsx
 * (2026-08-19). Byte-identical to the original at fork time — the copy exists
 * so this surface can diverge from the still-live napes page, not because
 * anything needed renaming (no napes branding lived here).
 *
 * Displays three sections:
 * 1. Introductory copy ("We'd love to hear from you")
 * 2. Contact information list (Phone, Email, Business Hours) with inline
 *    SVG icons inside purple-tinted boxes
 * 3. "Why Procurement Resource?" bullet list with four value propositions
 *
 * All styling uses Tailwind utility classes. No external CSS is required.
 */

import React from "react";
import Btn from "@/components/ui/common/Btn";

/**
 * Contact information entries rendered as icon + label + value rows.
 * SVG markup is kept inline to avoid extra component files.
 */
const CONTACT_INFO = [
  {
    label: "Phone Support",
    value: "+1-254-254-1750",
    href: "tel:+12542541750",
    /** Telephone handset icon (Heroicons outline style) */
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: "Email Us",
    // value: "info@procurementresource.com",
    value: "sales@procurementresource.com",
    href: "mailto:sales@procurementresource.com",
    /** Envelope icon */
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "Business Hours",
    value: "Mon – Fri, 9am – 6pm EST",
    /** Clock icon */
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
] as { label: string; value: string; href?: string; icon: React.ReactElement }[];

/**
 * Bullet points for the "Why Procurement Resource?" section.
 */
const WHY_ITEMS = [
  "Real-time commodity price tracking",
  "Expert analyst support, 24 hours",
  "Trusted by Fortune 500 companies",
  "150+ industry verticals covered",
] as const;

/**
 * SidePanel
 *
 * Renders the informational left column alongside the contact form.
 * Content is stacked vertically with a horizontal separator between
 * the contact info and the "Why" section.
 *
 * @returns Side panel JSX element.
 */
export default function SidePanel() {
  return (
    <aside className="flex flex-col">
      {/* Introductory copy — matches HTML: mb-8px on h2, mb-32px on p */}
      <h2 className="text-[20px] font-bold text-black mb-[8px]" style={{ fontFamily: "var(--font-lora), serif" }}>
        We&apos;d love to hear from you
      </h2>
      <p className="text-[13.5px] text-[#555] leading-[1.75] mb-[32px]">
        Fill in the form and a procurement specialist will respond within one business day.
      </p>

      {/* Contact information list — matches HTML: gap 16px, mb-32px */}
      <div className="flex flex-col gap-[16px] lg:mb-[32px]">
        {CONTACT_INFO.map((item) => (
          <div key={item.label} className="flex items-start gap-[14px]">
            {/* Icon box — purple-light background */}
            <span className="flex-shrink-0 w-[36px] h-[36px] rounded-[9px] bg-[#f0ebfa] text-purple-1 flex items-center justify-center">
              {item.icon}
            </span>
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold text-[#1a1a1a]">
                {item.label}
              </span>
              {item.href ? (
                <Btn href={item.href} external pressScale={0.98} className="text-[13px] text-[#888] hover:text-[#7847DC] transition-colors">
                  {item.value}
                </Btn>
              ) : (
                <span className="text-[13px] text-[#888]">{item.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Separator — matches HTML: margin 28px top/bottom */}
      <div className="h-px bg-[#e5e5e5] my-[28px]" />

      {/* Why Procurement Resource? — matches HTML: why-title mb-14px */}
      <div>
        <div className="text-[10.5px] font-bold text-[#9a9a9a] tracking-[1.2px] uppercase mb-[14px]">
          Why Procurement Resource?
        </div>
        <div className="flex flex-col gap-[9px]">
          {WHY_ITEMS.map((text) => (
            <div
              key={text}
              className="flex items-center gap-[9px] text-[13.5px] text-[#555]"
            >
              <span className="flex-shrink-0 w-[7px] h-[7px] rounded-full bg-[#7847DC]" />
              {text}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
