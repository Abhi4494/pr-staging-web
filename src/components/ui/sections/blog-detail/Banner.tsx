import Banner from "../../common/CustomBanner";
// Author Module (2026-08-27 — blog banner pass): same "Written By" byline
// pill the RD-page banners render directly under their breadcrumbs (via
// CustomBanner's `leftExtra` slot — see MCRReportsContainerPage.tsx). Blog's
// banner already wraps the same shared <Banner/>, so this is the identical
// wiring, just fed the blog's own `authors` array instead of a report's.
import WrittenBySection from "../../common/WrittenBySection";
import type { Author } from "@/lib/author/api";

type Props = {
  image?: string;
  breadcrumb?: string;
  h1Text?: string;
  // Already-filtered (hasPublicProfile) authors from the blog page's data
  // boundary. Nullable — WrittenBySection renders nothing when empty, so a
  // blog post with no qualifying author looks exactly as before.
  authors?: Author[] | null;
};

function BlogDetailBanner({ image, breadcrumb = "", authors }: Props) {
  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Blogs", href: "/blogs", isCurrent: false },
    { name: breadcrumb, isCurrent: true },
  ];

  return (
    <div className="h-auto xl:h-46 md:h-44">
      {/* MOBILE-BANNER-BG LCP FIX (2026-07-06, ported from the v2 sandbox
          BlogBanner). The blog detail page had TWO large mobile LCP candidates —
          this full-width banner backdrop AND the article hero — so the "winning"
          LCP element flip-flopped run-to-run and the banner image cost Slow-4G
          bytes. Fix: drop the banner image on MOBILE (CSS gradient instead), keep
          it on md+ (desktop already passes CWV → visually unchanged). Mobile LCP
          becomes deterministic (the hero) + zero banner-image bytes on mobile.

          WHY A LAYERED FORK (not the old inline-style bg): an inline
          `style={{ backgroundImage }}` can't be media-queried away for mobile
          (inline always wins). And `pr-gradient-1` lives in an UNLAYERED stylesheet
          (sections/style.css) using a `background:` shorthand, so it out-cascades a
          layered Tailwind background-image arbitrary-value utility (md, bg, url(...)) → the gradient would keep winning
          even at md+. So the backdrop is painted with two dedicated sibling layers
          behind the content instead. */}
      {/* OLD (single inline-style bg on the section — same image on mobile+desktop;
          pr-gradient-1 only as the no-image fallback). Kept for one-token rollback:
      <Banner
        sectionClassName={`${
          !image && "pr-gradient-1"
        } bg-center bg-cover bg-no-repeat md:min-h-[412px] text-white md:absolute w-full`}
        style={{
          backgroundImage: `url(${image})`,
        }}
        containerClassName="py-[25px] md:pb-0"
        defaultPadding={false}
        h1text="Blogs"
        headClassName="mb-0"
        breadcrumbsList={breadcrumbs}
      >
        {/*<h2 className="text-lg md:text-2xl mt-5 md:mt-13 mb-6 font-semibold capitalize">
          //  The Impact of Efficient Market Research on Business Growth
          {h1Text}
        </h2>*}
      </Banner>
      */}
      <Banner
        // Section made transparent + positioned: `relative` (mobile) / `md:absolute`
        // (md+) give the negative-z backdrop layers a containing block; `overflow-
        // hidden` clips the md+ fill image. Inline bg + pr-gradient-1 removed from the
        // section itself — the backdrop is now the two child layers below.
        sectionClassName="relative overflow-hidden bg-center bg-cover bg-no-repeat md:min-h-[412px] text-white md:absolute w-full"
        containerClassName="py-[25px] md:pb-0"
        defaultPadding={false}
        // h1text="Blogs"
        divText="Blogs"
        divClassName="stn-h1 font-heading mb-0"
        showHeadingSkeleton={false}
        // headClassName="mb-0"
        breadcrumbsList={breadcrumbs}
        // Renders directly under the breadcrumb trail inside CustomBanner's
        // left column (same slot the RD-page banners use). Null/empty
        // authors → WrittenBySection returns null, so the banner looks
        // exactly as before.
        leftExtra={<WrittenBySection authors={authors} />}
      >
        {/* MOBILE backdrop — gradient only. `md:hidden` when an image exists so the
            image layer owns md+; if NO image is supplied, drop `md:hidden` so the
            gradient backs ALL viewports (preserves the old `!image && pr-gradient-1`
            fallback). No image byte is fetched on mobile either way. */}
        <div
          aria-hidden
          className={`${image ? "md:hidden " : ""}absolute inset-0 -z-10 pr-gradient-1`}
        />
        {/* md+ backdrop — the original banner image as a CSS background (loads
            EAGERLY during paint, NOT lazy — it's above the fold). display:none on
            mobile ⇒ the background is never downloaded there. Rendered only when an
            image is supplied (matches prod, which showed the gradient when none). */}
        {image && (
          <div
            aria-hidden
            className="hidden md:block absolute inset-0 -z-10 bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url(${image})` }}
          />
        )}
        {/*<h2 className="text-lg md:text-2xl mt-5 md:mt-13 mb-6 font-semibold capitalize">
          //  The Impact of Efficient Market Research on Business Growth
          {h1Text}
        </h2>*/}
      </Banner>
    </div>
  );
}

export default BlogDetailBanner;
// h-auto xl:h-54 lg:h-50 md:h-56 old classes
