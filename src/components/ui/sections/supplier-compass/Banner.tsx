"use client";
import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import { useStaticPageData } from "@/hooks/useStaticPageData";

const Banner = () => {
  const apiBody = {
    slug: "supplier-compass",
  };
  const defaultH1Text = "Supplier Compass";
  const defaultBreadCrumb = "Supplier Compass";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );
  return (
    <section className="mb-0 supp-banner-main bg-top-center bg-cover bg-no-repeat">
      <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
        <div>
          <h1 className="stn-h1">{h1Text || "Supplier Compass"}</h1>
          <p className="max-w-2xl leading-7 my-3 md:my-4">
            Gain insights into suppliers by analysing performance, capacity,
            certifications, and risks. Optimize sourcing strategies and enhance
            procurement efficiency with data-driven decisions.
          </p>
        </div>
        <div>
          <BreadCrumbs className="py-2">
            <BreadCrumb href={"/"} name="Home" />
            <BreadCrumb href={"/service"} name="Service" />
            <BreadCrumb
              name={breadCrumb || "Supplier Compass"}
              isCurrent={true}
            />
          </BreadCrumbs>
        </div>
      </div>
    </section>
  );
};

export default Banner;

// const SupplierBenchmark = () => {
//     const prevRef = useRef(null);
//     const nextRef = useRef(null);

//     return (
//         <section className="stn-pad-x md:pb-14 xl:pr-0! pb-8">
//             <div className="flex flex-col md:flex-row gap-10">
//                 {/* Left Block */}
//                 <div className="flex flex-col min-w-[300px] max-w-sm justify-between md:items-start md:pr-10">
//                     <h2 className="font-serif text-purple-600 text-4xl md:text-5xl font-medium leading-tight mb-2 text-left">
//                         Supplier Benchmarking
//                     </h2>
//                     <p className="text-gray-700 text-base mb-5 leading-relaxed text-left">
//                         Compare suppliers across critical performance indicators to drive strategic sourcing and cost optimization.
//                     </p>
//                     <div className="flex gap-4 mt-6">
//                         <button
//                             ref={prevRef}
//                             className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded shadow transition hover:bg-purple-50"
//                             aria-label="Previous Slide"
//                         >
//                             <ArrowLeft className="w-6 h-6 text-purple-600" />
//                         </button>
//                         <button
//                             ref={nextRef}
//                             className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded shadow transition hover:bg-purple-50"
//                             aria-label="Next Slide"
//                         >
//                             <ArrowRight className="w-6 h-6 text-purple-600" />
//                         </button>
//                     </div>
//                 </div>

//                 {/* Swiper Cards */}
//                 <div className="w-full">
//                     <Swiper
//                         modules={[Navigation, Pagination, Autoplay]}
//                         navigation={false}
//                         slidesPerView={1}
//                         spaceBetween={25}
//                         autoplay={{
//                             delay: 4000,
//                             disableOnInteraction: false,
//                         }}
//                         loop={true}
//                         onSwiper={(swiper) => {
//                             setTimeout(() => {
//                                 if (
//                                     swiper?.params?.navigation &&
//                                     typeof swiper?.params?.navigation !== 'boolean'
//                                 ) {
//                                     swiper.params.navigation.prevEl = prevRef.current;
//                                     swiper.params.navigation.nextEl = nextRef.current;
//                                     swiper.navigation.init();
//                                     swiper.navigation.update();
//                                 }
//                             });
//                         }}
//                         breakpoints={{
//                             640: {
//                                 slidesPerView: 1,
//                             },
//                             900: {
//                                 slidesPerView: 2,
//                             },
//                             1280: {
//                                 slidesPerView: 3,
//                             },
//                         }}
//                     >
//                         {data.map((item) => (
//                             <SwiperSlide key={item.id}>
//                                 <div className="flex flex-col bg-white h-full shadow-none p-0 border-0">
//                                     <div className="relative w-full h-[190px] rounded-md overflow-hidden mb-4">
//                                         <Image
//                                             src={item.image}
//                                             alt={item.bold}
//                                             fill
//                                             className="object-cover"
//                                         />
//                                     </div>
//                                     <div className="flex flex-col px-2 sm:px-0">
//                                         <h3 className="font-serif text-lg md:text-xl font-semibold mb-2 text-black-1">
//                                             {item.bold}
//                                         </h3>
//                                         <p className="text-gray-700 text-base leading-relaxed">
//                                             {item.content}
//                                         </p>
//                                     </div>
//                                 </div>
//                             </SwiperSlide>
//                         ))}
//                     </Swiper>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default SupplierBenchmark;
