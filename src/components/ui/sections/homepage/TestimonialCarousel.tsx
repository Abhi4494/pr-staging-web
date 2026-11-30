"use client";

import React from "react";
import { fetchTestimonials } from "@/lib/common/api";
import StaticTestimonial from "../../common/testimonials/StaticTestimonials";
import TestimonialCarouselSkeleton from "./skeletons/TestimonialCarouselSkeleton";

export type TestimonialApiData = {
  index: number;
  Name: string;
  Rating: number;
  Content: string;
  ImageUrl: string;
  Designation: string;
  CreatedDate: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  image: string;
  message: string;
  date: string;
};

// 2026-05-06 — V3-port (homepage SSR/Suspense pass).
// `initialTestimonials` lets ServerSections.tsx fetch + map the API
// response on the server and pass already-shaped data; the client fetch
// + mapping below is skipped when present.
type Props = {
  containerClassName?: string;
  initialTestimonials?: Testimonial[];
};

export default function TestimonialCarousel({
  containerClassName = "",
  initialTestimonials,
}: Props) {
  const [testimonials, setTestimonials] = React.useState<Testimonial[]>(
    initialTestimonials ?? [],
  );
  // No loading state when the server already delivered data.
  const [isLoading, setIsLoading] = React.useState(!initialTestimonials);

  React.useEffect(() => {
    // Skip client fetch when server hand-off already happened.
    if (initialTestimonials !== undefined) return;

    setIsLoading(true);
    fetchTestimonials()
      .then((res) => {
        if (res.statusCode === 200)
          setTestimonials(
            res.data.map((d: TestimonialApiData) => {
              return {
                id: d.index,
                name: d.Name,
                role: d.Designation,
                image: !d.ImageUrl.includes("localhost")
                  ? d.ImageUrl
                  : "/common-profile-img.webp",
                // : "/testimonial-logo-1.webp",
                message: d.Content,
                date: d.CreatedDate,
              };
            }),
          );
        else setTestimonials([]);
        setIsLoading(false);
      })
      .catch(() => {
        setTestimonials([]);
        setIsLoading(false);
      });
  }, [initialTestimonials]);

  // Show skeleton while loading
  if (isLoading) {
    return (
      <div className="stn-pad-x">
        <TestimonialCarouselSkeleton />
      </div>
    );
  }

  // Hide section if no data
  if (!testimonials || testimonials.length === 0) return <div></div>;

  const showTestimonials = testimonials && testimonials.length > 0;

  return (
    <>
      {showTestimonials && (
        <StaticTestimonial
          testimonials={testimonials}
          containerClassName={containerClassName || "py-10 md:py-15 xl:py-24"}
        />
      )}
    </>
  );
}

// <section className="testimonial-section mb-0 bg-gray-1 py-24 mob-lg:py-15 px-[36px] tab-sm:px-4">
//   <div className="testimonial-container">
//     <div className="">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6 mob-md:items-end mob-sm:flex-col">
//         <div className="mob-sm:self-start">
//           <h2 className="stn-h2 font-medium text-purple-1">
//             What They Say About Us
//           </h2>
//           <p className="mt-1 font-medium text-md text-black-5 flex gap-2">
//             <span>TESTIMONIAL</span>
//             <span className="rotate-45">
//               <ArrowRight />
//             </span>
//           </p>
//         </div>
//         {testimonials && testimonials.length > 0 && (
//           <div className="flex gap-2">
//             <div className="swiper-button-prev-custom bg-purple-1 hover:bg-purple-700 text-white p-2 cursor-pointer ">
//               <ArrowLeft
//                 className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
//                 strokeWidth={1.5}
//               />
//             </div>
//             <div className="swiper-button-next-custom bg-purple-1 hover:bg-purple-700 text-white p-2 cursor-pointer">
//               <ArrowRight
//                 className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
//                 strokeWidth={1.5}
//               />
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Swiper Carousel */}
//       {testimonials && testimonials.length > 0 ? (
//         <Swiper
//           spaceBetween={30}
//           slidesPerView={1}
//           // slidesPerGroup={2}
//           breakpoints={{
//             320: { slidesPerView: 1 },
//             768: { slidesPerView: 1 },
//             1024: { slidesPerView: 1 },
//             1280: { slidesPerView: 2 },
//           }}
//           navigation={{
//             nextEl: ".swiper-button-next-custom",
//             prevEl: ".swiper-button-prev-custom",
//           }}
//           // pagination={{ clickable: true }}
//           pagination={{
//             el: ".custom-pagination",
//             clickable: true,
//             renderBullet: (index, className) => {
//               return `<span class="${className} custom-bullet">${
//                 index + 1
//               }</span>`;
//             },
//           }}
//           // loop={true}
//           // autoplay={{ delay: 2500, disableOnInteraction: false }}
//           modules={[Navigation, Pagination, Autoplay]}
//           className=""
//         >
//           {testimonials.map((t: Testimonial, i) => (
//             <SwiperSlide
//               key={i}
//               className="h-full flex! min-h-[250px] xl:min-h-[313px]"
//             >
//               <div className="bg-white xl:py-10 p-6 mob-sm:p-3 rounded-lg border border-gray-4">
//                 <div className="flex items-center gap-4 mb-4 xl:mb-6 mob-md:flex-wrap">
//                   <Image
//                     src={t.image}
//                     alt={t.name}
//                     width={76}
//                     height={76}
//                     className="object-cover"
//                   />
//                   <div className="">
//                     <h3 className="font-medium text-lg">{t.name}</h3>
//                     <p className="text-md text-gray-6">{t.role}</p>
//                   </div>
//                   {t.date && (
//                     <div className="ml-auto text-test-date text-md mob-md:h-0 mob-md:-translate-y-4 whitespace-nowrap">
//                       {t.date}
//                     </div>
//                   )}
//                 </div>
//                 <p className="text-gray-6 text-md leading-relaxed">{`"${t.message}"`}</p>
//               </div>
//             </SwiperSlide>
//           ))}
//           <div className="custom-pagination mt-4 md:mt-6 flex justify-center gap-2"></div>
//         </Swiper>
//       ) : (
//         <div className="p-10 text-center text-gray-500  border border-gray-5">
//           No Tesminials Available!!!
//         </div>
//       )}
//     </div>
//   </div>
// </section>
