"use client";
import React, { useRef, useState } from "react";
import Button from "../../common/Button";
// import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ProductOverview from "./ProductOverview";
import ProductFaqs from "./ProductFaqs";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import HistoricalPriceTrend from "./HistoricalPriceTrend";
import RelatedReports from "./RelatedReports";
// import PriceTrenForm from "./PriceTrendForm";
import Btn from "../../common/Btn";
// import ScheduleaDemo from "../../common/schedule-demo/ScheduleADemo";
import AuthorsSection from "../../common/AuthorsSection";
import PriceTrendScheduleDemo from "./PriceTrendScheduleDemo";

const HistoricalNav = () => {
  const {
    otherDescription,
    historicalPriceTrend,
    pcrReportList,
    mcrreportList,
    productName,
    productFaqs,
    authors,
    staticWords,
  } = usePriceTrendProduct();

  const IsReportsDataEmpty =
    (pcrReportList && pcrReportList.length > 0) ||
    (mcrreportList && mcrreportList.length > 0);

  //   const [openIndex, setOpenIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(1);
  const [isHandleScrollClicked, setIsHandleScrollClicked] = useState(false);

  const navContainerRef = useRef<HTMLDivElement | null>(null);

  const linkRefs: Record<number, React.RefObject<HTMLLIElement | null>> = {
    1: useRef<HTMLLIElement>(null),
    2: useRef<HTMLLIElement>(null),
    3: useRef<HTMLLIElement>(null),
    4: useRef<HTMLLIElement>(null),
    5: useRef<HTMLLIElement>(null),
  };

  const sectionRefs: Record<number, React.RefObject<HTMLDivElement | null>> = {
    1: useRef<HTMLDivElement>(null),
    2: useRef<HTMLDivElement>(null),
    3: useRef<HTMLDivElement>(null),
    4: useRef<HTMLDivElement>(null),
    5: useRef<HTMLDivElement>(null),
  };

  const handleScroll = (id: number) => {
    setIsHandleScrollClicked(true);
    setActiveTab(id);
    // sectionRefs[id]?.current?.scrollIntoView({
    //   block: "start",
    //   behavior: "smooth",
    // });

    // Calculate the position of the target element
    const targetElement = sectionRefs[id]?.current;
    if (targetElement) {
      const elementTop =
        targetElement.getBoundingClientRect().top + window.scrollY; // Position relative to the top of the document
      const navHeight = navContainerRef.current?.clientHeight || 0;

      // Scroll to the position with offset
      window.scrollTo({
        top: elementTop - navHeight,
        behavior: "smooth",
      });
    }

    // Reset after ~600ms to allow IntersectionObserver to resume
    setTimeout(() => setIsHandleScrollClicked(false), 600);
  };

  const scrollNavTabIntoView = (tabId: number) => {
    const tab = linkRefs[tabId]?.current;
    if (!tab) return;

    const parent = tab.parentElement;
    if (!parent) return;

    const tabLeft = tab.offsetLeft - tab.offsetWidth;
    const tabRight = tab.offsetLeft + tab.offsetWidth;
    const parentScrollLeft = parent.scrollLeft;
    const parentWidth = parent.offsetWidth;

    if (tabLeft < parentScrollLeft) {
      parent.scrollTo({ left: tabLeft, behavior: "smooth" });
    } else if (tabRight > parentScrollLeft + parentWidth) {
      parent.scrollTo({ left: tabRight - parentWidth, behavior: "smooth" });
    }
  };

  const tabs = [
    {
      id: 1,
      label: staticWords?.historicalPriceTrends || "Historical Price Trends",
      show: historicalPriceTrend && historicalPriceTrend.length > 0,
    },
    {
      id: 2,
      label: staticWords?.productOverview || "Product Overview",
      show: !!otherDescription,
    },
    { id: 3, label: staticWords?.methodology || "Methodology", show: true },
    {
      id: 4,
      label: staticWords?.scheduleADemo || "Schedule a demo",
      show: true,
    },
    {
      id: 5,
      label: staticWords?.otherReports || "Other Reports",
      show: IsReportsDataEmpty,
    },
  ];

  // IntersectionObserver to detect active section
  React.useEffect(() => {
    const observers: IntersectionObserver[] = [];

    tabs.forEach((tab) => {
      if (!tab.show) return;
      const section = sectionRefs[tab.id]?.current;
      if (!section) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isHandleScrollClicked) {
              setActiveTab(tab.id);
              scrollNavTabIntoView(tab.id);
            }
          });
        },
        // { threshold }
        {
          root: null,
          rootMargin: "-50% 0px -50% 0px", // trigger when element crosses the middle of viewport
          threshold: 0,
        },
      );

      observer.observe(section);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [tabs]);

  const ourPriceAnalysisMethodologyText =
    staticWords?.our_price_analysis_methodology ||
    "Our Price Analysis Methodology";
  const viewDetailMethodologyText =
    staticWords?.view_detail_methodology || "View Detail Methodology";
  const scheduleADemoText = staticWords?.schedule_a_demo || "Schedule a demo";
  const scheduleADemoDescription =
    staticWords?.schedule_a_demo_message ||
    `Experience how Procurement Resource transforms raw material
      price data into clear, decision ready intelligence. Optimise
      your performance with reliable, expert market data and
      analysis. Schedule your demo today to experience a live
      walk-through where our experts will showcase interactive
      price charts, forecasted prices, and insights driving the
      prices for your key commodities, tailored to your workflows.
      Contact us now!`;

  const formText1 =
    staticWords?.form_message || "Our Team will be happy to assist you";
  const formText2 =
    staticWords?.form_message_subtitle || "We are just a text away";

  const needHelpText = staticWords?.still_need_help || "Still Need Help?";

  return (
    <section className="w-full text-justify">
      {/* ─────────────────────────────────────────────────────────────────
          Sentinel for the price-trend mobile sticky Enquire-strip handoff.
          ─────────────────────────────────────────────────────────────────
          0-height, non-sticky, in normal flow, placed IMMEDIATELY before
          the sticky nav strip below. Banner.tsx attaches an
          IntersectionObserver to it via `[data-pr-historical-nav-sentinel]`:
          once `boundingClientRect.bottom <= 0` (sentinel has scrolled
          above viewport top) the sticky nav strip below has pinned at
          top:0, and the mobile Enquire-strip must yield so this nav
          strip "takes over" visually.

          Why a sentinel rather than observing the sticky strip itself:
          position:sticky elements stay intersecting both before AND
          after pinning, so IO threshold:0 never fires at the
          natural→pinned transition. A non-sticky 0-height marker fires
          cleanly at exactly the pinning moment (its bottom crosses y=0).

          (Restored 2026-05-12 — previously removed alongside the
          banner-sticky revert, then needed again when the mobile
          Enquire-strip was reintroduced.) */}
      <div data-pr-historical-nav-sentinel="" aria-hidden="true" />
      <div
        ref={navContainerRef}
        // className="max-w-full bg-white shadow-[0px_4px_18.399999618530273px_0px_rgba(190,190,190,1.00)] sticky top-0 z-20 stn-pad-x"
        className="max-w-full bg-white shadow-[0px_9px_16.7px_0px_#DDD] sticky top-0 z-20 stn-pad-x"
      >
        <ul className="flex  flex-nowrap text-center justify-between items-center gap-4 overflow-x-auto pt-8 pb-0">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const isSchedule = tab.id === 4;

            return (
              <li
                key={tab.id}
                ref={linkRefs[tab.id]}
                className={`relative shrink-0 min-w-[100px] md:min-w-[230px] ${
                  tab.show ? "" : "hidden"
                }`}
              >
                {/* 2026-09-03 — team request: the "Schedule a demo" tab
                    (id 4) drops its purple/orange gradient pill for the
                    same solid `#ffbc00` / navy `#06243A` text token used
                    site-wide for CTA and Request Sample buttons
                    (BannerCta.tsx, ExtLinks.tsx, AdditionalLinks.tsx,
                    report-sample/banner.tsx, ReportOverview.tsx).
                    OLD (preserved per repo rule "never delete old code"):
                      isSchedule ? "pb-0 text-white" : ...
                      isSchedule ? "px-4 mb-4 p-0 border-none bg-gradient-to-r from-[#4908D9] to-[#FF6A2E] " : ... */}
                <Button
                  onClick={() => handleScroll(tab.id)}
                  label={
                    <span
                      className={`inline-block relative ${
                        isSchedule
                          ? "pb-0  text-[#06243A] font-medium"
                          : isActive
                            ? "pb-1  text-transparent bg-clip-text bg-purple-2"
                            : "pb-1 text-black"
                      }`}
                    >
                      {tab.label}
                    </span>
                  }
                  classNames={`md:text-lg text-base text-center py-2 rounded-full ${
                    isSchedule
                      ? "px-4 mb-4 p-0 border-none bg-[#ffbc00] hover:bg-[#FFCA33]"
                      : "bg-transparent pb-4"
                  }`}
                />
                {isActive && (
                  <span className="absolute  bottom-0 left-0 w-full h-[3px] gradient-border gradient-border-active rounded-lg" />
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <HistoricalPriceTrend ref={sectionRefs[1]} />
      {/* {All other diss cards } */}
      <div className={`${tabs[0].show ? "" : "py-8 "} all-others-components`}>
        <ProductOverview ref={sectionRefs[2]} />

        {/* FAQ accordion — sits inside the product-overview area, directly
            above the "Our Price Analysis Methodology" block. Data-driven
            from `product_faqs` (via context); self-hides when empty. */}
        <ProductFaqs
          productName={productName}
          faqs={productFaqs}
          heading={
            staticWords?.frequently_asked_questions ||
            "Frequently Asked Questions"
          }
        />

        {/* {authors && authors.length > 0 && (
          <AuthorsSection
            className="stn-pad-x bg-white my-[25px]"
            authors={authors}
            showVerifiedBadge
            staticWords={staticWords ?? undefined}
          />
        )} */}

        <div ref={sectionRefs[3]}>
          <div className="relative w-full">
            <div className="absolute right-0 top-full w-[200px] h-[200px] bg-gradient-to-br from-[#00B3FF80] to-[#006C9900] blur-[71px] z-0" />

            <div className="pt-6 pb-4 flex bg-dark-purple-1 rounded-b-full justify-center items-center w-full relative z-10">
              <p className="main-lora stn-h2 text-center text-white font-medium">
                {ourPriceAnalysisMethodologyText ||
                  "Our Price Analysis Methodology"}
              </p>
            </div>
          </div>

          <div className="w-full flex flex-col stn-pad-x items-center py-[25px] md:py-[50px] justify-center ">
            <div className="relative w-full h-auto">
              <Image
                // src="/price-trend-products/methodology-light-v2.webp"
                // src="/price-trend-products/our-methodolgy.webp"
                src="/price-trends/price-trend-methodology.webp"
                alt="100% Authentic Report Gauge"
                width={1200}
                height={450}
                layout="responsive"
                // `priority` removed 2026-05-04 (follow-up sweep — first
                // sweep caught the OurMethod.tsx copy but missed this
                // HistoricalNav copy). HistoricalNav is the methodology
                // section on /resource-center/[slug] (price-trend product
                // detail) — well below the fold, never the LCP.
                // priority
              />
            </div>

            <Btn
              // href="/procurement-resource-product-coverage"
              href="/methodology/price-trends"
              pressScale={0.97}
              className=" mt-8 md:mt-10 bg-purple-1 text-white relative px-6 py-4  rounded-3xl flex items-center gap-2 hover:bg-purple-2 xl:text-[20px] text-base transition-colors"
            >
              {viewDetailMethodologyText || "View Detail Methodology"}
              <ArrowUpRight size={25} />
            </Btn>
          </div>
        </div>

        {authors && authors.length > 0 && (
          <AuthorsSection
            className="stn-pad-x bg-white md:mb-[25px] pt-4 md:pt-0"
            authors={authors}
            showVerifiedBadge
            staticWords={staticWords ?? undefined}
          />
        )}

        <div ref={sectionRefs[4]}>
          <div
            className={`bg-gray-1 w-full py-[25px] md:py-[50px] xl:pb-[50px]`}
          >
            {/* <ScheduleaDemo
              className="max-w-7xl"
              ptext="Experience how Procurement Resource transforms raw material
                    price data into clear, decision ready intelligence. Optimise
                    your performance with reliable, expert market data and
                    analysis. Schedule your demo today to experience a live
                    walk-through where our experts will showcase interactive
                    price charts, forecasted prices, and insights driving the
                    prices for your key commodities, tailored to your workflows.
                    Contact us now!"
            /> */}
            <PriceTrendScheduleDemo
              className="max-w-7xl"
              h2Text={scheduleADemoText || "Schedule a demo"}
              ptext={
                scheduleADemoDescription ||
                `Experience how Procurement Resource transforms raw material
                    price data into clear, decision ready intelligence. Optimise
                    your performance with reliable, expert market data and
                    analysis. Schedule your demo today to experience a live
                    walk-through where our experts will showcase interactive
                    price charts, forecasted prices, and insights driving the
                    prices for your key commodities, tailored to your workflows.
                    Contact us now!`
              }
              formp1={formText1 || "Our Team will be happy to assist you"}
              formp2={formText2 || "We are just a text away"}
            />
          </div>

          {/* {Still need help section} new-ger*/}

          <div className="w-full bg-blue-4 rounded-b-lg border-b border-gray-4 py-8 md:py-12 stn-pad-x">
            {/* <div className="max-w-6xl 2xl:max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"> */}
            <div className="mx-auto flex flex-col xl:flex-row items-start lg:items-center justify-center gap-6">
              {/* Left Heading */}
              <p className="md:text-[32px] text-xl font-medium text-white main-inter whitespace-nowrap">
                {needHelpText || "Still Need Help?"}
              </p>

              {/* Contact Cards */}
              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {[
                  {
                    region: "Europe & Africa",
                    phone: "+44 7573 171117",
                    email: "Sales@procurementresource.com",
                  },
                  {
                    region: "USA & Canada",
                    phone: "+1 254 254 1750",
                    email: "Sales@procurementresource.com",
                  },
                  {
                    region: "APAC",
                    phone: "+91 8850629517",
                    email: "Sales@procurementresource.com",
                  },
                ].map(({ region, phone, email }) => (
                  <div
                    key={region}
                    className="bg-white/14 backdrop-blur-[2px] rounded-lg px-4 py-3 flex-1 min-w-[220px]"
                  >
                    <p className="text-white font-medium text-lg">{region}</p>
                    <p className="text-white mt-3 text-base">{phone}</p>
                    <p className="text-white text-base mt-3 break-all">
                      {email}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {IsReportsDataEmpty && <RelatedReports ref={sectionRefs[5]} />}
    </section>
  );
};

export default HistoricalNav;

{
  /* <div className="w-full  bg-gray-1 py-8 space-y-10">
        <div ref={sectionRefs[1]}>
          <div className="space-y-4 stn-pad-x">
          {[
              {
                title: "Acetoin Price Trend",
                subtitle: "for the Second Half of 2023",
                content: {
                  Asia: "European acetoin markets showed a predominantly bearish trend throughout 2024. Q1 saw price increases driven by demand from solvents and cosmetics industries, with pressure from rising feedstock costs. By Q2, the market reversed as oversupply emerged alongside abundant propylene availability. The third quarter brought temporary relief in some countries, though plant shutdowns at CEPSA and Seqens Group and port worker strikes created disruptions. Q4 remained under pressure from persistent oversupply and reduced demand from key sectors.",
                  Europe: "",
                },
              },
              {
                title: "Propylene Glycol Insights",
                subtitle: "for the First Half of 2024",
                content: {
                  Asia: "Content for Propylene Glycol - Asia.",
                  Europe: "Content for Propylene Glycol - Europe.",
                },
              },
              {
                title: "Solvent Market Summary",
                subtitle: "Outlook and Demand Factors",
                content: {
                  Asia: "Content for Solvent Market - Asia.",
                  Europe: "Content for Solvent Market - Europe.",
                },
              },
            ].map((item, idx) => {
              const isOpen = openIndex === idx;
              
              return (
                <div
                key={idx}
                className={`relative border  border-gray-4 rounded-lg  overflow-hidden transition-all duration-300 ${
                    isOpen
                    ? "bg-[#2B0064] text-white"
                    : "bg-white border shadow-[1px_2px_4px_0px_rgba(235,239,255,1.00)] border-[#E7E7FB] text-[#2B0064]"
                  }`}
                  >
                  <Button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  classNames={`w-full text-left px-6 pt-3 pb-3  ${
                    isOpen
                    ? "bg-purple-dark-1 text-white"
                    : "bg-white border-l-[10px] border-purple-dark-1 text-purple-dark-1"
                  }`}
                  label={
                    <div className="w-full  flex items-center justify-between relative">
                    <div>
                    <h3 className="stn-h3 font-normal">{item.title}</h3>
                    <p
                    className={`text-base font-normal mt-1 ${
                      isOpen ? "text-gray-5" : "text-black-3-1"
                    }`}
                    >
                    {item.subtitle}
                    </p>
                    </div>
                    
                    <div className="absolute  right-0">
                    {isOpen ? (
                      <ChevronUp className="w-7 h-7 rounded-full border border-white stroke-white" />
                    ) : (
                      <ChevronDown className="w-7 rounded-full h-7 border border-dark-purple-1 stroke-dark-purple-1" />
                    )}
                    </div>
                    </div>
                  }
                  />
                  
                  <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[500px] py-6 px-6" : "max-h-0"
                  } bg-white`}
                  >
                  {Object.entries(item.content).map(([region, desc]) => (
                    <div key={region} className="mb-4">
                    <h4 className="md:text-3xl text-lg  font-normal text-purple-1">
                    {region}
                    </h4>
                    <hr className="my-3 border-gray-200" />
                    <p className="text-base md:text-lg text-black-2  leading-relaxed">
                    {desc}
                    </p>
                    </div>
                  ))}
                  </div>
                  </div>
                );
              })}
              </div>
              </div>
              </div> */
}

{
  /* <div ref={sectionRefs[2]}>
  <div className=" bg-gray-4 stn-pad-x py-3">
    <h4 className=" px-4 text-lg md:text-4xl font-normal! text-purple-2 text-left border-l-2 border-purple-2">
    {" "}
    About Acetoin
    </h4>
  </div>
  <p className="my-6 stn-pad-x text-base md:text-lg text-black-2 leading-relaxed">
    Acetoin is a faint yellow compound with high solubility in water,
    and it’s a member of the ketone family. It has a buttery sweet odor
    and thus is extensively used in the flavors and fragrance sector. In
    food and flavoring industries, it is produced by the microbial
    fermentation process to give the food products a creamy, sweet
    taste. In addition to this, it is also a central component of the
    pharmaceutical and chemical synthesis sector.
    </p>
    
    <div className="gradient-header-acetoin md:px-12 px-8 md:py-12 py-6">
    <div className="w-full mx-auto">
    <h5 className="text-center md:text-3xl text-2xl  font-normal text-purple-2 mb-6">
    Acetoin Product Detail
    </h5>
    <div className="rounded-2xl  md:p-10 p-6  bg-[rgba(255,255,255,0.5)]">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
    <div>
    <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
    Hs Code
    </div>
    <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
    29012400
    </div>
    </div>
    <div>
    <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
    Chemical Formula
    </div>
    <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
    C4H8O2
    </div>
    </div>
    <div>
    <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg main-lora  font-normal">
    Cas Number
    </div>
    <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
    513-86-0
    </div>
    </div>
    <div>
    <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
    Molecular Weight
    </div>
    <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
    88.104g/mol
    </div>
    </div>
    </div>
    
    <div className="bg-white border  border-gray-4 rounded-md py-4 px-6 mb-4 flex items-center flex-wrap gap-10">
    <span className="font-semibold text-lg  block  md:w-[20%]">
    Industrial Uses
    </span>
          <p className="md:text-lg text-base text-black-1 md:w-[70%] mt-1">
          Food Flavoring, Microbial Fermentation, Pharmaceuticals,
          Fragrance and Perfume industries, Beverage Production
          </p>
          </div>
          
          <div className="bg-white border border-gray-4 rounded-md py-4 px-6 flex items-center flex-wrap gap-10">
          <span className="font-semibold text-lg  block md:w-[20%]">
          Supplier Database
          </span>
          <p className="md:text-lg text-base text-black-1  md:w-[70%] mt-1">
          Sinopec, Braskem, Shell Chemical, CNPC, BASF,
          LyondellBasell, Ineos OandP
          </p>
        </div>
      </div>
      </div>
      
      <div className="mt-4 pt-8 space-y-6">
      <h5 className="md:text-3xl text-2xl font-medium text-purple-1  mb-8">
      Regions Countries Covered
      </h5>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {regions.map((region, index) => (
        <div
        key={index}
        className="bg-white-50  rounded-lg  hover:shadow-lg transition-shadow duration-300"
        >
        <h3 className="text-xl rounded-t-lg  text-center bg-purple-2 text-white p-2 font-medium mb-2">
        {region.name}
        </h3>
        <div className="list-disc py-2 px-4 leading-relaxed text-black-1 space-y-1">
        {region.countries.map((country, countryIndex) => (
          <span key={countryIndex}>
                  {country}
                  {countryIndex < region.countries.length - 1 && ", "}
                  </span>
                ))}
                </div>
                </div>
              ))}
              </div>
              
              <div className=" bg-white-50 p-6  rounded-lg  hover:shadow-lg transition-shadow duration-300">
              <div className="space-y-2">
              <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
            <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
            Currency
            </span>
            <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
            US$ (Data can also be provided in local currency)
            </span>
            </p>
            
            <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
            <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
            Supplier Database availability
            </span>
            <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
            Yes
            </span>
            </p>
            
            <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
            <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
            Customize Scope
            </span>
            <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
            The report can be customized as per the requirements of
            the customer
            </span>
            </p>
            
            <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
            Post-Sale Analyst Support
            </span>
            <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
            360-degree analyst support after report delivery
            </span>
            </p>
            </div>
            </div>
            </div>
            </div>
            </div> */
}

// <div ref={sectionRefs[5]}>
//   <div className="main-order-report-sec stn-pad-x  py-10 bg-white">
//     <h2 className="text-purple-1 font-light stn-h2  mb-8">
//       Related Reports
//     </h2>

//     <div className="space-y-6">
//       {/* Card 1 */}
//       <div className="bg-white border border-gray-4 rounded-xl shadow-sm hover:shadow-md transition">
//         <div className="pt-6 pl-6 bg-gradient-to-b from-white to-indigo-50 md:rounded-br-4xl w-full md:max-w-xl">
//           <h3 className="md:text-2xl font-medium main-inter text-lg text-purple-1 pb-4">
//             Indium Acetate Production Cost Report 2025
//           </h3>
//         </div>
//         <div className="px-6 pb-6">
//           <p className="text-black-1 my-4 text-base leading-relaxed">
//             Acetoin prices are expected to be influenced by the trends
//             in feedstock costs and the performance of industries that
//             utilize this chemical. As market dynamics shift, these
//             factors will play a crucial role in determining pricing
//             strategies.
//           </p>

//           <div className="flex flex-col justify-end md:flex-row gap-3 mt-4 md:mt-0 shrink-0">
//             <button className="flex  items-center justify-center px-4 py-2 text-base font-medium border border-purple-1 text-purple-1 rounded-lg hover:bg-purple-2 hover:text-white transition">
//               <Download className="h-5 w-5 mr-2" />
//               Download Free Sample
//             </button>
//             <button className="bg-purple-1 hover:bg-purple-2 text-white text-base font-medium rounded-lg px-8 py-2 transition">
//               View More
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Card 2 */}
//       <div className="bg-white border border-gray-4 rounded-xl shadow-sm hover:shadow-md transition">
//         <div className="pt-6 pl-6 bg-gradient-to-b from-white to-indigo-50 md:rounded-br-4xl w-full md:max-w-3xl">
//           <h3 className="md:text-2xl font-medium main-inter text-lg text-purple-1 pb-4">
//             Indium Acetate Manufacturing Plant Project Report 2025
//           </h3>
//         </div>
//         <div className="px-6 pb-6">
//           <p className="text-black-1 my-4 text-base leading-relaxed">
//             The pricing of Acetoin is anticipated to align with the
//             fluctuations in feedstock costs and the overall performance
//             of related industries. Monitoring these elements will be
//             essential for understanding future price movements.
//           </p>

//           <div className="flex flex-col justify-end md:flex-row gap-3 mt-4 md:mt-0 shrink-0">
//             <button className="flex  items-center justify-center px-4 py-2 text-base font-medium border border-purple-1 text-purple-1 rounded-lg hover:bg-purple-2 hover:text-white transition">
//               <Download className="h-5 w-5 mr-2" />
//               Download Free Sample
//             </button>
//             <button className="bg-purple-1 hover:bg-purple-2 text-white text-base font-medium rounded-lg px-8 py-2 transition">
//               View More
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// </div>

{
  /* <form className="space-y-4">
  <div className="flex flex-col md:flex-row gap-4">
    <div className="w-full md:w-1/2">
      <label className="block mb-1 text-white text-base font-light">
        Name
      </label>
      <input
        type="text"
        placeholder="Full Name"
        className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
      />
    </div>
    <div className="w-full md:w-1/2">
      <label className="block mb-1 text-white text-base font-light">
        Contact Number
      </label>
      <input
        type="tel"
        placeholder="Mobile"
        className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
      />
    </div>
  </div>

  <div>
    <label className="block mb-1 text-white text-base font-light">
      E-Mail
    </label>
    <input
      type="email"
      placeholder="Business Email Id"
      className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
    />
  </div>

  <div>
    <label className="block mb-1 text-white text-base font-light">
      Message
    </label>
    <textarea
      placeholder="Mention Your Required Product And Region"
      className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
    ></textarea>
  </div>

  <button
    type="submit"
    className="w-full bg-purple-1 text-white py-3 rounded-md hover:bg-purple-2 transition-all text-center text-base font-normal"
  >
    Send Message
  </button>
</form> */
}
