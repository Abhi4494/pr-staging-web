"use client";

import Link from "next/link";
import Image from "next/image";
import HoverMenu from "./hover_menu";
import HamburgerMenu from "./hamburger_menu";
import { API_COUNTER_TYPE } from "@/types";
import { Category } from "@/interfaces";
import React from "react";
import { useAuthStatus } from "@/hooks/useAuth";
import { getFormattedValue } from "@/utils/helpers";
import styles from "./header.module.css";
// Curated lucide-react icons — one per top-level nav category. Each is shown at the
// start of every dropdown item under that category so users can visually associate the
// dropdown content with its parent nav button.
import {
  Wrench, // Procurement Digital Tools — "tools" metaphor
  Factory, // Industries — industrial / manufacturing metaphor
  Briefcase, // Services — business / professional-services metaphor
  TrendingUp, // Market Insights — markets / trends metaphor
  FileText, // Reports — documents / reports metaphor
} from "lucide-react";

type Props = {
  headerValues: API_COUNTER_TYPE;
  categories: Category[];
};

function PR_Header(props: Props) {
  const { headerValues, categories } = props;

  const isCategoriesEmpty = categories.length === 0;

  const authStatus = useAuthStatus();
  const isUserLoggedIn = authStatus === true;
  const redirectUrl = isUserLoggedIn ? "Dashboard/Index" : "account/login";

  const navLinks = [
    // Each entry includes an `icon` — rendered at the start of every dropdown item under
    // this category. Keeping the icons grouped here (next to their labels) keeps the
    // "what icon belongs to which nav group" decision in one place and easy to audit.
    {
      label: "Procurement Digital Tools",
      icon: Wrench, // tools / utilities metaphor for digital procurement toolkit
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
      icon: Factory, // industrial sectors — factory evokes manufacturing / industry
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
      icon: Briefcase, // business services — briefcase is the conventional signal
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
      icon: TrendingUp, // market data & trends — upward trend line matches "insights"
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
      icon: FileText, // written reports / documents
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
        {/* a11y: distinct landmark name. The mobile drawer also renders a <nav>;
            two unnamed navigation landmarks trip axe "landmark-unique". Naming this
            one "Primary" (and the drawer one "Mobile menu") makes them unique. — 2026-07-13 */}
        <nav aria-label="Primary" className={styles['navbar']}>
          <div className="left-side-container flex items-center gap-8">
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
              <Link href="/" className="block w-full h-full active:scale-95 transition-transform duration-100">
                {/*
                  CLS fix (2026-04-22) — the logo previously caused a sitewide
                  ~41 px header shift at the moment the image finished loading,
                  plus a secondary cross-breakpoint variance because the image
                  was responsive-width.

                  ROOT CAUSE #1 — `h-full` on the image className:
                    `h-full` (= `height: 100%`) overrode the HTML `height`
                    attribute. With no resolved parent height, the browser
                    reserved ~0 px for the image before it loaded, then grew
                    to the natural height once it did → big layout shift.

                  ROOT CAUSE #2 — `w-full` made rendered height a function
                  of viewport width:
                    With `w-full` the image's rendered width = 100% of its
                    parent, and the browser preserved aspect ratio, so
                    rendered height = parent_width × (height/width). That
                    meant the `.logo` container (and therefore the header
                    height) grew/shrank across breakpoints. On viewports
                    < 375 px it compressed below the natural height; on
                    wider mobiles it stretched above it.

                  FIX APPLIED — lock the image to a fixed 256×45 box:
                    className changed from `w-full h-full object-contain` to
                    `h-[45px] w-auto object-contain`:
                      • `h-[45px]` — rendered height is always 45 px.
                      • `w-auto` — width scales to preserve aspect ratio,
                        resolving to 45 × (256/45) = 256 px. Always.
                      • `object-contain` — kept so if a mismatched asset is
                        ever swapped in, it still fits inside the 256×45 box
                        cleanly without distortion.
                    Declared attributes updated to `width={256} height={45}`
                    to match the natural asset, so the SSR-reserved box
                    exactly matches the final rendered box.

                  WHY 45 (NOT 38):
                    On every viewport ≥ 375 px the image naturally rendered
                    at 45 px anyway (natural dimensions). Only on
                    sub-375 px screens did it shrink below that. Locking at
                    45 keeps the common case visually identical to what was
                    shipping before, and eliminates the small-screen
                    variance that was shifting the header.

                  PREVIOUS ATTEMPT (intermediate state kept below for
                  traceability — do not delete per repo rule):
                    We first tried just dropping `h-full` while leaving
                    `w-full` + declared 214×38. That fixed the initial
                    image-load shift on wide mobiles but still let the
                    rendered height scale with viewport width, so narrow
                    viewports (< 375 px) still shifted.

                  OLD DECLARATION:

                    <Image
                      src="/pr_claight_logo.webp"
                      width={214}
                      height={38}
                      alt="Procurement Resource Logo"
                      priority={true}
                      className="w-full h-full object-contain"
                    />

                  INTERMEDIATE DECLARATION (dropped h-full but kept w-full):

                    <Image
                      src="/pr_claight_logo.webp"
                      width={214}
                      height={38}
                      alt="Procurement Resource Logo"
                      priority={true}
                      className="w-full object-contain"
                    />
                */}
                <Image
                  // src="/pr_claight_logo.webp"
                  src="/pr_claight_logo_v2.webp"
                  // width/height match the natural asset — the SSR-reserved
                  // box equals the final rendered box, so the browser does
                  // not have to reflow when the image finishes loading.
                  // 2026-12-04: slimmer header — logo 45px -> 40px (asset is
                  // 1172x212, so 40px tall = 221px wide). Old: 256x45 / h-[45px].
                  width={221}
                  height={40}
                  // Previous declared dimensions — kept commented for the
                  // audit trail. Safe to remove once this fix has been in
                  // production a few releases.
                  // width={214}
                  // height={38}
                  alt="Procurement Resource Logo"
                  priority={true}
                  // `h-[45px] w-auto` locks the rendered box to 256×45 on
                  // every viewport. That removes two CLS sources at once:
                  //   1. the image-load pop from the original `h-full`
                  //   2. the cross-breakpoint variance from `w-full`
                  // `object-contain` kept defensively for future asset swaps.
                  className="h-[40px] w-auto object-contain"
                  // OLD: className="h-[45px] w-auto object-contain"
                />
              </Link>
            </div>

            {/* <!-- Navigation Links --> */}
            <ul className={styles['nav-links']}>
              {/* Old (no per-category icon):
                  navLinks.map(({ label, menuItems, href }) => (
                    <li key={label}>
                      <HoverMenu label={label} href={href} menuItems={menuItems} />
                    </li>
                  )) */}
              {/* New — also passes the category's `icon` down to HoverMenu so each
                  dropdown can render items with a contextual icon instead of a single
                  shared chevron. */}
              {navLinks.map(({ label, menuItems, href, icon }) => {
                return (
                  <li key={label}>
                    <HoverMenu
                      label={label}
                      href={href}
                      icon={icon}
                      menuItems={menuItems}
                    />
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
                className=" p-1 rounded-sm tab-sm:hidden active:scale-90 transition-transform duration-100 inline-block"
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
                className="tab-sm:hidden active:scale-90 transition-transform duration-100 inline-block"
                aria-label="Call Support"
              >
                <Image
                  src="/call.svg"
                  width={22}
                  height={22}
                  alt="Call Support Icon"
                />
              </Link>
              <Link href={"/websearch"} aria-label="Search" className="active:scale-90 transition-transform duration-100 inline-block">
                <Image
                  src="/search.svg"
                  width={22}
                  height={22}
                  alt="Search Icon"
                />
              </Link>
            </div>

            {/* <!-- Login Button --> */}
            {/* invisible (not removed) until login state is known: no Login -> Dashboard flicker, no layout shift */}
            <div
              className="tab-sm:hidden"
              suppressHydrationWarning
              style={{ visibility: authStatus === null ? "hidden" : "visible" }}
            >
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
