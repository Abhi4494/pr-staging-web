
// import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
// import FormV2 from "@/components/ui/common/forms/v2/FormV2";
// // import {
// //   HeadingSkeleton,
// //   ImageSkeleton,
// //   ParaSkeleton,
// //   SkeletonContainer,
// //   UlSkeleton,
// // } from "@/components/ui/common/loader/LoaderV8";
// import { InputFields } from "@/data/Inputs";
// import { fetchQuickFormAPI } from "@/lib/forms/api";
// import { OBJECT } from "@/types";
import { IS_ENV_LOCAL } from "@/utils/helpers";
import { notFound } from "next/navigation";
import Client from "./client";
// import Client from "./client";

async function Test() {
  if (!IS_ENV_LOCAL) {
    notFound();
  }



  return (
    <div className={`stn-pad-x mx-20 my-5`}>
      <Client />
      testing vercel live
    </div>
  );

  // return (
  //   <>
  //     <div className="max-w-full h-full relative">
  //       {/* <Client /> */}
  //       <div className="py-6 text-center">Form</div>
  //       {/* <SkeletonContainer className="flex flex-col gap-2">
  //         <HeadingSkeleton />
  //         <ImageSkeleton />
  //         <ParaSkeleton line={4} />
  //         <UlSkeleton line={4} className="" />
  //       </SkeletonContainer> */}
  //     </div>
  //   </>
  // );
}

export default Test;

// let commodityData: API_COMMODITY_HOME_PAGE = { CommodityPriceDatabase: [] };
// const resp = await fetchCommodityDashboardApi();
// if (resp && resp.statusCode === 200 && resp.data) {
//   commodityData = resp.data;
// }
