"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, CalendarDays } from "lucide-react";
import NewsList from "../news-article-listings/NewsList";

const filters = {
  month: ["All", "January", "February"],
  year: ["2025", "2024"],
  sort: ["Recent", "Old To New"],
};

const cards = [
  {
    id: 1,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/1",
  },
  {
    id: 2,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/2",
  },
  {
    id: 3,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/3",
  },

  {
    id: 4,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/3",
  },

    {
    id: 5,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/3",
  },

    {
    id: 6,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/3",
  },

   {
    id: 7,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/3",
  },


   {
    id: 8,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/3",
  },


   {
    id: 9,
    title: "The Commodity Compass Week 28-29, 2025",
    date: "Sep 13, 2024",
    img: "/newsletter/news-blog.webp",
    desc: "The Commodity Compass Newsletter for Weeks 28-29, 2025 records dominant...",
    link: "/newsletter/3",
  },

];


const Dropdown = ({ options, value, setValue }: { options: string[], value: string, setValue: (val: string) => void }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        className="bg-gray-1 text-black-1 border border-gray-4 rounded-xl px-5 py-2 w-48 flex justify-between items-center"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle dropdown"
      >
        <span>{value}</span>
        <ChevronDown
          className={`text-black-2 transition-transform duration-300 ease-in-out ${open ? "rotate-180" : "rotate-0"
            }`}
          size={18}
        />
      </button>
      {open && (
        <div className="absolute z-10 left-0 top-12 min-w-[128px] bg-white rounded-xl  ring-1 ring-gray-4">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => { setValue(opt); setOpen(false); }}
              className={`w-full rounded-xl  text-left px-4 py-2  text-black-1 ${value === opt ? "bg-gray-1 text-purple-1" : ""}`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const NewsletterCards = () => {
  const [month, setMonth] = useState(filters.month[0]);
  const [year, setYear] = useState(filters.year[0]);
  const [sort, setSort] = useState(filters.sort[0]);
  const [showFilters, setShowFilters] = useState(false);

  return (
    <section>
      <div className="py-4 md:py-6 stn-pad-x bg-white sticky top-0 z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-y-6">
          <h2 className="stn-h2 text-purple-1">
            Commodity Newsletter
          </h2>

          {/* FILTER button for mobile/tablet */}
          <div className="w-full md:hidden">
            <button
              className="mb-3 flex items-center gap-2 justify-between px-4 py-2 rounded-xl text-black-1 w-full bg-gray-1 border border-gray-4"
              onClick={() => setShowFilters((s) => !s)}
              aria-expanded={showFilters}
              aria-label="Toggle filter dropdown"
            >
              <span>Filter</span>
              <ChevronDown
                className={`text-black-2 transition-transform duration-300 ease-in-out ${showFilters ? "rotate-180" : "rotate-0"
                  }`}
                size={18}
              />
            </button>
            {/* Accordion panel for dropdowns */}
            {showFilters && (
              <div className="flex flex-col gap-3 w-full animate-fade-in">
                <Dropdown options={filters.month} value={month} setValue={setMonth} />
                <Dropdown options={filters.year} value={year} setValue={setYear} />
                <Dropdown options={filters.sort} value={sort} setValue={setSort} />
              </div>
            )}
          </div>

          {/* Desktop filters: always visible and horizontal */}
          <div className="hidden md:flex gap-3 w-auto">
            <Dropdown options={filters.month} value={month} setValue={setMonth} />
            <Dropdown options={filters.year} value={year} setValue={setYear} />
            <Dropdown options={filters.sort} value={sort} setValue={setSort} />
          </div>
        </div>
      </div>


      <div className="w-full mx-auto bg-gray-1 stn-pad-x md:pt-[50px] md:pb-[25px] py-[25px] relative z-0">
        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {cards.map((card, idx) => (
            <div
              key={card.id}
              className="bg-white rounded-xl border border-gray-4 flex flex-col overflow-hidden"
            >
              <div className="p-4 flex flex-col flex-1">
                <div className="relative">
                  <Image
                    src={card.img}
                    alt={card.title}
                    width={480}
                    height={280}
                    className="w-full  object-cover rounded-lg mb-3.5"
                    priority={idx === 0}
                  />
                  <div className="absolute top-3 left-3 text-white text-sm rounded-lg px-3 py-1 flex items-center gap-2 " style={{ backgroundColor: 'rgb(0 0 0 / 46%)' }}>
                    <CalendarDays size={16} />
                    {card.date}
                  </div>
                </div>
                <h3 className="font-medium text-lg md:text-2xl text-black-1 mb-2">{card.title}</h3>
                <p className="text-black-2 leading-relaxed md:text-lg text-base flex-1 mb-4 truncate">{card.desc}</p>
                <Link
                  href={card.link}
                  className="bg-purple-1 text-white rounded-lg px-2 sm:px-3 py-2 sm:py-2 text-sm sm:text-sm font-normal mt-auto w-fit shadow-none hover:bg-purple-2 transition"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <NewsList />
        </div>
      </div>
    </section>
  );
};

export default NewsletterCards;