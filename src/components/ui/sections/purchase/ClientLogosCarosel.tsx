import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import { ClientLogos } from "../pcr/OurClientsPcr";
import React from "react";
import { fetchClientLogos } from "@/lib/common/api";
import ImageComp from "../../common/defaults/ImageComp";

function ClientLogosCarousel() {
  const [clientLogos, setClientLogos] = React.useState<ClientLogos[]>([]);

  React.useEffect(() => {
    async function loadClientsLogos() {
      const response = await fetchClientLogos();
      if (response.statusCode === 200) {
        setClientLogos(response.data);
      } else {
        setClientLogos([]);
      }
    }

    loadClientsLogos();
  }, []);

  if (!clientLogos || clientLogos.length === 0) {
    return null;
  }

  const clientLogoStyle = {
    borderRadius: "4.355px",
    //   background: "linear-gradient(180deg, #E9E6FC 0%, #FEFEFF 100%)",
    // background:"linear-gradient(278deg, #35007A 3.93%, #5B00D2 98.04%)",
  };

  return (
    <>
      <div className="px-6 py-6">
        <div className="mb-3 text-lg md:text-xl font-medium">
          Trusted By Clients
        </div>
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 1200, disableOnInteraction: false }}
          loop
          slidesPerView={2}
          spaceBetween={12}
          breakpoints={{
            640: { slidesPerView: 6 },
            1024: { slidesPerView: 10 },
          }}
          className="w-full"
        >
          {clientLogos.map(
            (logos, idx) =>
              logos.Image && (
                <SwiperSlide key={idx}>
                  <div
                    style={clientLogoStyle}
                    className="bg-purple-3 p-[10px] rounded-xl flex items-center justify-center h-20 w-full  transition hover:scale-105"
                  >
                    <ImageComp
                      src={logos.Image}
                      alt={`Client logo ${logos.Name}`}
                      width={130}
                      height={64}
                      customClassName="w-full h-full"
                      defaultImageClassName="w-full h-full object-contain"
                      priority
                    />
                  </div>
                </SwiperSlide>
              ),
          )}
        </Swiper>
      </div>
    </>
  );
}

export default ClientLogosCarousel;

//   const logos = [
//     "/price-trend-products/danfoss.webp",
//     "/price-trend-products/ecolab.webp",
//     "/price-trend-products/uniliver.webp",
//     "/price-trend-products/nestle.webp",
//   ];

//   const slides = Array.from({ length: 12 }, (_, i) => logos[i % 4]);
