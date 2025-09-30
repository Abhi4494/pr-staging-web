"use client";
import React from "react";
// import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";
import ImageComp from "../../common/defaults/ImageComp";

type Props = {
  description?: string | TrustedHTML;
};

// const clientLogos = [
//   { src: "/price-trend-products/ecolab.webp", alt: "Ecolab" },
//   { src: "/price-trend-products/logo.webp", alt: "Nestle" },
//   { src: "/price-trend-products/uniliver.webp", alt: "Unilever" },
//   { src: "/price-trend-products/danfoss.webp", alt: "Danfoss" },
// ];

// const paragraphContent = [
//   [
//     "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable.",
//     "CFO",
//     "Uniliver",
//   ],
//   [
//     "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable.",
//     "CFO",
//     "Uniliver",
//   ],
//   [
//     "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable.",
//     "CFO",
//     "Uniliver",
//   ],
// ];

// main===com===
const PriceCarousel = ({ description }: Props) => {
  // console.log(description, "des");

  const { clientLogos, testimonials } = usePriceTrendProduct();

  const isRightSectionOnDisplay =
    (clientLogos && clientLogos.length > 0) ||
    (testimonials && testimonials.length > 0);

  return (
    <section className="w-full price-clients-carousel md:gap-8 gap-4 bg-gray-1 border-b border-gray-4 px-4 stn-pad-x py-[25px] md:py-[50px] lg:flex-row  flex flex-col xl:flex-row">
      {/* Left Section */}
      {!!description ? (
        <>
          <div
            className={`price-trend-other-description md:w-full h-fit  flex flex-col justify-center ${
              isRightSectionOnDisplay ? "xl:w-7/10 lg:w-5/10" : ""
            }`}
            dangerouslySetInnerHTML={{ __html: description }}
          ></div>
        </>
      ) : (
        <div className={`price-trend-other-description md:w-full h-fit  flex flex-col justify-center ${
              isRightSectionOnDisplay ? "xl:w-7/10 lg:w-5/10" : ""
            }`}>
          <h2 className="text-purple-1 font-light stn-h2 mb-4">
            Acetoin Price Trend for the year 2024
          </h2>
          <div className="space-y-3 text-justify">
            <p className="text-base md:text-lg text-black-2  leading-relaxed">
              European acetoin markets showed a predominantly bearish trend
              throughout 2024. Q1 saw price increases driven by demand from
              solvents and cosmetics industries, with pressure from rising
              feedstock costs. By Q2, the market reversed as oversupply emerged
              alongside abundant propylene availability. The third quarter
              brought temporary relief in some countries, though plant shutdowns
              at CEPSA and Seqens Group and port worker strikes created
              disruptions. Q4 remained under pressure from persistent oversupply
              and reduced demand from key sectors.
            </p>

            <p className="text-base md:text-lg text-black-2 leading-relaxed">
              European acetoin markets showed a predominantly bearish trend
              throughout 2024. Q1 saw price increases driven by demand from
              solvents and cosmetics industries, with pressure from rising
              feedstock costs. By Q2, the market reversed as oversupply emerged
              alongside abundant propylene availability. The third quarter
              brought temporary relief in some countries, though plant shutdowns
              at CEPSA and Seqens Group and port worker strikes created
              disruptions. Q4 remained under pressure from persistent oversupply
              and reduced demand from key sectors.
            </p>
          </div>
          <PriceTable />
        </div>
      )}

      {/* Right Section - Swiper */}
      {isRightSectionOnDisplay && <div className="md:w-full xl:w-3/10 lg:w-5/10">
        <CustomCarouselProduct />
      </div>}
    </section>
  );
};

export default PriceCarousel;
// main comp end ===

// ======sub===comp1 ====
const CustomCarouselProduct = () => {
  const { clientLogos, testimonials } = usePriceTrendProduct();

  return (
    <div className="main-swiper space-y-8 sticky top-0">
      {clientLogos && clientLogos.length > 0 && (
        <div className="bg-white h-fit border rounded-lg  p-2 md:p-4 border-gray-4">
          <div className="flex items-center justify-between w-full mb-4">
            <h3 className="text-2xl md:text-3xl  font-light text-purple-1">
              Our Clients
            </h3>
            {/* Custom Pagination */}
            <div className="w-[40%] sm:w-[50%] md:w-[45%] lg:w-[50%] 2xl:w-[60%]">
              <div className="custom-pagination-new flex items-center justify-end space-x-2 bg-new-bor rounded-full" />
            </div>
          </div>

          <Swiper
            spaceBetween={6}
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={2}
            className="w-full"
            // autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            pagination={{
              el: ".custom-pagination-new",
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} w-2.5 h-2.5 rounded-full transition-colors duration-300"></span>`;
              },
            }}
            navigation={false}
          >
            {/* Loop through client logos */}
            {clientLogos.map((logo, index) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center items-center min-h-[60px]">
                  <ImageComp
                    src={logo.Image as string}
                    alt={logo.Name ?? "No Image Available"}
                    width={163}
                    height={101}
                    className="object-contain"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {testimonials && testimonials.length > 0 && (
        <div className="bg-white h-fit border rounded-lg  p-2 md:p-4 border-gray-4">
          <Swiper
            spaceBetween={8}
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{
              el: ".custom-pagination-new-caro-2",
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} w-2.5 h-2.5 rounded-full transition-colors duration-300"></span>`;
              },
            }}
            navigation={false}
            className="w-full"
          >
            {/* Loop through the paragraph content */}

            {testimonials.map((content, index) => {
              const { Name, Content, Designation } = content;
              return (
                <SwiperSlide key={index} className="relative">
                  <div
                    className="w-full h-full bg-cover bg-center rounded-lg"
                    style={{
                      backgroundImage: `url('/price-trend-products/quotation.webp')`,
                    }}
                  >
                    <div className="absolute inset-0 opacity-5"></div>{" "}
                    {/* Dark overlay */}
                    <div className="relative z-10 flex justify-center flex-col items-center w-full h-full lg:h-[350px] xl:h-[300px] ">
                      <p className="text-black-1 md:text-base leading-relaxed text-base p-4 text-center">
                        <span className="line-clamp-5 overflow-hidden">
                          {Content}
                        </span>
                      </p>
                      <span className="text-gray-6 text-sm leading-relaxed  text-center">
                        {Designation}
                      </span>
                      <span className="text-black-1 md:text-lg leading-relaxed text-base text-center">
                        {Name}
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <div className="flex items-center justify-center w-full mt-4">
            <div className="w-[40%] sm:w-[50%] md:w-[45%] lg:w-[50%] 2xl:w-[60%]">
              <div className="custom-pagination-new-caro-2 flex items-center justify-center space-x-2 bg-new-bor rounded-full" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// =======sub comp===2 ==
const PriceTable = () => {
  return (
    <div className="bg-white border border-gray-4 rounded-md w-full mt-5 md:mt-10">
      <h3 className="text-xl font-medium px-4 py-3">Acetion Price Trend</h3>

      <div className="overflow-x-auto">
        <table className="min-w-[600px] w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-4 text-purple-2 text-sm md:text-base">
              <th className="px-4 py-2 font-medium whitespace-nowrap">
                Product
              </th>
              <th className="px-4 py-2 font-medium whitespace-nowrap">
                Category
              </th>
              <th className="px-4 py-2 font-medium whitespace-nowrap">
                Region
              </th>
              <th className="px-4 py-2 font-medium whitespace-nowrap">Price</th>
              <th className="px-4 py-2 font-medium whitespace-nowrap">
                Time Period
              </th>
            </tr>
          </thead>
          <tbody className="text-sm md:text-base text-gray-800">
            <tr>
              <td className="px-4 py-2 whitespace-nowrap">Acetion</td>
              <td className="px-4 py-2 whitespace-nowrap">Chemicals</td>
              <td className="px-4 py-2 whitespace-nowrap">China</td>
              <td className="px-4 py-2 whitespace-nowrap">1183 USD/MT</td>
              <td className="px-4 py-2 whitespace-nowrap">January 2024</td>
            </tr>
            <tr>
              <td className="px-4 py-2 whitespace-nowrap">Acetion</td>
              <td className="px-4 py-2 whitespace-nowrap">Chemicals</td>
              <td className="px-4 py-2 whitespace-nowrap">China</td>
              <td className="px-4 py-2 whitespace-nowrap">1183 USD/MT</td>
              <td className="px-4 py-2 whitespace-nowrap">January 2024</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
