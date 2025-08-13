"use client";

import Link from "next/link";
import Image from "next/image";
import HoverMenu from "./hover_menu";
import HamburgerMenu from "./hamburger_menu";

function PR_Header() {
  //   console.log("PR_Header styles", styles.valueOf());
  const navLinks = [
    {
      label: "Procurement Digital Tools",
      menuItems: [
        {
          label: "Plant Project Report",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Dashboard & Subscription",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Prefeasibility Reports",
          // link: "/procurement-digital-tools",
          link: "pcr",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Price Trends",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
      ],
    },
    {
      label: "Industries",
      menuItems: [
        {
          label: "Agriculture, Farming and Commodity",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Chemicals",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Machinery, Electronics and Durables",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Energy Metals and Minerals",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Packaging",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Flavors and Fragnances",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Food and Beverages",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Operating Costs, Logistics and Utilities",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Healthcare",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
      ],
    },
    {
      label: "Services",
      menuItems: [
        {
          label: "Market Intelligence",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Category Insights",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Procurement Analytics",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Supply Chain Intelligence",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
      ],
    },
    {
      label: "Market Insights",
      menuItems: [
        {
          label: "Blogs",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "News & Articles",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "FAQs",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
        {
          label: "Discussion Forum",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
      ],
    },
    {
      label: "Solutions",
      menuItems: [
        {
          label: "Plant Project Report",
          link: "/procurement-digital-tools",
          onClick: function (e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
            e.preventDefault();
            console.log("clicked");
          },
        },
      ],
    },
  ];
  return (
    <>
      <header className="bg-white">
        <nav className="navbar">
          <div className="left-side-container flex items-center gap-10">
            {/* hamburger menu */}
            <div className="hamburger-menu hidden desk-sm:block ">
              <HamburgerMenu
                onToggle={(open: boolean) => {
                  console.log(open);
                }}
              />
            </div>

            {/* <!-- Logo --> */}
            <div className="logo mob-md:scale-80">
              <Link href="/">
                <Image
                  src="/PR-Logo.svg"
                  width={123}
                  height={43}
                  alt="Procurement Resource Logo"
                  className="pr-logo"
                />
              </Link>
            </div>

            {/* <!-- Navigation Links --> */}
            <ul className="nav-links">
              {navLinks.map(({ label, menuItems }) => {
                return (
                  <li key={label}>
                    <HoverMenu label={label} menuItems={menuItems} />
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="right-side-container flex items-center gap-10">
            {/* <!-- Right Side Icons --> */}
            <div className="nav-icons flex items-center gap-4 mob-md:gap-2">
              <a
                href="https://www.linkedin.com/company/procurement-resource-official"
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
              <a className="tab-sm:hidden" aria-label="Call Support">
                <Image
                  src="/call.svg"
                  width={22}
                  height={22}
                  alt="Call Support Icon"
                />
              </a>
              <button className="language-selector flex">
                <label htmlFor="language" className="visually-hidden">
                  <Image
                    src={"/globe.svg"}
                    width={22}
                    height={22}
                    alt="Globe Icon for Language Selection"
                  />
                </label>
                <select id="language" name="language" className="text-black-2">
                  <option value="en">EN</option>
                </select>
              </button>
              <button aria-label="Search">
                <Image
                  src="/search.svg"
                  width={22}
                  height={22}
                  alt="Search Icon"
                />
              </button>
            </div>

            {/* <!-- Login Button --> */}
            <div className="login-button tab-sm:hidden">
              <Link href="/login" className="btn btn-login">
                Login
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}

export default PR_Header;

{
  /* <a href="/procurement-tools">Procurement Digital Tools</a> */
}
{
  /* <li>

  <HoverMenu
    label={"Procurement Digital Tools"}
    menuItems={[
      {
        label: "wdks",
        link: "/procurement-tools",
        onClick: function () {
          console.log("click");
        },
      },
    ]}
  />
</li> */
}
{
  /* <li>
  <a href="/industries">Industries</a>
</li> */
}
{
  /* <li>
  <a href="/services">Services</a>
</li> */
}
{
  /* <li>
  <a href="/market-insights">Market Insights</a>
</li> */
}
{
  /* <li>
  <a href="/solutions">Solutions</a>
</li> */
}
