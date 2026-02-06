import React, { useState } from "react";
import HoverMenu from "../hover_menu";
import Link from "next/link";
import { NavLinks } from "@/types";

interface HamburgerMenuProps {
  onToggle?: (open: boolean) => void;
  navLinks: NavLinks[];
  isUserLoggedIn?: boolean;
  redirectUrl?: string;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  onToggle,
  navLinks,
  isUserLoggedIn=false,
  redirectUrl="https://new.procurementresource.com/account/login"
}) => {
  const [open, setOpen] = useState(false);

  // const navLinks = [
  //   {
  //     label: "Procurement Digital Tools",
  //     menuItems: [
  //       {
  //         label: "Plant Project Report",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Dashboard & Subscription",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Prefeasibility Reports",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Price Trends",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //     ],
  //   },
  //   {
  //     label: "Industries",
  //     menuItems: [
  //       {
  //         label: "Agriculture, Farming and Commodity",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Chemicals",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Machinery, Electronics and Durables",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Energy Metals and Minerals",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Packaging",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Flavors and Fragnances",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Food and Beverages",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Operating Costs, Logistics and Utilities",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Healthcare",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //     ],
  //   },
  //   {
  //     label: "Services",
  //     menuItems: [
  //       {
  //         label: "Market Intelligence",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Category Insights",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Procurement Analytics",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Supply Chain Intelligence",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //     ],
  //   },
  //   {
  //     label: "Market Insights",
  //     menuItems: [
  //       {
  //         label: "Blogs",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "News & Articles",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "FAQs",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //       {
  //         label: "Discussion Forum",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //     ],
  //   },
  //   {
  //     label: "Solutions",
  //     menuItems: [
  //       {
  //         label: "Plant Project Report",
  //         link: "/procurement-digital-tools",
  //         onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
  //           e.preventDefault();
  //           console.log("clicked");
  //         },
  //       },
  //     ],
  //   },
  // ];

  const handleToggle = () => {
    setOpen((prev) => {
      const newState = !prev;
      onToggle?.(newState);
      return newState;
    });
  };

  return (
    <>
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={handleToggle}
        className="flex flex-col justify-center items-center w-10 h-10 p-0 bg-none border-none cursor-pointer relative"
        type="button"
      >
        <span
          className={`block w-7 h-[3px] rounded bg-neutral-800 transition-all duration-300
      ${open ? "absolute rotate-45 top-1/2" : "relative rotate-0 my-1"}
    `}
        />
        <span
          className={`block w-7 h-[3px] rounded bg-neutral-800 transition-all duration-300
      ${open ? "opacity-0" : "opacity-100 my-1"}
    `}
        />
        <span
          className={`block w-7 h-[3px] rounded bg-neutral-800 absolute transition-all duration-300
      ${open ? "absolute -rotate-45 top-1/2" : "relative rotate-0 my-1"}
    `}
        />
      </button>

      {open && (
        <div className="hamburger-menu-dd absolute w-[100%] top-[83px] left-0 z-100 md:px-[40px] py-4">
          {/* <!-- Navigation Links --> */}
          <ul className="nav-links divide-y divide-gray-5">
            {navLinks.map(({ label, menuItems }) => {
              return (
                <li key={label}>
                  <HoverMenu
                    label={label}
                    menuItems={menuItems}
                    handleToggle={handleToggle}
                  />
                </li>
              );
            })}
            <li className="md:hidden py-2 pb-[16px]">
              <Link href="/contact-us" onClick={handleToggle}>
                Contact Us
              </Link>
            </li>
            <li className="md:hidden py-2 pb-[16px]">
              <a href={redirectUrl}>
                {isUserLoggedIn ? "Dashboard" : "Login"}
              </a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default HamburgerMenu;
