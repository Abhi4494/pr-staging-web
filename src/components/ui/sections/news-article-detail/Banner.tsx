import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { useNewsArticleProps } from "./NewsArticleDetailContainer";

const Banner = () => {
  const { BreadCrumb: breadCrumb } = useNewsArticleProps();

  // console.log(ArticleType, "context")
// mob-xs:h-70
  return (
    <div className="h-auto xl:h-54 lg:h-50 md:h-60">
      <section className="news-banner-main bg-top-center bg-cover bg-no-repeat stn-pad-x py-[25px] md:py-[40px] space-y-4 text-white min-h-[280px] md:min-h-[412px] md:absolute w-full">
        <div>
          <div className="mx-auto flex flex-col md:flex-row justify-between items-center">
            <h1 className="stn-h1 text-center md:text-left">
              News and Articles
            </h1>

            <div className="flex w-full justify-center md:justify-start rounded-xl flex-wrap p-1 max-w-lg bg-black/10">
              <input
                type="text"
                placeholder="Search for Headlines"
                className="flex-grow px-4 py-3 rounded-l-lg text-base text-white placeholder-white focus:outline-none"
              />
              <button className="bg-white/20 px-8 py-3 mt-3 md:mt-0 rounded-xl text-white font-medium hover:bg-white hover:text-purple-1 transition-all">
                Search
              </button>
            </div>
          </div>

          <div>
            {/* BreadCrumbs Component */}
            <BreadCrumbs className="py-2">
              <BreadCrumb href={"/"} name="Home" />
              <BreadCrumb href={"/news-and-articles"} name="News and Articles" />
              <BreadCrumb name={breadCrumb} isCurrent={true} />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banner;
