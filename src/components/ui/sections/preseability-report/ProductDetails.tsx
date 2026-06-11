"use client";
import { ProductDetailsData } from "@/types";
import Image from "next/image";
import React from "react";
// Localized PCR-product chrome (2026-06-11). Only the "Product Details" heading
// has a matching `static_words` key here; the dangerouslySetInnerHTML body is
// already translated server-side. Threaded from the localized page.tsx ONLY —
// the EN page passes nothing → undefined → English literal (byte-identical).
import type { PCRStaticWords } from "@/lib/pcr/lang";

// interface ProductDetailsProps {
//   data: ProductDetailsData;
// }

type props = {
  productName: string;
  reportDetails?: string | TrustedHTML;
  // undefined on EN → "Product Details" English literal below.
  staticWords?: PCRStaticWords;
};

function ProductDetails({ productName, reportDetails, staticWords }: props) {
  const data: ProductDetailsData = {
    productName: productName,
    scope: {
      manufacturingProcess: "Process Flow, Material Flow, Material Balance",
      variableCost: "Raw Material, Utilities, Other Variable Costs",
      rawMaterialSpec:
        "Raw Material Consumption, Product and Co-Product Generation",
      fixedCost:
        "Labor Requirements and Wages, Overhead Expenses, Maintenance Charges, Other Fixed Costs",
      landSiteCost:
        "Offsite/Civil Works, Equipment Cost, Auxiliary Equipment Costs, Contingency, Engineering and Consulting Charges, Working Capital",
      financialCost: "Interest on Working Capital, Interest on Loans",
      otherCost: "Depreciation Charges, General Sales and Admin Cost",
    },
    meta: {
      currency: "USD (Data can also be provided in the local currency)",
      customizationScope:
        "The report can be customized as per the requirement of the customer",
      postSaleSupport:
        "10-12 weeks of post-purchase analyst support after report delivery for any queries from the deliverable",
      deliveryFormat:
        "PDF and Excel format through email (editable version in PPT/Word format of the report can also be provided on special request)",
    },
  };
  if (false) console.log(data);
  return (
    <>
      {!!reportDetails && (
        <section className="product-detail-section pt-5 scroll-m-[140px] bg-gray-1 pb-8 pcr-key-insights-table">
          <div className="bg-gray-1 stn-pad-x py-6">
            <h2 className="text-center stn-h2 text-purple-3 mb-6">
              {/* Localized (2026-06-11); EN → English literal. */}
              {staticWords?.product_details || "Product Details"}
            </h2>
            <div className="key-in-image-area relative">
              <Image
                src="/key-bg.webp"
                alt="Descriptive alt text"
                width={500}
                height={300}
                className="rounded-xl absolute  object-cover w-full  h-full"
                priority
              />

              <div className="relative table-area-main top-2 p-2.5 md:p-8 w-full text-justify">
                {/* <p>Product Title</p>
                  {data.productName && <h3>{data.productName} </h3>} */}
                <div
                  className="table-area"
                  dangerouslySetInnerHTML={{
                    __html: reportDetails as TrustedHTML,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default ProductDetails;

//{/*Do not Remove below code*?}
// <div className="pd-container space-y-4 hidden">
//   <div className="heading-reg stn-pad-x py-4">
//     <h2 className="stn-pad-x stn-h2 font-normal! text-purple-1 text-center border-0 border-dark-purple-1">
//       {data.productName} Report Details
//     </h2>
//   </div>
//   <div className="stn-pad-x space-y-6">
//     {/* Header */}
//     {/* <div className="text-left">
//     <span className="text-sm text-blue-4">Product Name</span>
//     <h3 className="stn-h3 text-blue-4">{data.productName}</h3>
//   </div> */}

//     {/* Scope Section */}
//     {false && (
//       <div className="bg-blue-4 text-white rounded-lg">
//         <div className="pd-back-img p-4">
//           <h3 className="text-2xl">Scope</h3>
//           <div className="grid md:grid-cols-2 gap-6 md:p-6 p-4">
//             <div className="">
//               <p className="text-lg md:text-2xl font-medium">
//                 Manufacturing Process :
//               </p>
//               <p className="text-gray-5">
//                 {data.scope.manufacturingProcess}
//               </p>
//             </div>
//             <div className="">
//               <p className="text-lg md:text-2xl font-medium">
//                 Variable Cost :
//               </p>
//               <p className="text-gray-5">{data.scope.variableCost}</p>
//             </div>
//             <div className="">
//               <p className="text-lg md:text-2xl font-medium">
//                 Raw Material and Product Specification :
//               </p>
//               <p className="text-gray-5">
//                 {data.scope.rawMaterialSpec}
//               </p>
//             </div>
//             <div className="">
//               <p className="text-lg md:text-2xl font-medium">
//                 Fixed Cost :
//               </p>
//               <p className="text-gray-5 xl:w-[70%]">
//                 {data.scope.fixedCost}
//               </p>
//             </div>
//             <div className="row-span-2">
//               <p className="text-lg md:text-2xl font-medium">
//                 Land and Site Cost :
//               </p>
//               <p className="text-gray-5 w-50">
//                 {data.scope.landSiteCost}
//               </p>
//             </div>
//             <div className="">
//               <p className="text-lg md:text-2xl font-medium">
//                 Financial Cost :
//               </p>
//               <p className="text-gray-5">
//                 {data.scope.financialCost}
//               </p>
//             </div>
//             <div className="">
//               <p className="text-lg md:text-2xl font-medium">
//                 Other Cost :
//               </p>
//               <p className="text-gray-5">{data.scope.otherCost}</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     )}

//     {/* Meta Section */}
//     {false && (
//       <div className="flex md:flex-row gap-4 desk-sm:flex-wrap text-left">
//         <div className="space-y-2 basis-full md:flex-[1_1_40%] xl:basis-[20%] px-4 py-6 rounded-md bg-blue-4">
//           <h3 className="font-medium text-lg text-white">Currency</h3>
//           <p className="text-sm text-white">{data.meta.currency}</p>
//         </div>
//         <div className="space-y-2 basis-full md:flex-[1_1_40%] xl:basis-[20%] px-4 py-6 rounded-md bg-blue-4">
//           <h3 className="font-medium text-lg text-white">
//             Customization Scope
//           </h3>
//           <p className="text-sm text-white">
//             {data.meta.customizationScope}
//           </p>
//         </div>
//         <div className="space-y-2 basis-full md:flex-[1_1_40%] xl:basis-[30%] px-4 py-6 rounded-md bg-blue-4">
//           <h3 className="font-medium text-lg text-white">
//             Post-Sale Analysts Report
//           </h3>
//           <p className="text-sm text-white">
//             {data.meta.postSaleSupport}
//           </p>
//         </div>
//         <div className="space-y-2 basis-full md:flex-[1_1_40%] xl:basis-[30%] px-4 py-6 rounded-md bg-blue-4">
//           <h3 className="font-medium text-lg text-white">
//             Delivery Format
//           </h3>
//           <p className="text-sm text-white">
//             {data.meta.deliveryFormat}
//           </p>
//         </div>
//       </div>
//     )}
//   </div>
//   <div
//     className="pcr-product-report-detail report-detail stn-pad-x"
//     dangerouslySetInnerHTML={{ __html: reportDetails ?? "" }}
//   ></div>
// </div>
