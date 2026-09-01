"use client";
import React, { useEffect, useState } from "react";
// import Image from "next/image";
import { ChevronDown, CalendarDays } from "lucide-react";
import Btn from "../../common/Btn";
// import NewsList from "../news-article-listings/NewsList";
import { fetchNewsLetterFilters } from "@/lib/newsletter/api";
import {
  NewsLetterFilterResponse,
  // NewsletterItem,
  NewsLetterMonth,
  NewsLetterYear,
} from "@/interfaces";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { useFetchNewsLetters } from "@/hooks/newsletter/useNewsLetterList";
import CustomPagination from "../../common/CustomPagination";
import CustomLoader from "../../common/loader/LoaderV5";
import ImageComp from "../../common/defaults/ImageComp";
import NoSearchResults from "../../common/defaults/NoSearchResults";
// import useOutsideClick from "@/hooks/useOutsideClick";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";

interface Props {
  breadCrumb?: string;
}

const filters = {
  month: ["All", "January", "February"],
  year: ["2025", "2024"],
  sort: ["Recent", "Old To New"],
};

// const cards = [
//   {
//     id: 1,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/1",
//   },
//   {
//     id: 2,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/2",
//   },
//   {
//     id: 3,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/3",
//   },

//   {
//     id: 4,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/3",
//   },

//   {
//     id: 5,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/3",
//   },

//   {
//     id: 6,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/3",
//   },

//   {
//     id: 7,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/3",
//   },

//   {
//     id: 8,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/3",
//   },

//   {
//     id: 9,
//     title: "The Commodity Compass Week 28-29, 2025",
//     date: "Sep 13, 2024",
//     img: "/newsletter/news-blog.webp",
//     desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
//     link: "/newsletter/3",
//   },
// ];

export function getNewsLetterType(
  obj: unknown,
): "NewsLetterMonth" | "NewsLetterYear" | "invalid" {
  // if (!obj || typeof obj !== "object" || typeof obj.name !== "string") {
  //   return "invalid";
  // }
  if (!obj || typeof obj !== "object") {
    return "invalid";
  }

  const item = obj as Record<string, unknown>;

  if (typeof item.name !== "string") {
    return "invalid";
  }

  if (typeof item.value === "string") {
    return "NewsLetterMonth";
  }

  if (item.value === undefined) {
    return "NewsLetterYear";
  }

  return "invalid";
}

const Dropdown = ({
  options,
  value,
  setValue,
}: {
  options: string[] | NewsLetterMonth[] | NewsLetterYear[];
  value: string;
  setValue: (val: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (
  //       dropdownRef.current &&
  //       !dropdownRef.current.contains(event.target as Node)
  //     ) {
  //       setOpen(false);
  //     }
  //   };

  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, []);

  useOutsideClickV2(dropdownRef, () => {
    setOpen(false);
  });

  const dropdown = options.map((option) => {
    if (typeof option === "string") {
      return {
        label: option,
        value: option,
      };
    }
    if (getNewsLetterType(option) === "NewsLetterYear") {
      return {
        label: option.name,
        value: option.name,
      };
    }
    if (getNewsLetterType(option) === "NewsLetterMonth") {
      return {
        label: option.name,
        value: (option as NewsLetterMonth).value,
      };
    }
  });

  const label = dropdown.find((d) => d?.value === value)?.label;

  return (
    <div ref={dropdownRef} className="relative">
      <Btn
        type="button"
        className="bg-gray-1 text-black-1 border border-gray-4 rounded-xl px-5 py-2 w-48 flex justify-between items-center"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle dropdown"
        pressScale={0.98}
      >
        <span>{label}</span>
        <ChevronDown
          className={`text-black-2 transition-transform duration-300 ease-in-out ${
            open ? "rotate-180" : "rotate-0"
          }`}
          size={18}
        />
      </Btn>
      {open && (
        <div className="absolute z-10 left-0 top-12 min-w-[128px] bg-white rounded-xl  ring-1 ring-gray-4 w-full max-h-60 overflow-auto">
          {dropdown.map((opt, index) => {
            return (
              <Btn
                key={index}
                onClick={() => {
                  setValue(opt?.value || "");
                  setOpen(false);
                }}
                pressScale={0.98}
                dim
                className={`w-full rounded-xl  text-left px-4 py-2  text-black-1 ${value === opt?.value ? "bg-gray-1 text-purple-1" : ""}`}
              >
                {opt?.label}
              </Btn>
            );
          })}
        </div>
      )}
    </div>
  );
};

const DEFAULT_PAGE_SIZE = 9;

const NewsletterCards = ({ breadCrumb }: Props) => {
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [monthDropDown, setMonthDropDown] = useState<NewsLetterMonth[]>([]);
  const [yearDropDown, setYearDropDown] = useState<NewsLetterYear[]>([]);
  const [sort, setSort] = useState(filters.sort[0]);
  const [showFilters, setShowFilters] = useState(false);
  // const [newsLetterList, setNewsLetterList] = useState<NewsletterItem[]>();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFilters() {
      const response = await fetchNewsLetterFilters();
      if (response.statusCode === 200 && typeof response.data === "object") {
        const { months, years } = response.data as NewsLetterFilterResponse;
        if (isArrayValidAndNotEmpty(months) && isArrayValidAndNotEmpty(years)) {
          setMonthDropDown(months);
          setMonth(
            months.find((m) => m.name === "All" || Number(m.value) === 0)
              ?.value || "All",
          );
          const sortedYears = [...years].sort(
            (a, b) => Number(b.name) - Number(a.name),
          );
          setYearDropDown(sortedYears);
          setYear(sortedYears[0].name);
        }
      } else {
      }
    }

    fetchFilters();
  }, []);

  const { data } = useFetchNewsLetters({
    page,
    pageSize,
    query: "",
    commodityType: breadCrumb,
    month: "",
    year: "",
    setLoading,
    setTotalPages,
    setTotalItems,
  });

  const newsletterCards = isArrayValidAndNotEmpty(data)
    ? data.map((d) => {
        return {
          id: d.id,
          title: d.title,
          date: d.date,
          img: d.thumbnail_img,
          desc: d.description,
          link: `/newsletter/${d.slug}`,
        };
      })
    : [];

  const showPagination =
    totalItems > DEFAULT_PAGE_SIZE &&
    isArrayValidAndNotEmpty(newsletterCards) &&
    totalPages > 0;

  return (
    <section>
      <div className="py-4 md:py-6 stn-pad-x bg-white sticky top-0 z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-y-6">
          <h2 className="stn-h2 text-purple-1">{breadCrumb} Newsletter</h2>

          {/* FILTER button for mobile/tablet */}
          <div className="w-full md:hidden">
            <Btn
              className="mb-3 flex items-center gap-2 justify-between px-4 py-2 rounded-xl text-black-1 w-full bg-gray-1 border border-gray-4"
              onClick={() => setShowFilters((s) => !s)}
              aria-expanded={showFilters}
              aria-label="Toggle filter dropdown"
              pressScale={0.98}
            >
              <span>Filter</span>
              <ChevronDown
                className={`text-black-2 transition-transform duration-300 ease-in-out ${
                  showFilters ? "rotate-180" : "rotate-0"
                }`}
                size={18}
              />
            </Btn>
            {/* Accordion panel for dropdowns */}
            {showFilters && (
              <div className="flex flex-col gap-3 w-full animate-fade-in">
                {isArrayValidAndNotEmpty(monthDropDown) && (
                  <Dropdown
                    // options={filters.month}
                    options={monthDropDown}
                    value={month}
                    setValue={setMonth}
                  />
                )}
                {isArrayValidAndNotEmpty(yearDropDown) && (
                  <Dropdown
                    // options={filters.year}
                    options={yearDropDown}
                    value={year}
                    setValue={setYear}
                  />
                )}
                {false && (
                  <Dropdown
                    options={filters.sort}
                    value={sort}
                    setValue={setSort}
                  />
                )}
              </div>
            )}
          </div>

          {/* Desktop filters: always visible and horizontal */}
          <div className="hidden md:flex gap-3 w-auto">
            {isArrayValidAndNotEmpty(monthDropDown) && (
              <Dropdown
                // options={filters.month}
                options={monthDropDown}
                value={month}
                setValue={setMonth}
              />
            )}
            {isArrayValidAndNotEmpty(yearDropDown) && (
              <Dropdown
                // options={filters.year}
                options={yearDropDown}
                value={year}
                setValue={setYear}
              />
            )}
            {false && (
              <Dropdown
                options={filters.sort}
                value={sort}
                setValue={setSort}
              />
            )}
          </div>
        </div>
      </div>

      <div className="w-full mx-auto bg-gray-1 stn-pad-x md:pt-[50px] md:pb-[25px] py-[25px] relative z-0">
        {/* Cards Grid */}
        {loading ? (
          <div className="h-100 flex items-center justify-center">
            <CustomLoader />
          </div>
        ) : isArrayValidAndNotEmpty(newsletterCards) ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {newsletterCards.map((card, idx) => (
              <div
                key={card.id}
                className="bg-white rounded-xl border border-gray-4 flex flex-col overflow-hidden"
              >
                <div className="p-4 flex flex-col flex-1">
                  <div className="relative">
                    <ImageComp
                      src={card.img}
                      alt={card.title}
                      width={480}
                      height={280}
                      customImageClassName="w-full  object-cover rounded-lg mb-3.5"
                      priority={idx === 0}
                    />
                    <div
                      className="absolute top-3 left-3 text-white text-sm rounded-lg px-3 py-1 flex items-center gap-2 "
                      style={{ backgroundColor: "rgb(0 0 0 / 46%)" }}
                    >
                      <CalendarDays size={16} />
                      {card.date}
                    </div>
                  </div>
                  <h3 className="font-medium text-lg md:text-2xl text-black-1 mb-2">
                    {card.title}
                  </h3>
                  <p
                    className="text-black-2 leading-relaxed md:text-lg text-base flex-1 mb-4 truncate line-clamp-1"
                    dangerouslySetInnerHTML={{
                      __html: card.desc as TrustedHTML,
                    }}
                  >
                    {/* {card.desc} */}
                  </p>
                  <Btn
                    href={card.link}
                    pressScale={0.97}
                    className="bg-purple-1 text-white rounded-lg px-2 sm:px-3 py-2 sm:py-2 text-sm sm:text-sm font-normal mt-auto w-fit shadow-none hover:bg-purple-2 transition"
                  >
                    Read More
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-20 flex items-center justify-center">
            <NoSearchResults placeholder="No Newsletters found for given criteria." />
          </div>
        )}
        {/* <div className="mt-5">
          <NewsList />
        </div> */}
        {showPagination && (
          <div className="mb-[30px] stn-pad-x relative z-1 mt-10 flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-gray-700">
            <CustomPagination
              page={page}
              totalPages={totalPages}
              pageSize={pageSize}
              pageSizeOptions={[9, 12, 15]}
              onPageChange={(newPage) => {
                if (newPage === page) return;
                setLoading(true);
                setPage(newPage);
              }}
              onPageSizeChange={(newSize) => {
                if (newSize === pageSize) return;
                setLoading(true);
                setPageSize(newSize);
                setPage(1); // Reset page when pageSize changes
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsletterCards;
