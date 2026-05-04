"use client";
import { FormProviderV2 } from "@/components/ui/common/forms/v2/FormProviderv2";
import FormV2 from "@/components/ui/common/forms/v2/FormV2";
// import {
//   HeadingSkeleton,
//   ImageSkeleton,
//   ParaSkeleton,
//   SkeletonContainer,
//   UlSkeleton,
// } from "@/components/ui/common/loader/LoaderV8";
import { InputFields } from "@/data/Inputs";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import { OBJECT } from "@/types";
import React from "react";
// import dynamic from "next/dynamic";
const defaultInputStyle = {
  containerClass: "",
  inputClass:
    "w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1",
  labelClass: "block text-black-2 mb-1",
  showClearButton: false,
};
const {
  firstName,
  lastName,
  country,
  phnNumber,
  businessEmail,
  companyName,
  designation,
  message,
  captcha,
} = InputFields;
const fields = [
  {
    name: firstName.name,
    label: firstName.label,
    placeholder: firstName.placeholder,
    apiField: "firstName",
    type: "text",
    value: "",
    required: true,
    customValidator: (value: string) =>
      value.trim() === "" ? "first Name is required" : null,
    style: defaultInputStyle,
  },
  {
    name: lastName.name,
    label: lastName.label,
    placeholder: lastName.placeholder,
    apiField: "lastName",
    type: "text",
    value: "",
    required: true,
    customValidator: (value: string) =>
      value.trim() === "" ? "Last Name is required" : null,
    style: defaultInputStyle,
  },
  {
    name: country.name,
    label: country.label,
    placeholder: country.placeholder,
    apiField: "Country",
    type: "country",
    value: "",
    required: true,
    style: {
      ...defaultInputStyle,
      showClearButton: false,
    },
  },
  {
    name: phnNumber.name,
    label: phnNumber.label,
    placeholder: phnNumber.placeholder,
    apiField: "MobileNumber",
    type: "phone",
    value: "",
    required: true,
    countryCodeRequired: true,
    customValidator: (value: string) =>
      value.trim() === "" ? "Mobile Number is required" : null,
    style: defaultInputStyle,
  },
  {
    name: businessEmail.name,
    label: businessEmail.label,
    placeholder: businessEmail.placeholder,
    apiField: "Email",
    type: "email",
    value: "",
    required: true,
    customValidator: (value: string) =>
      !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
    style: defaultInputStyle,
  },
  {
    name: companyName.name,
    label: companyName.label,
    placeholder: companyName.placeholder,
    apiField: "CompanyName",
    type: "text",
    value: "",
    required: true,
    style: defaultInputStyle,
  },
  {
    name: designation.name,
    label: designation.label,
    placeholder: designation.placeholder,
    apiField: "JobTitle",
    // apiField: "jobTitle",
    type: "text",
    value: "",
    required: true,
    style: defaultInputStyle,
  },
  {
    name: message.name,
    label: message.label,
    placeholder: message.placeholder,
    apiField: "SpecificRequest",
    type: "textarea",
    value: "",
    required: true,
    style: {
      ...defaultInputStyle,
      containerClass: "col-span-full",
    },
  },
  {
    name: captcha.name,
    label: captcha.label,
    placeholder: captcha.placeholder,
    apiField: "CaptchaInput",
    type: "captcha",
    captcha: "",
    // placeholder: "Enter captcha code",
    value: "",
    required: true,
    customValidator: (v: string) =>
      v.trim() === "" ? "Captcha is required" : null,
    parentClass: "captcha-requestsample",
    style: {
      inputClass: `border-0`,
      containerClass: "desk-sm:col-span-full",
    },
  },
];
const handleFormSubmit = async (body: OBJECT) => {
  // body[`ReportId`] = String("2" ?? 0);
  await fetchQuickFormAPI("contact", body);
};

const Client = () => {
  return (
    <FormProviderV2
      fields={fields}
      additionalData={{
        hiddenField: true,
        resourceName: "Cresol Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
        resourceCategory: "Manufacturing Report",
      }}
      buttonText="Send Message"
      apiEndpoint="/api/submit" // Update with your actual API endpoint
      onSubmit={handleFormSubmit}
      isCountryDataNeeded={true} // Indicate that this field is a phone input
      style={{
        gridCols: 2, // Single column for mobile, can be changed dynamically
        gap: 4, // Gap between fields
        SubmitbuttonClass:
          "w-full bg-purple-3 text-white py-3 rounded hover:bg-purple-43 transition",
      }}
    >
      <FormV2 />
    </FormProviderV2>
  );
};

export default Client;

// "use client";
// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import "swiper/css";
// import { ArrowDown, ArrowUp } from "lucide-react";
// import { API_COMMODITY_HOME_PAGE } from "@/types";
// import LineGraph from "@/components/ui/graphs/MyLine";

// type Props = {
//   commodityData: API_COMMODITY_HOME_PAGE;
// };

// const Client = (props: Props) => {
//   const {
//     commodityData: { CommodityPriceDatabase: commodityPriceDatabase = [] },
//   } = props;

//   const swiperArray = commodityPriceDatabase
//     .map((data) => {
//       const { ProductData } = data;
//       return ProductData;
//     })
//     .flat()
//     .map((product) => {
//       const { ProductName, Incoterm, cal_value, Region, Unit, price_index } =
//         product;

//       const trendIcon =
//         Number(cal_value) === 0 ? (
//           ""
//         ) : Number(cal_value) < 0 ? (
//           <ArrowDown size={15} color="var(--trend-up)" />
//         ) : (
//           <ArrowUp size={12} color="var(--trend-down)" />
//         );
//       const color =
//         Number(cal_value) === 0 ? "" : Number(cal_value) > 0 ? "red" : "green";
//       return {
//         name: ProductName,
//         price: price_index[0]?.NewPrice,
//         change: cal_value,
//         unit: Unit,
//         changeLabel: "% 6mo",
//         trendIcon: trendIcon,
//         color: color,
//         region: Region,
//         incoterm: Incoterm,
//         lineData: {
//           id: ProductName,
//           color:
//             color === "red"
//               ? "var(--trend-down)"
//               : color === "green"
//               ? "var(--trend-up)"
//               : "",
//           data: price_index.map((line) => {
//             return {
//               x: line.Date,
//               y: line.NewPrice,
//             };
//           }),
//         },
//       };
//     })
//     .filter((product) => !!product.price);

//   return (
//     <section className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col">
//       <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1  mb-6">
//         Market Review
//       </h2>

//       {/* Swiper - middle */}
//       <div className="w-full  relative">
//         <Swiper
//           modules={[Autoplay]}
//           autoplay={{ delay: 2000, disableOnInteraction: false }}
//           spaceBetween={16}
//           slidesPerView={1}
//           breakpoints={{
//             420: { slidesPerView: 1 },
//             640: { slidesPerView: 2 },
//             1024: { slidesPerView: 2.5 },
//             1280: { slidesPerView: 3.5 },
//           }}
//           loop={true}
//         >
//           {swiperArray.map((item, idx) => (
//             <SwiperSlide key={idx}>
//               <div className="bg-gray-1 border-1 border-gray-4 flex flex-col gap-4 items-start justify-between rounded-lg p-5  w-full h-full">
//                 <p className="text-black-1 text-lg font-medium basis-full truncate">
//                   {item.name}
//                 </p>
//                 <div className="flex gap-2 justify-between w-full">
//                   <div className="flex flex-col gap-2 basis-[40%]">
//                     <div className="flex justify-between gap-4">
//                       <div className="text-[17px] font-medium text-black-1">
//                         {item.price.toFixed(2)}
//                       </div>
//                       <div
//                         className={`flex  items-center text-${
//                           item.color === "red"
//                             ? "trend-down"
//                             : item.color === "green"
//                             ? "trend-up"
//                             : ""
//                         } text-[17px] font-medium`}
//                       >
//                         <p>{item.change}</p>
//                         {item.trendIcon}
//                       </div>
//                     </div>
//                     <div className="flex justify-between items-center gap-4">
//                       <div className="text-base text-black-3-1">
//                         {item.unit}
//                       </div>
//                       <div className="text-base text-black-3-1 truncate">
//                         {item.changeLabel}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="basis-[50%]">
//                     {item.color !== "" ? (
//                       <LineGraph
//                         data={[item.lineData]}
//                         colors={{ datum: "color" }}
//                         pointSize={0}
//                         enableGridX={false}
//                         enableGridY={false}
//                         axisBottom={null}
//                         axisLeft={null}
//                       />
//                     ) : (
//                       <div className="w-full border border-black-1 mt-3"></div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// };

// export default Client;
// {
//   /* <div className="flex justify-between items-center gap-4">
//   <div className="text-base text-black-3-1">
//     {item.region}
//   </div>
//   <div className="text-base text-black-3-1">
//     {item.incoterm}
//   </div>
// </div> */
// }
// {
//   /* <svg
//   xmlns="http://www.w3.org/2000/svg"
//   width="127"
//   height="38"
//   viewBox="0 0 127 38"
//   fill="none"
// >
//   <path
//     d="M1 35.5L15.5028 13.1571L26.5525 35.5L36.9116 18.9857H45.1989H51.4144L67.2983 13.1571L85.2541 8.3L99.0663 18.9857L126 1.5"
//     stroke="#32C08B"
//     strokeWidth="2"
//   />
// </svg> */
// }

// // const cardData = [
// //   {
// //     name: "Aluminum",
// //     price: "3.98",
// //     change: "-5.6",
// //     unit: "USD/Pound",
// //     changeLabel: "% W-0-W",
// //   },
// //   {
// //     name: "Aluminum",
// //     price: "3.98",
// //     change: "-5.6",
// //     unit: "USD/Pound",
// //     changeLabel: "% W-0-W",
// //   },
// //   {
// //     name: "Aluminum",
// //     price: "3.98",
// //     change: "-5.6",
// //     unit: "USD/Pound",
// //     changeLabel: "% W-0-W",
// //   },

// //   {
// //     name: "Aluminum",
// //     price: "3.98",
// //     change: "-5.6",
// //     unit: "USD/Pound",
// //     changeLabel: "% W-0-W",
// //   },
// // ];
