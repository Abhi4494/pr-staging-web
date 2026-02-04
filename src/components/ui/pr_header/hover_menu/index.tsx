"use client";

import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface HoverMenuProps {
  label: string;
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
  menuItems,
  handleToggle,
}) => {
  const [open, setOpen] = useState(false);

  const [windowSize, setWindowSize] = useState<{ width: number }>({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
      });
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className={`nav-item ${open ? "active py-4" : ""}`}
      //   style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => {
        if (windowSize.width > 1199) setOpen(true);
      }}
      onMouseLeave={() => {
        if (windowSize.width > 1199) setOpen(false);
      }}
      onClick={() => {
        if (windowSize.width <= 1199) setOpen(!open);
      }}
    >
      <button className="nav-item-btn xl:mb-0 mb-2">{label}</button>
      {isArrayValidAndNotEmpty(menuItems) && (
        <ul
          className={`bg-white nav-item-menu transition-all duration-400 ${
            open ? "desk-sm:h-[100%] py-2" : "h-0 py-0 overflow-hidden"
          }`}
        >
          {menuItems.map((item, idx) => (
            <li
              key={idx}
              className={`${label === "Procurement Digital Tools" ? "nav-first-sub-item" : "nav-sub-item"}`}
              onClick={(e) => {
                item.onClick?.(e);
                setTimeout(() => {
                  handleToggle?.();
                }, 300);
              }}
              onMouseDown={(e) => e.preventDefault()}
            >
              {" "}
              {label === "Procurement Digital Tools" ? (
                <Link className="block py-2 px-4" href={`/${item.link}`}>
                  <span className="nav-sub-item-1">{item.label}</span>
                  {item.value && (
                    <span className="nav-sub-item-2">
                      {item.value ?? "1240"}
                    </span>
                  )}
                </Link>
              ) : (
                <Link
                  className="block py-2 px-4"
                  href={`/${item.link}`}
                  onClick={(e) => {
                    if (item.link === "#") {
                      e.preventDefault();
                    }
                  }}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HoverMenu;

//   style={{
//     position: "absolute",
//     top: "100%",
//     left: 0,
//     background: "#fff",
//     boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
//     margin: 0,
//     padding: "8px 0",
//     listStyle: "none",
//     minWidth: "160px",
//     zIndex: 1000,
//   }}
