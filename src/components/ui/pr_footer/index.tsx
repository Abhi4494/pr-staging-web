"use client";

import { Category } from "@/interfaces";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { handleNotify } from "@/utils/helpers";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import LinkPendingIndicator from "@/components/ui/common/LinkPendingIndicator";
// import { useState } from "react";

interface Props {
  categories: Category[];
}

function PR_Footer(props: Props) {
  //   const [display, setDisplay] = useState();
  const [openAccr, setOpenAccr] = useState(0);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const { categories } = props;

  const isCategoriesEmpty = categories.length === 0;

  const footerLinks = [
    {
      id: 1,
      header: "Industries",
      viewAllLink: "industries",
      links: isCategoriesEmpty
        ? []
        : categories.slice(0, 4).map((category) => {
            return {
              linkText: category.CategoryName,
              link: `industries/${category.Url}`,
            };
          }),
      // links: [
      //   {
      //     linkText: "Agriculture, Farming and Commodity",
      //     link: "#",
      //   },
      //   {
      //     linkText: "Chemicals",
      //     link: "#",
      //   },
      //   {
      //     linkText: "Energy, Metals and Minerals",
      //     link: "#",
      //   },
      //   {
      //     linkText: "Food and Beverages",
      //     link: "#",
      //   },
      // ],
    },
    {
      id: 2,
      header: "Services",
      viewAllLink: "service",
      links: [
        {
          // linkText: "Market Intelligence",
          // link: "#",
          linkText: "Category Compass",
          link: "category-compass",
        },
        {
          // linkText: "Supply Chain Intelligence",
          // link: "#",
          linkText: "Commodity Compass",
          link: "commodity-compass",
        },
        {
          // linkText: "Procurement Analytics",
          // link: "#",
          linkText: "Supplier Compass",
          link: "supplier-compass",
        },
        {
          // linkText: "Category Insights",
          // link: "#",
          linkText: "Data Analytics & Automation",
          link: "data-analytics-automation",
        },
        {
          // linkText: "Category Insights",
          // link: "#",
          linkText: "Digital Solutions",
          link: "digital-solutions",
        },
      ],
    },
    {
      id: 3,
      header: "Useful Links",
      viewAllLink: "",
      links: [
        // {
        //   linkText: "Testimonial",
        //   link: "#",
        // },
        // {
        //   linkText: "Press Releases",
        //   link: "pressreleases",
        // },
        {
          linkText: "About Us",
          link: "about-us",
        },
        {
          linkText: "Careers",
          link: "careers",
        },
        // {
        //   linkText: "Who We Are",
        //   link: "#",
        // },
        {
          linkText: "Term Of Use",
          link: "term-and-condition",
        },
        {
          linkText: "Contact Us",
          link: "contact-us",
        },
      ],
    },
    {
      id: 4,
      header: "Solutions",
      viewAllLink: "",
      links: [
        // {
        //   linkText: "How We Work",
        //   link: "#",
        // },
        // {
        //   linkText: "Tail Spend Management",
        //   link: "#",
        // },
        // {
        //   linkText: "Full Time Engagement",
        //   link: "#",
        // },
        // {
        //   linkText: "Custom Research",
        //   link: "#",
        // },
        {
          linkText: "Subscriptions",
          link: "priceindex/subscription",
        },

        {
          linkText: "Resource Center",
          link: "resource-center",
        },

        {
          linkText: "Return/Refund Policy",
          link: "return-policy",
        },
      ],
    },
  ];

  function mobAccr(e: React.MouseEvent<HTMLButtonElement>, id: number) {
    e.preventDefault();
    setOpenAccr((prev) => (prev === id ? 0 : id));
  }

  async function handleEmailSubmission() {
    setLoading(true);
    try {
      const response = await fetchQuickFormAPI("footernewsletter", { email });
      if (response.statusCode === 200) {
        // alert("Subscribed successfully!");
        handleNotify({ type: "success", message: "Subscribed successfully!" });
      } else {
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Some Error Occured!!! Try Again Later.";
      // alert(message);
      handleNotify({ type: "error", message });
    } finally {
      setLoading(false);
    }
  }

  const showviewAllLink = (header: string) => {
    const links = ["Solutions", "Useful Links"];
    return !links.includes(header);
  };

  return (
    <footer className="main-footer">
      <div className="footer-form">
        <div className="form-wrapper">
          <div className="content-area">
            <p className="uppercase">Newsletter</p>
            <p>
              Get Latest News About Procurement Resource Subscribe for News
            </p>
          </div>
          <div className="form-area">
            <div>
              <div>
                <input
                  type="email"
                  placeholder="Enter Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required={true}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-2 px-4 ${
                    loading ? "animate-pulse" : ""
                  } bg-blue-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400`}
                  onClick={handleEmailSubmission}
                >
                  {loading ? "Submitting..." : "Subscribe"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-links-container">
        <p className="footer-links-header font-heading">Procurement</p>
        <div className="links-wrapper">
          {footerLinks.map(({ id, header, viewAllLink, links }, idx) => {
            const isLinksEmpty = links.length === 0;
            return (
              <div
                key={idx}
                className={`flex  ${idx !== 0 ? "lg:justify-center" : ""}`}
              >
                <div className={`${header}-links w-full lg:w-fit`}>
                  <p className={`link-header link-header-${id} mb-4`}>
                    {header}
                  </p>
                  <button
                    className="link-accr-btn active:scale-[0.98] active:opacity-75 transition-all duration-100"
                    onClick={(e) => mobAccr(e, id)}
                  >
                    <span
                      className={` link-btn-${id} ${
                        openAccr === id ? "mb-2" : ""
                      }`}
                    >
                      {header}
                    </span>
                    {openAccr !== id ? <Plus /> : <Minus />}
                  </button>
                  <ul
                    className={`link-list link-list-${id} ${
                      openAccr === id ? "open" : "close"
                    }`}
                  >
                    {isLinksEmpty ? (
                      <></>
                    ) : (
                      links.map(({ linkText, link }, linkIdx) => (
                        <li key={linkIdx}>
                          <Link
                            href={`/${link}`}
                            onClick={(e) => link === "#" && e.preventDefault()}
                            className="relative inline-block active:scale-[0.97] transition-transform duration-100"
                          >
                            {linkText}
                            <LinkPendingIndicator />
                          </Link>
                        </li>
                      ))
                    )}
                    {showviewAllLink(header) && (
                      <li className="view-all-btn ">
                        {/* a11y: every footer column renders a link whose visible text is
                            just "View All" but points to a different destination. That trips
                            axe/Lighthouse "identical-links-same-purpose". Give each a distinct
                            accessible name derived from its column header (e.g. "View all
                            Industries", "View all Services") so no two same-named links diverge
                            in purpose — visible text stays "View All". — 2026-07-13 */}
                        <Link
                          href={`/${viewAllLink}/`}
                          aria-label={`View all ${header}`}
                          className="relative inline-block active:scale-[0.97] transition-transform duration-100"
                        >
                          View All
                          <LinkPendingIndicator />
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="footer-copyright">
        <div className="">
          Copyright © {new Date().getFullYear()} Procurement Resource. All rights reserved.
        </div>
        <ul className="flex gap-3">
          <li>
            <a href={"https://twitter.com/procurementres"} className="inline-block active:scale-90 transition-transform duration-100">
              <Image
                src={"/blog-detail/twitter-logo-2.webp"}
                width={25}
                height={25}
                alt="Social Media icon Twitter i.e X"
              />
            </a>
          </li>
          <li>
            <a href={"https://www.instagram.com/procurementresource/"} className="inline-block active:scale-90 transition-transform duration-100">
              <Image
                src={"/insta.svg"}
                width={25}
                height={25}
                alt="Social Media icon instagram i.e insta"
              />
            </a>
          </li>
          <li>
            <a href={"https://www.linkedin.com/company/procurement-resource-official/"} className="inline-block active:scale-90 transition-transform duration-100">
              <Image
                src={"/in.svg"}
                width={25}
                height={25}
                alt="Social Media icon linkedin i.e in"
              />
            </a>
          </li>
          <li>
            <Link href={"https://www.facebook.com/procurementresourceofficial"} className="inline-block active:scale-90 transition-transform duration-100">
              <Image
                src={"/fb.svg"}
                width={25}
                height={25}
                alt="Social Media icon facebook i.e fb"
              />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default PR_Footer;
