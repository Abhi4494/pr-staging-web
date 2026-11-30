import ImageComp from "../../common/defaults/ImageComp";
import Btn from "../../common/Btn";
import { API_PCR_Reports_List_TYPE, REF } from "@/types";
import React from "react";
import Icon from "@/components/svgs";
import CustomLoader from "../../common/loader/LoaderV5";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import NoSearchResults from "../../common/defaults/NoSearchResults";

interface Props {
  reports: API_PCR_Reports_List_TYPE[];
  isLoading?: boolean;
  ref?: REF<HTMLDivElement | null>;
}

function Card({ report }: { report: API_PCR_Reports_List_TYPE }) {
  const price = {
    old: Number(report.discount_percent) ? Number(report.price) : undefined,
    current: Number(report.discount_percent)
      ? (Number(report.price) * (100 - Number(report.discount_percent))) / 100
      : Number(report.price),
  };

  return (
    <div className="flex py-4 xl:pt-8 xl:pb-0 report-gradient">
      <div className="h-full xl:min-w-[190px] mob-md:max-w-[90px]">
        {
          <ImageComp
            src={"/report-sec-img.webp"}
            width={500}
            height={500}
            alt="Report Cover"
            defaultImageClassName="w-full h-full object-contain"
          />
        }
      </div>
      <div className="flex-1 space-y-4">
        <p className="font-medium text-black-1 text-lg md:text-2xl">
          {String(report.ShortName)}
        </p>
        <p className="text-black-2 mt-1 line-clamp-3 xl:pr-4">
          {String(report.ShortDescription)}
        </p>
        <div className="flex flex-col lg:flex-row justify-between gap-4 mt-2 pr-4">
          {/* <p className="text-purple-2 mt-1">{report.details}</p> */}
          <div className="flex flex-col mt-2">
            <span className="text-purple-1">Basic Report From</span>
            <div className="text-lg">
              {price.old && (
                <span className="line-through text-trend-down mr-1">
                  $ {Number(price.old).toFixed(2)} USD
                </span>
              )}
              <span className="text-black-1">
                {price.current
                  ? `$ ${price.current.toFixed(2)} USD`
                  : "price not available"}
              </span>
            </div>
          </div>
          <div className="flex md:items-center flex-col md:flex-row gap-2">
            <Btn
              href={`/cost-analysis/${report.Url}/requestsample`}
              pressScale={0.97}
              className="flex justify-center mob-sm:text-xs gap-2 py-3 sm:px-5 bg-white hover:bg-purple-1 rounded-xl text-purple-1 hover:text-white hover:border-white border border-purple-1"
            >
              {" "}
              <Icon name="downloadDocument" className="hidden" />{" "}
              <span>Request Free Sample</span>
            </Btn>
            <Btn
              href={`/cost-analysis/${report.Url}`}
              pressScale={0.97}
              className="text-center mob-sm:text-xs py-3 px-5 bg-purple-1 hover:bg-white rounded-xl text-white hover:text-purple-1 hover:border-purple-1 border border-transparent"
            >
              View More
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function PCRCardsList(props: Props) {
  const { reports, isLoading, ref } = props;

  return (
    <>
      <section className="mb-0 md:space-y-8 space-y-4">
        <div ref={ref} className="bg-gray-4 stn-pad-x py-4 leading-12">
          <h2 className="stn-h2 font-normal text-purple-2 pl-4 border-l border-dark-purple-1">
            Production Cost Reports
          </h2>
        </div>

        <div className="stn-pad-x pb-8">
          <div className="flex flex-col md:flex-col gap-8">
            {!isLoading ? (
              isArrayValidAndNotEmpty(reports) ? (
                reports.map((report, index) => {
                  return <Card key={index} report={report} />;
                })
              ) : (
                <div className="p-2 col-span-full flex items-center justify-center text-center">
                  <NoSearchResults />
                </div>
              )
            ) : (
              <div className="p-6 col-span-full text-center flex justify-center">
                <CustomLoader />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default PCRCardsList;

// {/* <div
//       //   key={index}
//       className="w-full report-gradient rounded-3xl px-4 py-5 md:py-6 md:px-6 flex flex-col md:flex-row items-center gap-6 md:gap-8 shadow-sm"
//     >
//       {/* Image */}
//       <div className="flex-shrink-0 flex items-center justify-center w-[110px] md:w-[130px]">
//         <div className="w-[110px] md:w-[130px]">
//           <ImageComp
//             // src={report}
//             src={"/report-sec-img.webp"}
//             alt="Production Cost Report"
//             width={130}
//             height={180}
//             className="w-full h-auto object-contain overflow-hidden"
//             priority
//           />
//         </div>
//       </div>

//       {/* Content */}
//       <div className="flex flex-col flex-1 w-full">
//         <div className="text-xl md:text-2xl font-medium text-black mb-2">
//           <p>{report.ShortName}</p>
//         </div>
//         <div className="text-black-2 text-base leading-relaxed mb-4">
//           <p>{report.ShortDescription}</p>
//         </div>
//         <div className="new-report">
//           <span className="text-sm md:text-base text-purple-1 font-medium select-none">
//             Basic Report From
//           </span>
//         </div>
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 w-full">
//           <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-5">
//             {price.old && (
//               <span className="text-sm md:text-base text-trend-down line-through">
//                 $ {price.old} USD
//               </span>
//             )}
//             <span className="text-sm md:text-base text-black font-normal">
//               $ {price.current} USD
//             </span>
//           </div>
//           <div className="flex flex-wrap md:flex-nowrap gap-3 mt-2 md:mt-0">
//             <Link
//               href="#"
//               className="inline-flex items-center px-5 py-2 rounded-xl border border-purple-1 bg-white hover:bg-purple-2 text-purple-1 font-normal text-base hover:text-white transition-all duration-200 group"
//             >
//               <FileDown
//                 className="w-5 h-5 mr-2 text-purple-1 group-hover:text-white"
//                 strokeWidth={2}
//               />
//               Download Free Sample
//             </Link>

//             <Link
//               href="#"
//               className="inline-flex items-center justify-center px-8 py-2 rounded-xl bg-purple-1 hover:bg-purple-2 text-white font-normal text-base transition-all duration-200"
//             >
//               View More
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div> */}
