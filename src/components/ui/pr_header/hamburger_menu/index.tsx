import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronDown, ChevronsRight, X } from "lucide-react";
import { NavLinks } from "@/types";
import LinkPendingIndicator from "@/components/ui/common/LinkPendingIndicator";

interface HamburgerMenuProps {
  onToggle?: (open: boolean) => void;
  navLinks: NavLinks[];
  isUserLoggedIn?: boolean;
  redirectUrl?: string;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  onToggle,
  navLinks,
  isUserLoggedIn = false,
  redirectUrl = "account/login",
}) => {
  const [open, setOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  const toggleSubmenu = useCallback((label: string) => {
    setOpenSubmenu((prev) => (prev === label ? null : label));
  }, []);

  const handleToggle = useCallback(() => {
    setOpen((prev) => {
      const newState = !prev;
      onToggle?.(newState);
      return newState;
    });
  }, [onToggle]);

  const closeDrawer = useCallback(() => {
    setOpen(false);
    onToggle?.(false);
  }, [onToggle]);

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  /* Close on Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && open) closeDrawer(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeDrawer]);

  return (
    <>
      {/* Hamburger button — animated to X when open */}
      {/* a11y: aria-expanded exposes the drawer's open/closed state to assistive
          tech; aria-controls links it to the drawer it toggles. — 2026-07-13 */}
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu-drawer"
        onClick={handleToggle}
        className="flex flex-col justify-center items-center w-10 h-10 p-0 bg-none border-none cursor-pointer relative active:scale-90 transition-transform duration-100"
        type="button"
      >
        <span className={`block w-7 h-[3px] rounded bg-neutral-800 transition-all duration-300 ${open ? "absolute rotate-45 top-1/2" : "relative rotate-0 my-1"}`} />
        <span className={`block w-7 h-[3px] rounded bg-neutral-800 transition-all duration-300 ${open ? "opacity-0" : "opacity-100 my-1"}`} />
        <span className={`block w-7 h-[3px] rounded bg-neutral-800 absolute transition-all duration-300 ${open ? "absolute -rotate-45 top-1/2" : "relative rotate-0 my-1"}`} />
      </button>

      {/* Overlay + Drawer — only rendered when open to prevent horizontal scroll leak */}
      {open && (
        <>
          {/* Backdrop — fades in from opacity 0 so the reveal isn't jarring.
              `motion-reduce:animate-none` respects the OS "reduce motion" setting. */}
          <div
            className="fixed inset-0 bg-black/40 z-[9999] animate-fade-in motion-reduce:animate-none"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          {/* Drawer panel — slides in from the right edge (translateX 100% → 0).
              Both animations animate GPU-composited properties only (opacity / transform),
              so they're effectively free runtime-wise. `motion-reduce:animate-none` disables
              the slide for users who opt out of motion in their OS. */}
          {/* a11y: id pairs with the hamburger button's aria-controls; aria-label
              gives this role="dialog" an accessible name (axe "aria-dialog-name"). — 2026-07-13 */}
          <div
            id="mobile-menu-drawer"
            className="fixed top-0 right-0 w-[320px] max-w-[85vw] mob-md:w-full mob-md:max-w-full h-dvh bg-white z-[10000] overflow-y-auto shadow-[-4px_0_16px_rgba(0,0,0,0.1)] animate-slide-in-right motion-reduce:animate-none"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-2">
              <span className="font-medium text-sm text-gray-6">Menu</span>
              <button onClick={closeDrawer} aria-label="Close menu" className="p-1 rounded-md hover:bg-gray-0 cursor-pointer active:scale-90 transition-transform duration-100">
                <X size={22} />
              </button>
            </div>

            {/* Nav items with accordion submenus */}
            {/* a11y: distinct landmark name vs the header's "Primary" <nav>
                (axe "landmark-unique"). — 2026-07-13 */}
            <nav aria-label="Mobile menu">
              {/* Destructure `icon` so each category's submenu items can render their own
                  lucide icon. Falls back to ChevronsRight via `ItemIcon` below. */}
              {navLinks.map(({ label, menuItems, href, icon }) => {
                // Per-iteration alias so we can switch freely between the caller-provided
                // category icon and the default ChevronsRight without repeating the
                // conditional in JSX.
                const ItemIcon = icon ?? ChevronsRight;
                const hasItems = menuItems.length > 0;
                const isSubmenuOpen = openSubmenu === label;

                return (
                  <div key={label} className="border-b border-gray-2">
                    {/* Entire row is clickable — toggles submenu on mobile (no link navigation) */}
                    {/* a11y: for rows that own a submenu, expose the expanded state. — 2026-07-13 */}
                    <button
                      onClick={() => hasItems ? toggleSubmenu(label) : (href && (window.location.href = href))}
                      aria-expanded={hasItems ? isSubmenuOpen : undefined}
                      className="flex items-center w-full py-3 px-4 text-sm text-black-1 cursor-pointer border-none bg-transparent text-left active:scale-[0.98] active:opacity-75 transition-all duration-100"
                    >
                      <span className="flex-1">{label}</span>
                      {hasItems && (
                        <ChevronDown
                          size={16}
                          className={`text-gray-6 transition-transform duration-300 ${isSubmenuOpen ? "rotate-180" : ""}`}
                        />
                      )}
                    </button>

                    {/* Submenu accordion */}
                    {hasItems && (
                      <div
                        className={`overflow-hidden transition-all duration-300 bg-gray-0 ${
                          isSubmenuOpen ? "max-h-[600px] pb-2" : "max-h-0"
                        }`}
                      >
                        {menuItems.map((item, idx) => (
                          <Link
                            key={idx}
                            href={`/${item.link}`}
                            onClick={(e) => {
                              if (item.link === "#") { e.preventDefault(); return; }
                              closeDrawer();
                            }}
                            className="relative flex items-baseline xl:items-center gap-2 py-2 pl-6 pr-4 text-sm text-black-2 hover:text-purple-1 active:scale-[0.98] active:opacity-75 transition-all duration-100"
                          >
                            {/* Old (hardcoded chevron for every category):
                                <ChevronsRight size={14} className="text-purple-1 opacity-60 flex-shrink-0" /> */}
                            {/* New — per-category icon, same styling. */}
                            <ItemIcon size={14} className="text-purple-1 opacity-60 flex-shrink-0" />
                            {item.label}
                            {item.value && (
                              <span className="ml-2 text-xs text-purple-1 border border-purple-1 px-1.5 rounded">
                                {item.value}
                              </span>
                            )}
                            <LinkPendingIndicator />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Extra links */}
              <div className="border-b border-gray-2">
                <Link href="/contact-us" onClick={closeDrawer} className="relative block py-3 px-4 text-sm text-black-1 active:scale-[0.98] active:opacity-75 transition-all duration-100">
                  Contact Us
                  <LinkPendingIndicator />
                </Link>
              </div>
              <div className="border-b border-gray-2">
                <Link href={`/${redirectUrl}`} onClick={closeDrawer} className="relative block py-3 px-4 text-sm text-black-1 active:scale-[0.98] active:opacity-75 transition-all duration-100">
                  {isUserLoggedIn ? "Dashboard" : "Login"}
                  <LinkPendingIndicator />
                </Link>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
};

export default HamburgerMenu;
