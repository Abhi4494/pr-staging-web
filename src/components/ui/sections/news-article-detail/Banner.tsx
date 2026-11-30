import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { useNewsArticleProps } from "./NewsArticleDetailContainer";
// Author Module (2026-08-27 — news banner pass): same "Written By" byline
// pill the RD-page + blog banners render directly under their breadcrumbs.
// This banner is hand-rolled (not CustomBanner), so it's placed manually
// right after the <BreadCrumbs> block below.
import WrittenBySection from "../../common/WrittenBySection";

// Same asset prod's `.news-banner-main` used.
const BANNER_IMAGE = "/news-article/main.webp";

const Banner = () => {
  const { BreadCrumb: breadCrumb, authors } = useNewsArticleProps();

  return (
    <div className="h-auto xl:h-58 lg:h-55 md:h-52">
      {/* MOBILE-BANNER-BG LCP FIX (2026-07-06, ported from the v2 sandbox
          NewsBanner). The news article page had TWO large mobile LCP candidates —
          the article hero AND this full-width banner backdrop (prod's
          `.news-banner-main` = `background-image: url(/news-article/main.webp)`) —
          so the "winning" LCP element flip-flopped run-to-run and the banner image
          cost Slow-4G bytes. Fix: drop the banner image on MOBILE (CSS gradient),
          keep it on md+ (desktop already passes CWV → visually unchanged).

          `.news-banner-main` lives in an UNLAYERED stylesheet (new-style.css) with a
          plain `background-image`, so a responsive Tailwind utility can't reliably
          out-cascade it. Instead we DROP the class and paint the backdrop with two
          sibling layers behind the content.

          `isolate` (isolation:isolate) is REQUIRED here (unlike the blog banner): it
          makes this <section> its own stacking context so the `-z-10` backdrop layers
          stay CONTAINED. Without it the `-z-10` layers escape into the PARENT context
          and paint BELOW the news page wrapper's opaque `bg-gray-1` block background,
          which then covers the gradient/image entirely → banner renders blank. (The
          blog banner avoids this only because its page wrapper is transparent.) */}
      {/* OLD (single `.news-banner-main` CSS bg on the section — same image on
          mobile+desktop). Kept for one-token rollback:
      <section className="news-banner-main bg-top-center bg-cover bg-no-repeat stn-pad-x py-[25px] md:py-[40px] space-y-4 text-white md:min-h-[412px] md:absolute w-full">
      */}
      <section className="relative isolate overflow-hidden stn-pad-x py-[25px] md:py-[40px] space-y-4 text-white md:min-h-[412px] md:absolute w-full">
        {/* MOBILE backdrop — gradient only (md:hidden). No image byte on mobile.
            `mb-0` (2026-07-06 bugfix): the section carries `space-y-4`, which in
            Tailwind emits `margin-bottom:1rem` on every non-last child. That margin
            applies to THIS absolute `inset-0` layer too and, because the layer is
            positioned with bottom:0, the 1rem margin-bottom pulls its bottom edge UP
            16px — so the gradient stopped 16px short of the section's bottom padding
            (visible as a pale strip under the banner on mobile). `mb-0` zeroes it so
            the layer fills the full padded box. (Old prod painted the bg via a CSS
            background-image on the <section> itself, which space-y can't shrink —
            that's why prod looked full and this regressed.) */}
        <div
          aria-hidden
          className="md:hidden absolute inset-0 -z-10 mb-0"
          style={{
            background:
              "var(--PR-gradient, linear-gradient(90deg, rgba(120, 71, 220, 0.00) -5.62%, #5526B7 126.61%), #000)",
          }}
        />
        {/* md+ backdrop — the original news banner image as a CSS background.
            display:none on mobile ⇒ never downloaded there; on md+ it renders and
            loads EAGERLY during paint (above-the-fold banner, not lazy).
            `mb-0` for the SAME space-y-4 reason as the gradient above — without it
            the desktop image layer is also shrunk 16px at the bottom. */}
        <div
          aria-hidden
          className="hidden md:block absolute inset-0 -z-10 bg-top-center bg-cover bg-no-repeat mb-0"
          style={{ backgroundImage: `url(${BANNER_IMAGE})` }}
        />
        <div>
          {/* 2026-07-06 — heading left-aligned on ALL breakpoints per user.
              Was `items-center` + `text-center md:text-left`, which centred the
              H1 on mobile (flex-col cross-axis = horizontal). Now `items-start`
              on mobile (md keeps `items-center` for vertical centring in the
              row) + `text-left`, so "News and Articles" hugs the left edge on
              every screen, matching the breadcrumb below it. */}
          <div className="mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
            {/* <h1 className="stn-h1 text-left">
              News and Articles
            </h1> */}
            <div className="stn-h1 text-left font-heading">
              News and Articles
            </div>

            {false && <div className="flex justify-center md:justify-start rounded-xl p-1 bg-black/10">
              <input
                id={"news-and-articles-input"}
                name={"news-and-articles"}
                type="text"
                placeholder="Search for Headlines"
                className="w-full px-4 py-3 rounded-l-lg text-base text-white placeholder-white focus:outline-none"
              />
              <button className="bg-white/20 px-4 md:px-8 py-3 mt-3 md:mt-0 rounded-xl text-white font-medium hover:bg-white hover:text-purple-1 transition-all">
                Search
              </button>
            </div>}
          </div>

          <div className="mt-4">
            {/* BreadCrumbs Component */}
            <BreadCrumbs className="py-2">
              <BreadCrumb href={"/"} name="Home" />
              <BreadCrumb
                href={"/news-and-articles"}
                name="News and Articles"
              />
              <BreadCrumb name={breadCrumb} isCurrent={true} />
            </BreadCrumbs>
            {/* Renders directly below the breadcrumb trail, same slot RD-page
                + blog banners use. Null/empty authors → WrittenBySection
                returns null, so the banner looks exactly as before. */}
            <WrittenBySection authors={authors} className="mt-2" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banner;
