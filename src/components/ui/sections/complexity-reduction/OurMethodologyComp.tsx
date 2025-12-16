"use client";
import React from "react";
import Image from "next/image";
import Icon from "@/components/svgs";
// import { ArrowUpRight } from "lucide-react";
// import Link from "next/link";

interface OurMethodologyCompProps {
  imageSrc: string;
}

const OurMethodologyComp = ({ imageSrc }: OurMethodologyCompProps) => {
  const list = [
    {
      id: 1,
      title: "Data Discovery & Integration",
      desc: "We unify and clean supply chain data using automated tools.",
    },
    {
      id: 2,
      title: "Data Discovery & Integration",
      desc: "We unify and clean supply chain data using automated tools.",
    },
    {
      id: 3,
      title: "Data Discovery & Integration",
      desc: "We unify and clean supply chain data using automated tools.",
    },
    {
      id: 4,
      title: "Data Discovery & Integration",
      desc: "We unify and clean supply chain data using automated tools.",
    },
    {
      id: 5,
      title: "Data Discovery & Integration",
      desc: "We unify and clean supply chain data using automated tools.",
    },
  ];

  return (
    <section className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col complex-our-method-gradient">
      <h2 className="text-xl md:text-2xl stn-h2 text-center text-[#ba99ff] font-normal mb-4">
        Our Methodology
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-12 mt-6">
        {/* <div className="col-span-5"> */}
        <div className="col-span-full">
          <Image
            // src="/complexity-reduction/method.webp"
            src={imageSrc}
            alt="Transformation Banner"
            width={500}
            height={500}
            unoptimized={true}
            className="w-full h-full"
            // className="max-md:hidden w-full h-full object-cover object-bottom mix-blend-color-dodge translate-y-[25px] md:transalte-y-[50px] -ml-4 md:-ml-[36px]"
          />
        </div>
        <div className="col-span-7 w-full h-full hidden">
          <div className="w-full h-full flex flex-col justify-evenly text-left space-y-6">
            {list.map((item, index) => {
              return (
                <div
                  key={index}
                  className="@container text-white grid relative"
                >
                  <div className="absolute @max-xs:top-0 @max-lg:top-4 z-2 bg-purple-1 w-16 h-full @xs:h-16 flex items-center justify-center font-semibold text-lg md:text-2xl xl:text-3xl">
                    0{item.id}
                  </div>
                  <div className="absolute z-1 bottom-0 @md:translate-y-2">
                    <Icon name="methodTriangle" />
                  </div>

                  <div className="relative @xs:translate-y-2 z-0 methodology-cost border border-l-0 border-white/30! space-y-2 py-3 pl-16 w-[96.8%] self-end place-self-end">
                    <p className="font-semibold text-lg">{item.title}</p>
                    <p className="text-gray-2">{item.desc}</p>
                  </div>
                  {/* <div className="absolute bg-purple-1 w-16 h-14 flex items-center justify-center font-semibold text-lg md:text-2xl xl:text-3xl">0{item.id}</div> */}
                  {/* <div className="space-y-2 py-3 pl-24 border border-white w-[90%] float-end">
                      <p className="font-semibold text-lg">{item.title}</p>
                      <p className="text-gray-2">{item.desc}</p>
                    </div> */}
                </div>
              );
            })}
            {/* <Link
              href="/complexity-reduction-methodology"
              className="inline-flex items-center text-white underline hover:underline hover:text-[#ba99ff] text-base md:text-lg font-medium transition-all ease-in-out"
            >
              View Detail Methodology
              <ArrowUpRight size={25} className="ml-1  w-5 h-5 md:w-6 md:h-6" />
            </Link> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMethodologyComp;
