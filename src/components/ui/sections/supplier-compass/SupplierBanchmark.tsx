
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Btn from "../../common/Btn";

const data = [
    {
        id: 1,
        image: '/supplier-compass/benchmarking.webp',
        title: 'Assistance from Experts',
        bold: 'Cost structure benchmarking ',
        content:
            "analyzing material, labor, logistics, and overhead costs to ensure competitive pricing.",
    },
    {
        id: 2,
         image: '/supplier-compass/benchmarking.webp',
        title: 'Client Satisfaction',
        bold: 'Quality and service performance assessment',
        content:
            "evaluating defect rates, lead times, on-time delivery, and overall service reliability.",
    },
    {
        id: 3,
         image: '/supplier-compass/benchmarking.webp',
        title: 'Assured Quality',
        bold: 'Innovation and technological capabilities',
        content:
            "measuring suppliers R&D investments, digital transformation efforts, and automation adoption.",
    },
    {
        id: 4,
         image: '/supplier-compass/benchmarking.webp',
        title: 'Client Satisfaction',
        bold: 'Compliance and regulatory screening ',
        content:
            "ensuring adherence to industry standards, ESG requirements, and legal frameworks.",
    },
];


const SupplierBanchmark = () => {
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);
    const [, setActiveIndex] = useState(1);
    return (
        <section className="stn-pad-x md:pb-14 xl:pr-0! pb-8">
            <div className="flex flex-col xl:flex-row md:flex-col gap-10">

                <div className="flex flex-col min-w-[300px] md:w-full justify-between md:items-start ">
                    <h2 className="stn-h2 text-purple-1">
                        Supplier Benchmarking
                    </h2>

                    <p className="text-black-2 text-base leading-relaxed">Compare suppliers across critical performance indicators to drive strategic sourcing and cost optimization.</p>

                    <div className="flex gap-4 mt-6">
                        <Btn
                            ref={prevRef}
                            pressScale={0.9}
                            className="flex items-center justify-center bg-gray-1 text-purple-1 hover:bg-gray-2 p-2 transition"
                            aria-label="Previous Slide"
                        >
                            <ArrowLeft className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" />
                        </Btn>


                        <Btn
                            ref={nextRef}
                            pressScale={0.9}
                            className="flex items-center justify-center bg-gray-1 text-purple-1 hover:bg-gray-2 p-2 transition"
                            aria-label="Next Slide"
                        >
                            <ArrowRight className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" />
                        </Btn>
                    </div>
                </div>

                {/* Custom Navigation Controls */}

                <div className="w-full">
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
                                <div className="overflow-hidden relative  p-2  h-full">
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
                </div>
            </div>

        </section>
    );
};

export default SupplierBanchmark;