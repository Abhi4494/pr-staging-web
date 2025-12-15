"use client";
import React from "react";
import Image from "next/image";
// import { Disc } from "lucide-react";

const OperationDash = () => {

  const list = [
    {
      id: 1,
      title: "Export Multiple Products",
      desc: "Standardised format and size variants",
    },
    {
      id: 2,
      title: "Access Global Data",
      desc: "Standardised format and size variants",
    },
    {
      id: 3,
      title: "Industry Approved Grades",
      desc: "Standardised format and size variants",
    },
    {
      id: 4,
      title: "Multiple Time Periods",
      desc: "Standardised format and size variants",
    },
    {
      id: 5,
      title: "Editable Stimulator",
      desc: "Standardised format and size variants",
    },
    {
      id: 6,
      title: "Refresh",
      desc: "Standardised format and size variants",
    },
    {
      id: 7,
      title: "Various Process",
      desc: "Standardised format and size variants",
    },
  ];

  return (
    <section className="stn-pad-x pt-10 md:pt-16 ">
      <h2 className="text-xl md:text-2xl stn-h2 text-center text-purple-1 font-normal mb-4 md:mb-12">
        {" "}
        <span className="font-normal bg-purple-1 px-2 py-1 mr-2 text-white">
          Transform your operations
        </span>
        with our tool—helping you optimize costs, streamline processes, and
        achieve up to 3X savings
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
