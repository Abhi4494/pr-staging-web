"use client";

// import Image from "next/image";
// import { ArrowUpRight } from "lucide-react";
import React from "react";
// import Link from "next/link";
import ImageComp from "../../common/defaults/ImageComp";

const AuthenticReport = () => {
  const style = {
    borderRadius: "8px",
    background:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.23) 0%, #F6F8FF 100%)",
  };

  const authReport = [
    {
      id: 1,
      title: "Mitigate risks and protect margins",
      desc: "Access reliable commodity price assessments, forecasts, and supply-demand dynamics for informed procurement planning and decisions.",
      img: "/price-trends/01.webp",
    },
    {
      id: 2,
      title: "Adapt quickly as markets evolve",
      desc: "Track real-time market developments through curated news, expert analysis, and disruption monitoring to stay ahead of supply and demand shifts.",
      img: "/price-trends/02.webp",
    },
    {
      id: 3,
      title: "Maximize profitability in dynamic markets",
      desc: "Leverage historical trends, forecasts, and demand-supply intelligence to identify opportunities and optimize sourcing strategies and negotiate with confidence.",
      img: "/price-trends/03.webp",
    },
    {
      id: 4,
      title: "Integrate insights seamlessly into workflows",
      desc: "Integrate high-quality chemical market data directly into your processes to improve visibility, performance benchmarking, and strategic planning.",
      img: "/price-trends/04.webp",
    },
  ];

  return (
    <section>
      <div className="w-full pb-[10px] py-[25px] md:py-[50px] space-y-2 stn-pad-x justify-center bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center stn-h2 text-purple-1 mb-4 md:mb-6 xl:mb-12">
            Stay ahead with comprehensive market intelligence — pricing, insights, news, and forecasts
          </h2>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          {authReport.map((report, index) => {
            const { title, desc, img } = report;
            return (
              <div style={style} key={index}>
                <ImageComp
                  src={img}
                  alt={title}
                  width={500}
                  height={500}
                  customImageClassName="rounded-t-lg"
                />
                <div className="p-4 space-y-2">
                  <p className="text-lg font-semibold text-black">{title}</p>
                  <p className="text-black-2 leading-8">{desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AuthenticReport;

{
  /* <h2 className="text-xl md:text-2xl mb-4 md:mb-0 stn-h2 text-center text-purple-1 relative xl:top-32 z-10 font-normal">
    100 % Authentic Report
  </h2>

  <div className="relative w-full h-auto">
    <Image
      src="/price-trends/authentic-report.webp"
      alt="100% Authentic Report Gauge"
      width={1300}
      height={500}
      layout="responsive"
      priority
    />
  </div>

  <Link
    // href="/product-coverage"
    href="/resource-center"
    className="bg-purple-1 text-white relative px-4 py-6 xl:bottom-72 xl:px-12 xl:py-8 rounded-3xl flex items-center gap-2 hover:bg-purple-2 xl:text-[20px] text-base transition-colors"
  >
    View Procurement Resource Product Coverage
    <ArrowUpRight size={22} />
  </Link> */
}
