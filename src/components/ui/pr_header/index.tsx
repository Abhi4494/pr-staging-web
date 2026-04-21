"use client";

import Link from "next/link";
import Image from "next/image";
import HoverMenu from "./hover_menu";
import HamburgerMenu from "./hamburger_menu";
import { API_COUNTER_TYPE } from "@/types";
import { Category } from "@/interfaces";
import React from "react";
import useAuth from "@/hooks/useAuth";
import { getFormattedValue } from "@/utils/helpers";
import styles from "./header.module.css";

type Props = {
  headerValues: API_COUNTER_TYPE;
  categories: Category[];
};

function PR_Header(props: Props) {
  const { headerValues, categories } = props;

  const isCategoriesEmpty = categories.length === 0;

  const isUserLoggedIn = useAuth();
  const redirectUrl = isUserLoggedIn ? "Dashboard/Index" : "account/login";

  const navLinks = [
    {
      label: "Procurement Digital Tools",
      menuItems: [
        {
          label: "Complexity Reduction Tool",
          link: "complexity-reduction",
        },
        {
          label: "Digital Should Cost Model",
          link: "digital-should-cost-model",
        },
        {
          label: "Procure 360",
          link: "procure-360",
        },
        {
          label: "Sourcing Compass",
          link: "sourcing-compass",
        },
        {
          label: "Spend Analytics",
          link: "spend-analytics",
        },
        {
          label: "Sustainability Tracker",
          link: "digital-solutions",
        },
        {
          label: "Pricing Dashboard",
          link: "price-trends",
        },
      ],
    },
    {
      label: "Industries",
      href: "/industries",
      menuItems: isCategoriesEmpty
        ? []
        : categories.map((category) => {
            return {
              label: category.CategoryName,
              link: `industries/${category.Url}`,
              onClick: function (
                e: React.MouseEvent<HTMLLIElement, MouseEvent>,
              ) {
                if (category && category.Url === "#") {
                  e.preventDefault();
                  console.log("clicked");
                }
              },
            };
          }),
    },
    {
      label: "Services",
      href: "/service",
      menuItems: [
        {
          label: "Category Compass",
          link: "category-compass",
        },
        {
          label: "Commodity Compass",
          link: "commodity-compass",
        },
        {
          label: "Supplier Compass",
          link: "supplier-compass",
        },
        {
          label: "Data Analytics & Automation",
          link: "data-analytics-automation",
        },
        {
          label: "Digital Solutions",
          link: "digital-solutions",
        },
      ],
    },
    {
      label: "Market Insights",
      menuItems: [
        {
          label: "Blogs",
          link: "blogs",
        },
        {
          label: "News & Articles",
          link: "news-and-articles",
        },
        {
          label: "Newsletter",
          link: "newsletter",
        },
      ],
    },
    {
      label: "Reports",
      menuItems: [
        {
          label: "Manufacturing Plant Project Report",
          link: "manufacturing-plant-project-report",
          value: getFormattedValue(headerValues.total_mrr_reports),
        },
        {
          label: "Production Cost Report",
          link: "production-cost-report-store",
          value: getFormattedValue(headerValues.total_pcr_reports),
        },
        {
          label: "Price Trends",
          link: "price-trends",
          value: getFormattedValue(headerValues.total_pt_product),
        },
      ],
    },
  ];

  return (
    <>
      <header className={`bg-white ${styles['header']}`}>
        <nav className={styles['navbar']}>
          <div className="left-side-container flex items-center gap-10">
            {/* hamburger menu */}
            <div className="hamburger-menu hidden desk-sm:block ">
              <HamburgerMenu
                navLinks={navLinks}
                onToggle={(open: boolean) => {
                  console.log(open);
                }}
                isUserLoggedIn={isUserLoggedIn}
                redirectUrl={redirectUrl}
              />
            </div>

            {/* <!-- Logo --> */}
            <div className="logo">
              <Link href="/" className="block w-full h-full">
                <Image
                  src="/pr_claight_logo.webp"
                  width={214}
                  height={38}
                  alt="Procurement Resource Logo"
                  priority={true}
                  className="w-full h-full object-contain"
                />
              </Link>
            </div>

            {/* <!-- Navigation Links --> */}
            <ul className={styles['nav-links']}>
              {navLinks.map(({ label, menuItems, href }) => {
                return (
                  <li key={label}>
                    <HoverMenu label={label} href={href} menuItems={menuItems} />
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="right-side-container flex items-center gap-10">
            {/* <!-- Right Side Icons --> */}
            <div className="nav-icons flex items-center gap-4 mob-md:gap-2">
              <a
                href="https://www.linkedin.com/company/procurement-resource-official/"
                className=" p-1 rounded-sm tab-sm:hidden"
                aria-label="LinkedIn"
              >
                <Image
                  src="/in.svg"
                  width={22}
                  height={22}
                  alt="Social Media Icon of linkedin"
                  className=""
                />
              </a>
              <Link
                href="/contact-us"
                className="tab-sm:hidden"
                aria-label="Call Support"
              >
                <Image
                  src="/call.svg"
                  width={22}
                  height={22}
                  alt="Call Support Icon"
                />
              </Link>
              <Link href={"/websearch"} aria-label="Search">
                <Image
                  src="/search.svg"
                  width={22}
                  height={22}
                  alt="Search Icon"
                />
              </Link>
            </div>

            {/* <!-- Login Button --> */}
            <div className="tab-sm:hidden">
              <Link
                href={`/${redirectUrl}`}
                className={`${styles['login-button']} btn btn-login`}
              >
                {isUserLoggedIn ? "Dashboard" : "Login"}
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}

export default PR_Header;
