"use client";

import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { ChevronDown, ChevronsRight } from "lucide-react";
import styles from "../header.module.css";
import LinkPendingIndicator from "@/components/ui/common/LinkPendingIndicator";

interface HoverMenuProps {
  label: string;
  /** If provided, the nav label becomes a clickable Link */
  href?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>; // see note 1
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
  const hasMenu = isArrayValidAndNotEmpty(menuItems);

  /** Check if desktop width — desktop nav uses hover, mobile uses drawer */
  const isDesktop = () => typeof window !== "undefined" && window.innerWidth > 1199;

  // see note 2
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);

  const handleTriggerFocus = () => { // see note 3
    if (hasMenu && isDesktop()) setOpen(true);
  };

  const handleItemKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  const handleContainerBlur = (e: React.FocusEvent<HTMLDivElement>) => { // see note 4
    if (!isDesktop()) return;
    const next = e.relatedTarget as Node | null;
    if (!next || !containerRef.current?.contains(next)) setOpen(false);
  };

  const ItemIcon = icon ?? ChevronsRight; // see note 5

  return (
    <div
      ref={containerRef}
      className={`${styles['nav-item']} ${open ? `${styles['active']} py-4` : ""}`}
      onMouseEnter={() => { if (isDesktop()) setOpen(true); }}
      onMouseLeave={() => { if (isDesktop()) setOpen(false); }}
      onClick={() => { if (!isDesktop()) setOpen(!open); }}
      onBlur={handleContainerBlur}
    >
      {/* see note 6 */}
      {href ? (
        <Link
          ref={(el) => { triggerRef.current = el; }}
          href={href}
          aria-haspopup={hasMenu ? "true" : undefined}
          aria-expanded={hasMenu ? open : undefined}
          className={`${styles['nav-item-btn']} xl:mb-0 mb-2 inline-flex items-center gap-1`}
          onFocus={handleTriggerFocus}
        >
          {label}
          {hasMenu && <ChevronDown size={14} className={`text-gray-6 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />}
          <LinkPendingIndicator />
        </Link>
      ) : (
        <button
          ref={(el) => { triggerRef.current = el; }}
          aria-haspopup={hasMenu ? "true" : undefined}
          aria-expanded={hasMenu ? open : undefined}
          className={`${styles['nav-item-btn']} xl:mb-0 mb-2 inline-flex items-center gap-1`}
          onFocus={handleTriggerFocus}
        >
          {label}
          {hasMenu && <ChevronDown size={14} className={`text-gray-6 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />}
        </button>
      )}
      {hasMenu && (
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
                onKeyDown={handleItemKeyDown}
                onClick={(e) => {
                  if (item.link === "#") e.preventDefault();
                }}
              >
                <ItemIcon size={14} className="text-purple-1 opacity-60 group-hover:opacity-100 flex-shrink-0" /> {/* see note 7 */}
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

/* ============================================================================
 * NOTES (repo comment convention, adopted 2026-09-09 for this file): no
 * inline multi-line comments — explanations live here, one-line "see note N"
 * pointers mark the spot above. Old/removed JSX is preserved below rather
 * than deleted, per repo rule.
 * ==========================================================================
 *
 * [1] `icon` prop (line 14) — optional icon component (e.g. a lucide-react
 *     icon) rendered at the start of every dropdown item. When omitted,
 *     falls back to `ChevronsRight` so existing callers that don't pass an
 *     icon still work the same way (see note 5 / note 7).
 *
 * [2] `containerRef` / `triggerRef` (lines 36-37), 2026-09-10 — keyboard nav
 *     for the desktop dropdown (mobile drawer keeps its existing
 *     click-toggle behavior, untouched). These dropdown items are plain
 *     links, not an ARIA `role="menu"` widget, so Tab/Shift+Tab (native) is
 *     the expected way to move through an open dropdown — no arrow-key
 *     handling was added. An earlier pass DID add ArrowUp/ArrowDown
 *     handling on the trigger and each item (with a matching `itemRefs`
 *     array to move focus directly between links), but it was removed the
 *     same day: once focus opens the dropdown (note 3) and Tab already
 *     reaches every item, arrow keys were redundant and, since nothing here
 *     declares `role="menu"`/`"menuitem"`, undiscoverable to keyboard/AT
 *     users who'd have no signal to try them. `triggerRef` is kept only so
 *     `handleItemKeyDown`'s Escape branch can return focus to the trigger.
 *
 * [3] `handleTriggerFocus` (line 39), 2026-09-10 — focusing the trigger
 *     (e.g. via Tab) reveals its dropdown, matching hover. A closed
 *     dropdown is `visibility: hidden` (header.module.css), so its links
 *     aren't in the tab order until this runs; opening on focus is what
 *     lets keyboard users reach them at all (previously only mouse hover /
 *     the mobile click-toggle could open a dropdown).
 *
 * [4] `handleContainerBlur` (line 51), 2026-09-10 — closes the dropdown once
 *     focus leaves the whole nav item (trigger + dropdown together), not on
 *     every intermediate blur while tabbing between the trigger and its own
 *     items. Checks `e.relatedTarget` against `containerRef` so tabbing
 *     trigger -> first item doesn't prematurely close the menu it's moving
 *     into.
 *
 * [5] `ItemIcon` (line 57) — resolves which component renders at the start
 *     of each dropdown item. If the caller passed a category icon (e.g.
 *     Wrench / Factory / Briefcase, see pr_header/index.tsx), use that;
 *     otherwise fall back to `ChevronsRight` so legacy usage keeps its
 *     original look (see note 7 for the pre-icon-prop JSX this replaced).
 *
 * [6] aria-haspopup/aria-expanded on the trigger (line 70), 2026-07-13 — a11y:
 *     when the item owns a dropdown, expose it as a popup control with its
 *     open/closed state. Omitted when there are no menuItems so plain links
 *     aren't mislabelled as menus.
 *
 * [7] `<ItemIcon .../>` (line 129) — per-category icon passed via the `icon`
 *     prop (note 1), with `ChevronsRight` as a fallback (note 5). Styling
 *     unchanged to preserve the original visual rhythm of the dropdown. It
 *     replaced a single shared icon used for every category regardless of
 *     which nav item it was under:
 *       <ChevronsRight size={14} className="text-purple-1 opacity-60 group-hover:opacity-100 flex-shrink-0" />
 * ==========================================================================
 */
