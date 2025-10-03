"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { fetchTestimonials } from "@/lib/common/api";
import React from "react";
import {
  Testimonial,
  TestimonialApiData,
} from "../homepage/TestimonialCarousel";

type Props = {
  className?: string;
};

// const testimonials = [
//   {
//     name: "Procurement Lead",
//     role: "FMCG Company",
//     image: "/testimonial-logo-1.webp",
//     date: "15 January 2025",
//     message:
//     "The Complexity Tool helped us uncover inefficiencies we didn't even know existed. By rationalizing SKUs and simplifying our material base, we were able to cut sourcing costs by over 10% and streamline supplier negotiations significantly. It's now an essential part of our procurement strategies."
//   },
//   {
//     name: "James Smith",
//     role: "CTO",
//     image: "/testimonial-logo-1.webp",
//     date: "22 February 2025",
//     message:
//       "Working with Procurement Resource transformed our approach to data analysis. Their expertise has led to significant efficiency improvements in our operations.",
//   },
//   {
//     name: "Linda Johnson",
//     role: "CMO",
//     image: "/testimonial-logo-1.webp",
//     date: "30 March 2025",
//     message:
//       "The support from Procurement Resource has been exceptional. Their tailored solutions fit perfectly with our marketing strategies, driving measurable results.",
//   },
//   {
//     name: "Michael Brown",
//     role: "COO",
//     image: "/testimonial-logo-1.webp",
//     date: "12 April 2025",
//     message:
//       "Procurement Resource's insights have been a game changer for us. Their team's dedication and attention to detail have greatly enhanced our decision-making process.",
//   },
//   {
//     name: "Maria Gomez",
//     role: "CFO",
//     image: "/testimonial-logo-1.webp",
//     date: "15 January 2025",
//     message:
//       "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable. I highly recommend their services.",
//   },
//   {
//     name: "James Smith",
//     role: "CTO",
//     image: "/testimonial-logo-1.webp",
//     date: "22 February 2025",
//     message:
//       "Working with Procurement Resource transformed our approach to data analysis. Their expertise has led to significant efficiency improvements in our operations.",
//   },
//   {
//     name: "Linda Johnson",
//     role: "CMO",
//     image: "/testimonial-logo-1.webp",
//     date: "30 March 2025",
//     message:
//       "The support from Procurement Resource has been exceptional. Their tailored solutions fit perfectly with our marketing strategies, driving measurable results.",
//   },
//   {
//     name: "Michael Brown",
//     role: "COO",
//     image: "/testimonial-logo-1.webp",
//     date: "12 April 2025",
//     message:
//       "Procurement Resource's insights have been a game changer for us. Their team's dedication and attention to detail have greatly enhanced our decision-making process.",
//   },
//   {
//     name: "Maria Gomez",
//     role: "CFO",
//     image: "/testimonial-logo-1.webp",
//     date: "15 January 2025",
//     message:
//       "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable. I highly recommend their services.",
//   },
//   {
//     name: "James Smith",
//     role: "CTO",
//     image: "/testimonial-logo-1.webp",
//     date: "22 February 2025",
//     message:
//       "Working with Procurement Resource transformed our approach to data analysis. Their expertise has led to significant efficiency improvements in our operations.",
//   },
//   {
//     name: "Linda Johnson",
//     role: "CMO",
//     image: "/testimonial-logo-1.webp",
//     date: "30 March 2025",
//     message:
//       "The support from Procurement Resource has been exceptional. Their tailored solutions fit perfectly with our marketing strategies, driving measurable results.",
//   },
//   {
//     name: "Michael Brown",
//     role: "COO",
//     image: "/testimonial-logo-1.webp",
//     date: "12 April 2025",
//     message:
//       "Procurement Resource's insights have been a game changer for us. Their team's dedication and attention to detail have greatly enhanced our decision-making process.",
//   },
//   // Add more testimonials as needed
// ];

const ComplexityTestimonial = ({ className = "py-24" }: Props) => {
  const [testimonials, setTestimonials] = React.useState([]);

  React.useEffect(() => {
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
            })
          );
        else setTestimonials([]);
      })
      .catch(() => setTestimonials([]));
  }, []);

  if (!testimonials || testimonials.length === 0) return <div></div>;
  return (
    <section
      className={`testimonial-section-complex mb-0 bg-gray-1 mob-lg:py-15 px-[36px] tab-sm:px-4 ${className}`}
    >
      <div className="testimonial-container">
        <div className="">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 mob-md:items-end mob-sm:flex-col">
            <div className="mob-sm:self-start">
              <h2 className="stn-h2 font-medium text-purple-1">
                What They Say About Us
              </h2>
              <p className="mt-1 font-medium text-md text-black-5 flex gap-2">
                <span>TESTIMONIAL</span>
                <span className="rotate-45">
                  <ArrowRight />
                </span>
              </p>
            </div>

            <div className="flex gap-2">
              <div className="swiper-button-prev-custom-complex bg-purple-1 hover:bg-purple-700 text-white p-2 cursor-pointer ">
                <ArrowLeft
                  className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                  strokeWidth={1.5}
                />
              </div>
              <div className="swiper-button-next-custom-complex bg-purple-1 hover:bg-purple-700 text-white p-2 cursor-pointer">
                <ArrowRight
                  className="w-7 h-7 mob-lg:w-4 mob-lg:h-4"
                  strokeWidth={1.5}
                />
              </div>
            </div>
          </div>

          {/* Swiper Carousel */}
          {testimonials && testimonials.length > 0 ? (
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              // slidesPerGroup={2}
              // breakpoints={{
              //   320: { slidesPerView: 1, slidesPerGroup: 1 },
              //   768: { slidesPerView: 1, slidesPerGroup: 1 },
              //   1024: { slidesPerView: 2, slidesPerGroup: 2 },
              // }}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 1 },
                1024: { slidesPerView: 1 },
                1280: { slidesPerView: 2 },
              }}
              navigation={{
                nextEl: ".swiper-button-next-custom-complex",
                prevEl: ".swiper-button-prev-custom-complex",
              }}
              // pagination={{ clickable: true }}
              pagination={{
                el: ".custom-pagination-complex",
                clickable: true,
                renderBullet: (index, className) => {
                  return `<span class="${className} custom-bullet">${
                    index + 1
                  }</span>`;
                },
              }}
              // loop={true}
              // autoplay={{ delay: 2500, disableOnInteraction: false }}
              modules={[Navigation, Pagination, Autoplay]}
              className=""
            >
              {testimonials.map((t: Testimonial, i) => (
                <SwiperSlide
                  key={i}
                  className="h-full flex! items-stretch  min-h-[250px] xl:min-h-[313px]"
                >
                  <div className="bg-white xl:py-10 p-6 mob-sm:p-3 rounded-lg border border-gray-4">
                    <div className="flex gap-4 mb-4 xl:mb-6 mob-md:flex-wrap">
                      <Image
                        src={t.image}
                        alt={t.name}
                        width={76}
                        height={76}
                        className="object-cover"
                      />
                      <div className="">
                        <p className="font-medium text-lg">{t.name}</p>
                        <p className="text-md text-gray-6">{t.role}</p>
                      </div>
                      <div className="ml-auto text-test-date text-md mob-md:h-0 mob-md:-translate-y-4 whitespace-nowrap">
                        {t.date}
                      </div>
                    </div>
                    <p className="text-gray-6 text-[15px] md:text-[17px] 2xl:text-lg leading-relaxed">{`"${t.message}"`}</p>
                  </div>
                </SwiperSlide>
              ))}
              <div className="custom-pagination-complex mt-4 md:mt-6 flex justify-center gap-2"></div>
            </Swiper>
          ) : (
            <div className="p-10 text-center text-gray-500  border border-gray-5">
              No Tesminials Available!!!
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ComplexityTestimonial;
