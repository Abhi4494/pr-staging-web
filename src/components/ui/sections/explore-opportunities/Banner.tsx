import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { Search, ArrowRight } from "lucide-react";
import { useSearch } from "../../common/new_context_providers/SearchContext";
import Btn from "../../common/Btn";

type Props = {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  h1Text?: string;
  breadCrumb?: string;
};

const Banner = (props: Props) => {
  const { searchTerm, handleEventSearchChange } = useSearch();

  return (
    <section className="mb-0 relative">
      <div className="eo-banner-main bg-top-center bg-cover  bg-no-repeat">
        <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
          <div>
            <h1 className="stn-h1">
              {props.h1Text || "Explore Opportunities"}
            </h1>
            {/* <p className="max-w-2xl leading-7 my-3 md:my-4">
                            Join us to unlock opportunities&#33; Start or advance your career with our team&#39;s support, resources, and guidance. Make an impact and let&#39;s grow together&#33;

                        </p> */}
          </div>
          <div>
            <BreadCrumbs className="py-2">
              <BreadCrumb href={"/"} name="Home" />
              <BreadCrumb href={"/careers"} name={props.breadCrumb || "Career"} />
              <BreadCrumb name="Explore Opportunities" isCurrent={true} />
            </BreadCrumbs>
          </div>
        </div>
      </div>
      <div className="absolute xl:p-0 md:p-6 p-6 left-1/2 bottom-2.5 -translate-x-1/2 text-center xl:max-w-6xl w-full">
        {/* Gradient Section */}
        <div className="rounded-t-2xl eo-search px-4  py-6  flex flex-col items-center">
          <h2 className="text-white text-lg main-inter md:text-4xl font-medium text-center mb-4">
            Let Us Find The Right Opportunity For You
          </h2>
          <p className="text-white text-base font-normal leading-relaxed text-center mb-0">
            Discover the perfect role tailored to your skills and ambitions
          </p>
        </div>
        {/* Search Section */}
        <div className="bg-[#0d0436] w-full px-2 sm:px-8 py-6  flex flex-col items-center">
          <form
            className="w-full  flex flex-col md:flex-row items-stretch gap-4"
            onSubmit={props.handleSubmit}
          >
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black-1">
                <Search size={18} />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={handleEventSearchChange}
                placeholder="Type Here"
                className="pl-11 pr-4 py-3 w-full rounded-md outline-none bg-white text-black-1 focus:ring-2 focus:ring-purple-1 text-base shadow transition-all"
              />
            </div>
            <Btn
              type="submit"
              pressScale={0.97}
              className="bg-purple-1 hover:bg-purple-2 transition-colors text-white text-base font-normal rounded-md px-7 py-3 flex items-center justify-center gap-2 shadow"
            >
              Search Jobs
              <span>
                <ArrowRight size={19} />
              </span>
            </Btn>
          </form>
        </div>
      </div>
      <div className="opportunities-strip  bg-gray-1 py-12"></div>
    </section>
  );
};

export default Banner;
