"use client";
import React from "react";
// import Image from "next/image";
import { Category } from "@/interfaces";
import ImageComp from "../../common/defaults/ImageComp";
import { isEven } from "@/utils/helpers";
import Btn from "../../common/Btn";

type Props = {
  categories: Category[];
};

const IndustriesGrid = (props: Props) => {
  const { categories } = props;
  const category1 = categories[0] || null;
  const category2 = categories[1] || null;
  const category3 = categories[2] || null;
  const category4 = categories[3] || null;

  const restOfCategories = categories.slice(4, categories.length) || null;
  const isRestEven = isEven(restOfCategories.length);
  const lastCategory = isRestEven
    ? null
    : restOfCategories[restOfCategories.length - 1] || null;
  const rowCategories = lastCategory
    ? restOfCategories.slice(0, restOfCategories.length - 1) || null
    : restOfCategories || null;

  const style = {
    background:
      "linear-gradient(0deg, rgba(0, 0, 0, 0.90) 0%, rgba(0, 0, 0, 0.50) 50%, rgba(0, 0, 0, 0.00) 100%)",
  };

  const blur = <div style={style} className=" absolute w-full h-full"></div>;
  const link = (url: string) => `/industries/${url}`;

  return (
    <section className="stn-pad-x mb-0 py-[25px] md:py-[40px] space-y-6">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 w-full">
        {/* Large main card */}
        {category1 && (
          <Btn
            href={link(category1.Url)}
            pressScale={0.98}
            className="relative col-span-1 md:col-span-2 h-[370px] md:h-[400px] rounded-xl overflow-hidden"
          >
            {blur}
            <ImageComp
              src={category1.CategoryImage}
              alt={category1.CategoryName}
              width={500}
              height={500}
              defaultClassName="w-full h-full"
            />
            {/* <div className="absolute inset-0 bg-black/35 md:bg-black/30" /> */}
            <div className="absolute bottom-7 left-7 right-7 z-10">
              <h2 className="text-white stn-h2 main-inter mb-1">
                {/* {CARD_DATA[0].title} */}
                {category1.CategoryName}
              </h2>
              {category1.ShortDescription && (
                <p className="text-gray-5 text-base md:text-lg text-justify leading-relaxed">
                  {category1.ShortDescription || ""}
                </p>
              )}
            </div>
          </Btn>
        )}

        {/* Left card */}
        {category2 && (
          <Btn
            href={link(category2.Url)}
            pressScale={0.98}
            className="relative rounded-xl overflow-hidden" //h-[170px] md:h-[500px]
          >
            {blur}
            <ImageComp
              src={category2.CategoryImage}
              alt={category2.CategoryName}
              width={500}
              height={500}
              defaultClassName="w-full h-full"
            />
            {/* <div className="absolute inset-0 bg-black/30" /> */}
            <div className="absolute bottom-5 left-5 right-5">
              <h2 className="text-white font-semibold main-inter text-xl lg:text-2xl  mb-1">
                {/* {CARD_DATA[1].title} */}
                {category2.CategoryName}
              </h2>
              {category2.ShortDescription && (
                <p className="text-gray-5 text-base leading-relaxed text-justify line-clamp-2">
                  {category2.ShortDescription || ""}
                </p>
              )}
            </div>
          </Btn>
        )}

        {/* Right 2 stacked cards */}
        <div className="flex flex-col gap-4 md:h-full h-[340px]">
          {category3 && (
            <Btn
              href={link(category3.Url)}
              pressScale={0.98}
              className="relative h-[85px] md:h-[400px] rounded-xl overflow-hidden flex-1"
            >
              {blur}
              <ImageComp
                src={category3.CategoryImage}
                alt={category3.CategoryName}
                width={500}
                height={500}
                defaultClassName="w-full h-full"
              />
              {/* <div className="absolute inset-0 bg-black/30" /> */}
              <div className="absolute bottom-3 left-4 right-4">
                <h2 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                  {/* {CARD_DATA[2].title} */}
                  {category3.CategoryName}
                </h2>
                {category3.ShortDescription && (
                  <p className="text-gray-5 text-base leading-relaxed text-justify line-clamp-2">
                    {category3.ShortDescription || ""}
                  </p>
                )}
              </div>
            </Btn>
          )}
          {category4 && (
            <Btn
              href={link(category4.Url)}
              pressScale={0.98}
              className="relative h-[85px] md:h-[400px] rounded-xl overflow-hidden flex-1"
            >
              {blur}
              <ImageComp
                src={category4.CategoryImage}
                alt={category4.CategoryName}
                width={500}
                height={500}
                defaultClassName="w-full h-full"
              />
              {/* <div className="absolute inset-0 bg-black/30" /> */}
              <div className="absolute bottom-3 left-4 right-4">
                <h2 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                  {/* {CARD_DATA[3].title} */}
                  {category4.CategoryName}
                </h2>
                {category4.ShortDescription && (
                  <p className="text-gray-5 text-base leading-relaxed text-justify line-clamp-2">
                    {category4.ShortDescription || ""}
                  </p>
                )}
              </div>
            </Btn>
          )}
        </div>
      </div>

      {Array.isArray(rowCategories) && rowCategories.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
          {rowCategories.map((category, index, arr) => {
            // Determine whether we're on an odd or even row (based on idx)
            const isEvenRow = Math.floor(index / 2) % 2 === 0;

            // Apply col-span classes based on the row
            const colClass =
              arr.length >= 2
                ? isEvenRow
                  ? index % 2 === 0
                    ? "col-span-4"
                    : "col-span-8"
                  : index % 2 === 0
                  ? "col-span-8"
                  : "col-span-4"
                : "col-span-full";
            return (
              <Btn
                href={link(category.Url)}
                key={index}
                pressScale={0.98}
                className={`relative col-span-1 md:${colClass} rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]`}
              >
                {blur}
                <ImageComp
                  src={category.CategoryImage}
                  alt={category.CategoryName}
                  width={500}
                  height={500}
                  defaultClassName="w-full h-full"
                />
                {/* <div className="absolute inset-0 bg-black/35" /> */}
                <div className="absolute left-0 bottom-0 p-4 w-full">
                  <h2 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                    {/* {CARD_DATA[4].title} */}
                    {category.CategoryName}
                  </h2>
                  {category.ShortDescription && (
                    <p className="text-gray-5 text-base leading-relaxed text-justify line-clamp-2">
                      {category.ShortDescription || ""}
                    </p>
                  )}
                </div>
              </Btn>
            );
          })}
        </div>
      )}

      {lastCategory && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
          <Btn
            href={link(lastCategory.Url)}
            pressScale={0.98}
            className="col-span-1 md:col-span-12 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]"
          >
            {blur}
            <ImageComp
              src={lastCategory.CategoryImage}
              alt={lastCategory.CategoryName}
              width={500}
              height={500}
              defaultClassName="w-full h-full"
            />
            {/* <div className="absolute inset-0 bg-black/35" /> */}
            <div className="absolute left-0 bottom-0 p-4 w-full">
              <h2 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                {lastCategory.CategoryName}
              </h2>
              {lastCategory.ShortDescription && (
                <p className="text-gray-5 text-base md:text-lg  leading-relaxed text-justify line-clamp-2">
                  {lastCategory.ShortDescription || ""}
                </p>
              )}
            </div>
          </Btn>
        </div>
      )}
    </section>
  );
};

export default IndustriesGrid;

// const CARD_DATA = [
//   {
//     image: "/industries/agriculture.webp",
//     title: "Agriculture, Farming and Commodity",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
//     large: true,
//   },
//   {
//     image: "/industries/chemicals.webp",
//     title: "Chemicals",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant...",
//   },
//   {
//     image: "/industries/energy.webp",
//     title: "Energy, Metals and Minerals",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant...",
//   },
//   {
//     image: "/industries/food.webp",
//     title: "Food and Beverages",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
//   },
//   {
//     image: "/industries/healthcare.webp",
//     title: "Healthcare",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs...",
//   },
//   {
//     image: "/industries/flavors.webp",
//     title: "Flavors and Fragrances",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
//   },
//   {
//     image: "/industries/machinery.webp",
//     title: "Machinery, Electronics and Durables",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
//   },
//   {
//     image: "/industries/operating.webp",
//     title: "Operating Costs, Logistics and Utilities",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant...",
//   },
//   {
//     image: "/industries/packaging.webp",
//     title: "Packaging",
//     desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
//   },
// ];

//   <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
//     {/* Left Card */}
//     <div className="col-span-1 md:col-span-4 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
//       <Image
//         src={CARD_DATA[4].image}
//         alt={CARD_DATA[4].title}
//         fill
//         className="object-cover"
//         priority
//       />
//       {/* <div className="absolute inset-0 bg-black/35" /> */}
//       <div className="absolute left-0 bottom-0 p-4 w-full">
//         <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
//           {CARD_DATA[4].title}
//         </h3>
//         <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">
//           {CARD_DATA[4].desc}
//         </p>
//       </div>
//     </div>
//     {/* Right Card */}
//     <div className="col-span-1 md:col-span-8 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
//       <Image
//         src={CARD_DATA[5].image}
//         alt={CARD_DATA[5].title}
//         fill
//         className="object-cover"
//         priority
//       />
//       {/* <div className="absolute inset-0 bg-black/35" /> */}
//       <div className="absolute left-0 bottom-0 p-4 w-full">
//         <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
//           {CARD_DATA[5].title}
//         </h3>
//         <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">
//           {CARD_DATA[5].desc}
//         </p>
//       </div>
//     </div>
//   </div>
//   <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
//     <div className="col-span-1 md:col-span-8 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
//       <Image
//         src={CARD_DATA[6].image}
//         alt={CARD_DATA[6].title}
//         fill
//         className="object-cover"
//         priority
//       />
//       {/* <div className="absolute inset-0 bg-black/35" /> */}
//       <div className="absolute left-0 bottom-0 p-4 w-full">
//         <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
//           {CARD_DATA[6].title}
//         </h3>
//         <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">
//           {CARD_DATA[6].desc}
//         </p>
//       </div>
//     </div>

//     {/* Left Card */}
//     <div className="col-span-1 md:col-span-4 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
//       <Image
//         src={CARD_DATA[7].image}
//         alt={CARD_DATA[7].title}
//         fill
//         className="object-cover"
//         priority
//       />
//       {/* <div className="absolute inset-0 bg-black/35" /> */}
//       <div className="absolute left-0 bottom-0 p-4 w-full">
//         <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
//           {CARD_DATA[7].title}
//         </h3>
//         <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">
//           {CARD_DATA[7].desc}
//         </p>
//       </div>
//     </div>
//     {/* Right Card */}
//   </div>
