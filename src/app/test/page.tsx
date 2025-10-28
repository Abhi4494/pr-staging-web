import { fetchCommodityDashboardApi } from "@/lib/homepage/api";
import { API_COMMODITY_HOME_PAGE } from "@/types";
import { IS_ENV_LOCAL } from "@/utils/helpers";
import { notFound } from "next/navigation";
import Client from "./client";
// import LineGraph from "@/components/ui/graphs/MyLine";

async function Test() {
  let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
  const resp = await fetchCommodityDashboardApi();
  if (resp && resp.statusCode === 200 && resp.data) {
    commodityData = resp.data;
  }

  if (!IS_ENV_LOCAL) {
    notFound();
  }
  return (
    <>
      <div>
        <Client commodityData={commodityData} />
        {/* <div className="h-screen w-full p-10">
          <LineGraph data={data}  pointSize={10} />
        </div> */}
      </div>
    </>
  );
}

export default Test;

// // "use client";
// // // import { notFound } from "next/navigation";
// // import React, { useState } from 'react';
// // import { X } from 'lucide-react';

// import ImageComp from "@/components/ui/common/defaults/ImageComp";
// import { Category } from "@/interfaces";
// import { fetchCategories } from "@/lib/common/api";
// import { notFound } from "next/navigation";

// // const FILTERS = [
// //   { label: 'All' },
// //   { label: 'Prefeasibility Reports' },
// //   { label: 'Plant Project Reports' },
// //   { label: 'Forecasting' },
// //   { label: 'Manufacturing' },
// // ];

// // function Test() {
// //   const [active, setActive] = useState("Prefeasibility Reports");
// //   return (
// //     <div className="flex gap-3 flex-wrap bg-transparent py-10 stn-pad-x">
// //       {FILTERS.map((filter) => (
// //         <button
// //           key={filter.label}
// //           className={`flex items-center px-7 py-2 rounded-md font-normal
// //             ${active === filter.label
// //               ? 'border-2 border-purple-1 bg-white text-purple-1 relative'
// //               : 'bg-gray-6/10 border-2 border-transparent text-gray-6'
// //             }
// //             transition focus:outline-none`}
// //           onClick={() => setActive(filter.label)}
// //         >
// //           <span className="mr-2">{filter.label}</span>
// //           {active === filter.label && filter.label !== 'All' && (
// //             <span
// //               className="ml-1 text-purple-1 cursor-pointer"
// //               onClick={(e) => {
// //                 e.stopPropagation();
// //                 setActive('All');
// //               }}
// //               tabIndex={0}
// //             >
// //               <X size={20} />
// //             </span>
// //           )}
// //         </button>
// //       ))}
// //     </div>
// //   );
// // };

// // export default Test;

// async function industriesListing() {
//   const response = await fetchCategories();
//   if (!response) return notFound();
//   const categories = Array.isArray(response.data) ? response.data : [];
//   const isCategoriesEmpty = categories.length === 0;

//   return (
//     <>
//       <div>
//         {isCategoriesEmpty ? (
//           <></>
//         ) : (
//           <div className="space-y-4 p-4">
//             {categories.map((category: Category, index: number) => {
//               return (
//                 <div key={index} className="relative rounded-2xl">
//                   <div className="w-full h-full rounded-2xl absolute z-1 bg-black/50"></div>
//                   <ImageComp
//                     src={category.CategoryIcon}
//                     width={500}
//                     height={500}
//                     alt=""
//                     customClassName="w-full h-full rounded-2xl absolute z-0"
//                     customImageClassName="w-full h-full rounded-2xl absolute"
//                   />
//                   <div className="relative z-2 text-white flex flex-col justify-center p-4">
//                     <p>id: {category.CategoryId}</p>
//                     <p>name: {category.CategoryName}</p>
//                     <p>
//                       pricetrendproductCount: {category.PricetrendproductCount}
//                     </p>
//                     <p>mrrReportCount: {category.mrrReportCount}</p>
//                     <p>productCount: {category.productCount}</p>
//                     <p>link: {category.Url}</p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// export default industriesListing;
