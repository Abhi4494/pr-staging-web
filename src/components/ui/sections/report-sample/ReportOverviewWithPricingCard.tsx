// "use client";

// import React from "react";
// import PricingCard from "../../common/PricingCard";
// import ReportOverview from "./ReportOverview";
// import ReportSample from "./ReportSample";
// import ReportSummary from "./ReportSummary";
// import { useRouter } from "next/navigation";
// // import { useRouter } from "next/router";

// type ReportApiData = Record<string, unknown>;

// type Props = {
//   report: ReportApiData;
//   pricingDetails: Record<string, string | number>[];
//   slug?: string;
// };

// const navTabsList = [
//   {
//     id: 1,
//     label: "report summary",
//     classNames: "rounded-ss-xl",
//     href:"",
//   },
//   {
//     id: 2,
//     label: "Request sample",
//     classNames: "",
//     href:"requestsample",
//   },
// ];

// function ReportOverviewWithPricingCard({
//   report,
//   pricingDetails,
//   slug,
// }: Props) {
//   const [displayPayementMethods, setDisplayMethods] =
//     React.useState<unknown>(true);

//   // const pathName = usePathname();
//   const router = useRouter(); // Get the router object

//   const handleButtonClick = (buttonText: string) => {
//     // Get the current URL path
//     // const currentPath = pathName.split("/").slice(0,3).join("/"); // E.g., "/abc"
//     const currentSlugPathName = `/cost-analysis/${slug}`;

//     // Construct the new URL by appending the button text
//     const newPath = `${currentSlugPathName}/${buttonText}`;

//     // Use router.push or router.replace with shallow routing to update the URL
//     router.replace(newPath, undefined);
//   };

//   return (
//     <>
//       <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-8 flex flex-col">
//         <ReportOverview tabs={navTabsList} onTabChange={setDisplayMethods} handleTabClick={handleButtonClick}>
//           <ReportSummary
//             // tab={1}
//             className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
//             report={report}
//           />
//           <ReportSample
//             // tab={2}
//             className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
//           />
//         </ReportOverview>
//       </div>
//       <div className="col-span-12 lg:col-span-4 xl:col-span-3 tab-lg:px-[36px] tab-sm:px-4 mt-0">
//         <PricingCard
//           pricingDetails={pricingDetails}
//           displayPayementMethods={Boolean(displayPayementMethods)}
//         />
//       </div>
//     </>
//   );
// }

// export default ReportOverviewWithPricingCard;
