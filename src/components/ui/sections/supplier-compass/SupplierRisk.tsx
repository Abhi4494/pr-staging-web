
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const data = [
    {
        id: 1,
        image: '/price-trend-products/assistance-from-experts.webp',
        title: 'Assistance from Experts',
        content:
            "Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. Post-S...",
    },
    {
        id: 2,
        image: '/price-trend-products/client-satisfaction.webp',
        title: 'Client Satisfaction',
        content:
            "Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. Post-S...",
    },
    {
        id: 3,
        image: '/price-trend-products/assured-quality.webp',
        title: 'Assured Quality',
        content:
            "Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. Post-S...",
    },
    {
        id: 4,
        image: '/price-trend-products/client-satisfaction.webp',
        title: 'Client Satisfaction',
        content:
            "Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. Post-S...",
    },
];


const SupplierRisk = () => {
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);
    const [activeIndex, setActiveIndex] = useState(1);
    return (
        <section className="stn-pad-x md:py-14 xl:pr-0! py-8">

            <div className="flex justify-between items-center mb-6 mob-md:items-end mob-sm:flex-col">
                <div className="flex flex-col">
                    <h2 className="stn-h2 text-purple-1">
                        Supplier Risk Assessment
                    </h2>

                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, vitae?</p>
                </div>

                {/* Custom Navigation Controls */}
                <div className="flex justify-center items-center gap-4 xl:pr-10">
                    <button
                        ref={prevRef}
                        className="flex items-center justify-center bg-purple-1 text-white hover:bg-purple-2 p-2 transition"
                        aria-label="Previous Slide"
                    >
                        <ArrowLeft className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" />
                    </button>


                    <button
                        ref={nextRef}
                        className="flex items-center justify-center bg-purple-1 text-white hover:bg-purple-2 p-2 transition"
                        aria-label="Next Slide"
                    >
                        <ArrowRight className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" />
                    </button>
                </div>
            </div>

            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation={false}
                slidesPerView={1}
                spaceBetween={20}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                loop={true}
                onSwiper={(swiper) => {
                    setTimeout(() => {
                        if (
                            swiper?.params?.navigation &&
                            typeof swiper?.params?.navigation !== 'boolean'
                        ) {
                            swiper.params.navigation.prevEl = prevRef.current;
                            swiper.params.navigation.nextEl = nextRef.current;
                            swiper.navigation.init();
                            swiper.navigation.update();
                        }
                    });
                }}
                onSlideChange={(swiper) =>
                    setActiveIndex((swiper.realIndex % data.length) + 1)
                }
                breakpoints={{
                    640: {
                        slidesPerView: 1,
                    },
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 2.4,
                    },
                }}
                className="relative"
            >
                {data.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="overflow-hidden relative  p-2 h-full">
                            <div className="relative w-full h-[300px]  overflow-hidden mb-3">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    layout="fill"
                                    className="rounded-md object-cover"
                                />

                            </div>

                            <p className="text-base text-black-1 text-justify leading-relaxed line-clamp-4">
                                {item.content}
                            </p>
                        </div>
                    </SwiperSlide>
                ))}


            </Swiper>
        </section>
    );
};

export default SupplierRisk;