"use client";

import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import Link from "next/link";
import React, { useState } from "react";
import { ChevronDown, ChevronsRight } from "lucide-react";
import styles from "../header.module.css";
import LinkPendingIndicator from "@/components/ui/common/LinkPendingIndicator";

interface HoverMenuProps {
  label: string;
  /** If provided, the nav label becomes a clickable Link */
  href?: string;
  /**
   * Optional icon component (e.g. a lucide-react icon) rendered at the start of every
   * dropdown item. When omitted, falls back to `ChevronsRight` so existing callers
   * that don't pass an icon still work the same way.
   */
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  menuItems: {
    label: string | React.ReactNode;
    link: string;
    value?: string;
    onClick?: (e: React.MouseEvent<HTMLLIElement, MouseEvent>) => void;
  }[];
  handleToggle?: () => void;
}

const HoverMenu: React.FC<HoverMenuProps> = ({
  label,
  href,
  icon,
  menuItems,
  handleToggle,
}) => {
  const [open, setOpen] = useState(false);

  /** Check if desktop width — desktop nav uses hover, mobile uses drawer */
  const isDesktop = () => typeof window !== "undefined" && window.innerWidth > 1199;

  // Resolve which component to render at the start of each dropdown item. If the caller
  // provided a category icon (e.g. Wrench / Factory / Briefcase), use that; otherwise
  // fall back to the original ChevronsRight so legacy usage keeps its look.
  const ItemIcon = icon ?? ChevronsRight;

  return (
    <div
      className={`${styles['nav-item']} ${open ? `${styles['active']} py-4` : ""}`}
      onMouseEnter={() => { if (isDesktop()) setOpen(true); }}
      onMouseLeave={() => { if (isDesktop()) setOpen(false); }}
      onClick={() => { if (!isDesktop()) setOpen(!open); }}
    >
      {/* a11y: when the item owns a dropdown, expose it as a popup control with
          its open/closed state (aria-haspopup + aria-expanded). Omitted when there
          are no menuItems so plain links aren't mislabelled as menus. — 2026-07-13 */}
      {href ? (
        <Link
          href={href}
          aria-haspopup={isArrayValidAndNotEmpty(menuItems) ? "true" : undefined}
          aria-expanded={isArrayValidAndNotEmpty(menuItems) ? open : undefined}
          className={`${styles['nav-item-btn']} xl:mb-0 mb-2 inline-flex items-center gap-1`}
        >
          {label}
          {isArrayValidAndNotEmpty(menuItems) && <ChevronDown size={14} className={`text-gray-6 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />}
          <LinkPendingIndicator />
        </Link>
      ) : (
        <button
          aria-haspopup={isArrayValidAndNotEmpty(menuItems) ? "true" : undefined}
          aria-expanded={isArrayValidAndNotEmpty(menuItems) ? open : undefined}
          className={`${styles['nav-item-btn']} xl:mb-0 mb-2 inline-flex items-center gap-1`}
        >
          {label}
          {isArrayValidAndNotEmpty(menuItems) && <ChevronDown size={14} className={`text-gray-6 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />}
        </button>
      )}
      {isArrayValidAndNotEmpty(menuItems) && (
        <ul
          className={`bg-white ${
            menuItems.length > 6
              ? styles['nav-item-menu-wide']
              : styles['nav-item-menu-narrow']
          } transition-all duration-300 ${
            open ? `${styles['dropdown-open']} py-2` : `${styles['dropdown-closed']}`
          }`}
        >
          {menuItems.map((item, idx) => (
            <li
              key={idx}
              className={styles['dropdown-item']}
              onClick={(e) => {
                item.onClick?.(e);
                setTimeout(() => {
                  handleToggle?.();
                }, 300);
              }}
              onMouseDown={(e) => e.preventDefault()}
            >
              <Link
                className="relative flex items-center gap-2 py-2 px-4 hover:bg-gray-0 hover:text-purple-1 active:scale-[0.98] active:opacity-75 transition-all duration-100 rounded group"
                href={`/${item.link}`}
                onClick={(e) => {
                  if (item.link === "#") e.preventDefault();
                }}
              >
                {/* Old (single shared icon for every category):
                    <ChevronsRight size={14} className="text-purple-1 opacity-60 group-hover:opacity-100 flex-shrink-0" /> */}
                {/* New — per-category icon passed via the `icon` prop, with ChevronsRight
                    as a fallback (see `ItemIcon` above). Styling unchanged to preserve
                    the original visual rhythm of the dropdown. */}
                <ItemIcon size={14} className="text-purple-1 opacity-60 group-hover:opacity-100 flex-shrink-0" />
                <span>{item.label}</span>
                {item.value && (
                  <span className={styles['nav-sub-item-2']}>
                    {item.value}
                  </span>
                )}
                <LinkPendingIndicator />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HoverMenu;
