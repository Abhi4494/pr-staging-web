"use client";
import React from "react";
import Image from "next/image";
// import { Disc } from "lucide-react";

const OperationDash = () => {
  const list = [
    {
      id: 1,
      title: "Full Cost Breakdown",
      desc: "Clear visibility across all cost components",
    },
    {
      id: 2,
      title: "Historical Cost Progression",
      desc: "Track cost movements over time",
    },
    {
      id: 3,
      title: "Sensitivity & Scenario Analysis",
      desc: "Test assumptions and cost drivers",
    },
    {
      id: 4,
      title: "Editable Simulator",
      desc: "Adjust inputs and recalculate instantly",
    },
    {
      id: 5,
      title: "Multi-Product & Process View",
      desc: "Compare products, grades, routes",
    },
    {
      id: 6,
      title: "Global Cost Benchmarks",
      desc: "Evaluate costs across regions",
    },
    {
      id: 7,
      title: "Digital Repository & Version Control",
      desc: "Centralized, auditable cost models",
    },
  ];

  return (
    <section className="stn-pad-x pt-10 md:pt-16 ">
      <h2 className="text-xl md:text-2xl stn-h2 text-center text-purple-1 font-normal mb-4 md:mb-12">
        {" "}
        <span className="font-normal bg-purple-1 px-2 py-1 mr-2 text-white">
          Bring clarity to production costs
        </span>
        — compare scenarios, validate suppliers, and drive stronger cost
        decisions with one unified digital model.
      </h2>
      <div className="relative">
        <ul className="list-disc sm:pl-9 px-4 relative w-full md:w-fit text-white z-3 divide-y-1 divide-white py-6 sm:py-16">
          {list.map((item, index) => {
            const isLastItem = index === list.length - 1;
            return (
              <li
                key={index}
                className={`flex items-baseline gap-4 ${
                  !isLastItem && "pb-5 mb-5"
                }`}
              >
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <div className="flex flex-col gap-4">
                  <p className="text-lg font-bold">{item.title}</p>
                  <p className="text-gray-5">{item.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="absolute inset-0 z-1 tranform-cost"></div>
        <div className="absolute inset-0 z-0">
          <Image
            src="/cost-model/transform.webp"
            alt="Transformation Banner"
            width={1186}
            height={651}
            unoptimized={true}
            className="w-full  h-full object-contain object-center"
          />
        </div>
      </div>
    </section>
  );
};

export default OperationDash;
