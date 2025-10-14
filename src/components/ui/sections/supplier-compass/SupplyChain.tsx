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
        image: '/supplier-compass/chain.webp',
        title: 'Assistance from Experts',
        bold: 'Geopolitical risk tracking',
        content:
            "analyzing trade tensions, tariffs, sanctions, and political instability impacting supplier regions.",
    },
    {
        id: 2,
        image: '/supplier-compass/chain.webp',
        title: 'Client Satisfaction',
        bold: 'Regulatory and compliance monitoring ',
        content:
            "staying ahead of policy changes, environmental regulations, and industry-specific mandates.",
    },
    {
        id: 3,
         image: '/supplier-compass/chain.webp',
        title: 'Assured Quality',
        bold: 'Logistics and transportation bottlenecks',
        content:
            "assessing freight cost volatility, port congestion, raw material shortages, and alternative routing strategies.",
    },
    {
        id: 4,
        image: '/supplier-compass/chain.webp',
        title: 'Client Satisfaction',
        bold: 'Real-time disruption alerts',
        content:
            "leveraging data analytics and AI to track market events and provide early warnings on potential supply chain risks.",
    },
];

const SupplyChain = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);
    const [, setActiveIndex] = useState(1);
    return (
        <section className="stn-pad-x md:pb-14 pb-8">
            <div className="flex justify-between items-center mb-6 mob-md:items-end mob-sm:flex-col">
                <div className="flex flex-col">
                    <h2 className="stn-h2 text-purple-1">
                        Supply Chain Disruptions
                    </h2>

                    <p className="text-black-2 text-base">Monitor and mitigate risks arising from global supply chain disruptions to enhance procurement resilience.</p>
                </div>

                {/* Custom Navigation Controls */}
                <div className="flex justify-center items-center gap-4 ">
                    <button
                        ref={prevRef}
                        className="flex items-center justify-center bg-gray-1 text-purple-1 hover:bg-gray-2 p-2 transition"
                        aria-label="Previous Slide"
                    >
                        <ArrowLeft className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" />
                    </button>


                    <button
                        ref={nextRef}
                        className="flex items-center justify-center bg-gray-1 text-purple-1 hover:bg-gray-2 p-2 transition"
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
                        slidesPerView: 3,
                    },
                }}
                className="relative"
            >
                {data.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="overflow-hidden relative p-3 bg-gray-1 h-full">
                            <div className="relative w-full h-[200px]  overflow-hidden mb-3">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    layout="fill"
                                    className="object-cover"
                                />

                            </div>

                            <p className="text-base text-black-1 text-justify leading-relaxed line-clamp-4">
                                <span className="main-lora font-medium text-lg text-black-1"> {item.bold} </span> {item.content}
                            </p>
                        </div>
                    </SwiperSlide>
                ))}

            </Swiper>
        </section>
    );
};

export default SupplyChain;