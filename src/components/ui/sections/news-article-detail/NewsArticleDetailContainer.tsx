"use client";
import Banner from "@/components/ui/sections/news-article-detail/Banner";
import React from "react";
import Icon from "@/components/svgs";
import Btn from "../../common/Btn";
import Tags from "@/components/ui/sections/news-article-detail/Tags";
import RecentArticles from "@/components/ui/sections/news-article-detail/RecentArticles";
import { Clock } from "lucide-react";
import ContactUs from "@/components/ui/sections/blog-detail/ContactUs";
import { CheckCircle } from "lucide-react";
import RelatedArticle from "@/components/ui/sections/news-article-detail/RelatedArticle";
import { features } from "./NewsArticleStaticData";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import { Article, HashTagList } from "@/interfaces";
import ImageComp from "../../common/defaults/ImageComp";
import { handlePrint, handleShare, wrapTagWithContainer } from "@/utils/helpers";
// see note 1
import AuthorsSection from "../../common/AuthorsSection";
import type { Author } from "@/lib/author/api";

// see note 2
type Props = Article & { tags: HashTagList[]; authors?: Author[] | null };

const FeaturesList = () => (
  <div className="p-4 border border-gray-4 rounded bg-white flex ">
    <ul className="space-y-4 main-lora flex flex-col justify-around h-full">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-start">
          <CheckCircle className="text-purple-1 w-4 h-5 flex-shrink-0 mt-1 mr-3" />
          <span className="text-base text-black-2">{feature}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const [NewsArticlePropsProvider, useNewsArticleProps] =
  createPropsContext<Props>();

function NewsArticleDetailContainer(props: Props) {
  
  const descriptionWithTableContainer = wrapTagWithContainer(
    (!!props.Description ? props.Description : "") as string,
    "table"
  );

  return (
    <>
      <NewsArticlePropsProvider {...props}>
        <div>
          <div className="relative bg-gray-1">
            <Banner />
            <div className="stn-pad-x w-full relative z-11 max-md:mt-[25px]">
              {/* <h2 className="text-black-1 text-xl md:text-2xl md:text-white mb-4 font-medium xl:pr-4">
                {props.Title}
              </h2> */}
              <h1 className="text-black-1 text-xl md:text-2xl md:text-white mb-4 font-medium xl:pr-4">
                {props.Title}
              </h1>
              <section className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full ">
                {/* see note 3 */}
                <div className="col-span-full xl:col-span-8 lg:col-span-8 w-full">
                <div className="sticky top-0 space-y-4 shadow-[0px_8px_24px_rgba(149,157,165,0.2)] rounded bg-white p-3">
                  <div className="position relative overflow-hidden">
                    {/* see note 4 */}
                    <ImageComp
                      src={props.BannerImage}
                      width={500}
                      height={500}
                      alt="Blog Detail Image"
                      priority
                      fetchPriority="high"
                      sizes="(min-width: 1024px) 66vw, 100vw"
                      className="w-full h-auto object-cover rounded"
                      defaultClassName="w-full h-full max-h-[300px]"
                      defaultImageClassName="w-full h-full object-cover"
                      />
                    <div className="flex absolute top-2 left-2 items-center gap-2 bg-black/50 p-2 rounded-lg">
                      <Clock className="w-4 h-4 text-white" />
                      <span className="block text-white text-sm">
                        {/* see note 5 */}
                        {props?.ModifiedDate || props?.PublishedDate}
                      </span>
                    </div>
                  </div>
                  <div className="flex mob-sm:flex-col sm:flex-row justify-between items-center">
                    <div className="flex flex-col md:flex-row gap-3">
                      {props.AddedBy && <span className="text-black-2 flex items-center truncate">
                        &tilde; {props.AddedBy}
                      </span>}
                    </div>
                    <div className="flex md:flex-row justify-between gap-4 md:divide-x divide-gray-5 text-black-1">
                      <Btn onClick={handleShare} pressScale={0.97} className="flex items-center gap-1 pr-4 text-black-2">
                        <Icon name="share" />
                        Share
                      </Btn>
                      <Btn onClick={handlePrint} pressScale={0.97} className="flex items-center gap-1 text-black-2 ">
                        <Icon name="print" />
                        Print
                      </Btn>
                    </div>
                  </div>
                  <div className="article-description">
                    <div
                      className="space-y-4 [&>p]:text-black-2 [&>strong]:font-medium [&>a]:text-blue-1"
                      dangerouslySetInnerHTML={{
                        __html:
                        descriptionWithTableContainer || props.Description,
                      }}
                      />
                  </div>
                  {/* see note 6 */}
                  <AuthorsSection
                    authors={props.authors}
                    className="bg-transparent! py-0!"
                    // see note 7
                    gridClassName="grid grid-cols-1 min-[1500px]:grid-cols-2 gap-6"
                  />
                </div>
                </div>
                <div className="col-span-full xl:col-span-4 lg:col-span-4">
                  <div className="sticky top-0 space-y-4">
                    { <RecentArticles />}
                    {props.tags && props.tags.length !== 0 && <Tags />}
                    <FeaturesList />
                    <ContactUs title={props.Title} type="article" />
                  </div>
                </div>
              </section>
              {false && (
                <section className="mt-[25px] md:mt-[50px] grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FeaturesList />
                  <ContactUs title={props.Title} type="article" />
                </section>
              )}
            </div>
            <RelatedArticle />
          </div>
        </div>
      </NewsArticlePropsProvider>
    </>
  );
}

export default NewsArticleDetailContainer;

/* NOTES

[1] `AuthorsSection` import (line 17) — Author Module (2026-06-19, News &
Articles pass). Renders the "About the Author" card from the already-filtered
authors array (the page applied `hasPublicProfile` once at the data
boundary). It's a shared component (no "use client"), so it renders fine
inside this client tree. Null/empty `authors` → it returns null, so no
orphan card.

[2] `Props` (line 21) — `authors` is threaded in from the server page (see
`src/app/(site)/(public)/news-and-articles/[slug]/page.tsx`). Optional +
nullable so any other caller of this container stays valid without passing it.

[3] Left/right column split (2026-09-09): the left column's outer div is now
a plain grid cell — no bg/shadow/padding — so it participates in the grid's
default `align-items: stretch` and matches the sidebar's height when the
sidebar (right column) is taller than the article. The card styling
(`shadow`, `rounded`, `bg-white`, `p-3`) moved onto a new INNER
`sticky top-0` wrapper, mirroring the sidebar's own `sticky top-0` wrapper.
Previously the card styling sat directly on the stretched outer div, so a
short article + tall sidebar left a large blank white card at the bottom of
the article column. With the split: normal case (article taller) — sticky is
a no-op, unchanged from before; short-article case — the card scrolls then
pins at the top instead of stretching into blank space.

[4] Article hero `<ImageComp>` — MOBILE LCP FIX (2026-07-30). TWO defects vs
the blog hero: (1) it had NO `priority`, so next/image defaulted to
loading="lazy" and the LCP image was NEVER preloaded (discovered late = slow
LCP — the biggest reason news is the worst cluster at 3.4s); (2) no `sizes`,
so a density-srcset over-fetch. `priority` fires the preload — the main LCP
win here (lazy → eager). `sizes` flips next/image to a WIDTH-based srcset;
this hero sits in the same `lg:col-span-8` of a 12-col grid as blog → 100vw
on mobile, ~66vw at lg+. NOTE: still wrapped in the client `ImageComp` inside
a "use client" container, so per the blog LCP-Fix-3 finding the <img> may not
receive the fetchpriority/loading=eager ATTRIBUTES even though the preload
link DOES fire; server-rendering the hero (Lever-B style, as PriceTrendBanner
did for resource-center) is the deeper follow-up. Per-CWV: mobile LCP win
(preloaded + right-sized); CLS neutral (same width/height/aspect).
Old/preserved: `src` used to read `DUMMYARTICLEDETAIL.mainImage` before
switching to the real `props.BannerImage`.

[5] Modified-date badge (in the hero, beside the clock icon) — 2026-08-26,
shows the last-modified date instead of the original publish date (user
spec; there is no "Published"/"Updated" label beside the clock icon, so
either value reads correctly). Both fields arrive PRE-FORMATTED from the API
(e.g. "Aug 18, 2026"), so they are printed verbatim — no `new Date()` parsing
here, hence no way to render "Invalid Date". GUARDED (2026-08-26):
`ModifiedDate` is OPTIONAL on the `Article` interface. Every article the live
API returns today carries it (verified on 2026-08-26), but if one ever comes
back without it the badge would render as a bare clock icon with no text —
so fall back to `PublishedDate`, the pre-2026-08-26 value. Old/preserved:
`{props.PublishedDate}` / `{props?.ModifiedDate}` rendered separately before
being combined into the `||` fallback above.

[6] "About the Author" card (above `<AuthorsSection>`) — Author Module
(2026-06-19), placed directly under the article body inside the left content
column (user spec: card only, below content, left column). `bg-transparent!
py-0!` neutralises AuthorsSection's single-author default `bg-gray-1 py-10`
so the card sits flush inside this white content card (the column's own
`space-y-4` provides the gap). Returns null when `authors` is null/empty →
no orphan card, no CLS, byline `~ AddedBy` above stays untouched.

[7] `gridClassName` (on `<AuthorsSection>`) — this block lives in the narrow
left `col-span-8` column, so keep the 2 cards stacked (single column) until
1500px — below that they were cramped (news UI feedback 2026-06-19). RD
pages keep the default `lg` breakpoint.

Scaffolding placeholders, preserved rather than deleted (harmless, no
rollback value expected but kept per repo rule):
  {/* Sep 15, 2024 *\/} (example date text, next to note 5's badge)
  {/* <span className="block text-black-2"> ~ Mansi Jain</span> *\/} (example
    byline, above note 6's AddedBy span)
  {/* <h2 className="text-black-1 text-xl md:text-2xl mb-4 font-medium
    xl:pr-4">{props.Title}</h2> *\/} (duplicate title, above the description —
    the real <h2> already renders once at the top of the page)
  // const leftSectionRef
  // const { articlesList } = props;
  // const isRecentNewsAvailable = articlesList && articlesList.length > 0;

*/