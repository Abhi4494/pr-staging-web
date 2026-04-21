"use client";

import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import Link from "next/link";
import React, { useState } from "react";
import { ChevronDown, ChevronsRight } from "lucide-react";
import styles from "../header.module.css";

interface HoverMenuProps {
  label: string;
  /** If provided, the nav label becomes a clickable Link */
  href?: string;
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
  menuItems,
  handleToggle,
}) => {
  const [open, setOpen] = useState(false);

  /** Check if desktop width — desktop nav uses hover, mobile uses drawer */
  const isDesktop = () => typeof window !== "undefined" && window.innerWidth > 1199;

  return (
    <div
      className={`${styles['nav-item']} ${open ? `${styles['active']} py-4` : ""}`}
      onMouseEnter={() => { if (isDesktop()) setOpen(true); }}
      onMouseLeave={() => { if (isDesktop()) setOpen(false); }}
      onClick={() => { if (!isDesktop()) setOpen(!open); }}
    >
      {href ? (
        <Link href={href} className={`${styles['nav-item-btn']} xl:mb-0 mb-2 inline-flex items-center gap-1`}>
          {label}
          {isArrayValidAndNotEmpty(menuItems) && <ChevronDown size={14} className={`text-gray-6 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />}
        </Link>
      ) : (
        <button className={`${styles['nav-item-btn']} xl:mb-0 mb-2 inline-flex items-center gap-1`}>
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
                className="flex items-center gap-2 py-2 px-4 hover:bg-gray-0 hover:text-purple-1 transition-colors rounded group"
                href={`/${item.link}`}
                onClick={(e) => {
                  if (item.link === "#") e.preventDefault();
                }}
              >
                <ChevronsRight size={14} className="text-purple-1 opacity-60 group-hover:opacity-100 flex-shrink-0" />
                <span>{item.label}</span>
                {item.value && (
                  <span className={styles['nav-sub-item-2']}>
                    {item.value}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HoverMenu;
