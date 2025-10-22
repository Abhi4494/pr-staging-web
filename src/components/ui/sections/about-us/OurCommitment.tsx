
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
        image: '/about/our_commitment_1.webp',
        title: 'Assistance from Experts',
        content:
            "assessing revenue stability, profit margins, credit ratings, and debt exposure to predict supplier viability.",
        headed: "Our Mission",
        contentOne: "We're dedicated to advancing our company and community sustainably for a brighter future.",
        contentTwo: "Our focus on growth is balanced by our dedication to the highest standards of business ethics, ensuring responsible and lasting success. We leverage our collective strength to navigate challenges, innovate, and thrive in a dynamic world.",
    },
    {
        id: 2,
        image: '/about/our_commitment_2.webp',
        title: 'Client Satisfaction',
        content:
            "identifying risks related to capacity constraints, labor issues, cybersecurity, and technological maturity.",
        headed: "Our Value",
        contentOne: "We're dedicated to advancing our company and community sustainably for a brighter future.",
        contentTwo: "Our focus on growth is balanced by our dedication to the highest standards of business ethics, ensuring responsible and lasting success. We leverage our collective strength to navigate challenges, innovate, and thrive in a dynamic world.",
    },
    {
        id: 3,
        image: '/about/our_commitment_3.webp',
        title: 'Assured Quality',
        content:
            "analyzing the impact of trade policies, sanctions, import/export restrictions, and local compliance risks.",
        headed: "Our Principles",
        contentOne: "We're dedicated to advancing our company and community sustainably for a brighter future.",
        contentTwo: "Our focus on growth is balanced by our dedication to the highest standards of business ethics, ensuring responsible and lasting success. We leverage our collective strength to navigate challenges, innovate, and thrive in a dynamic world.",
    },

];

const OurCommitment = () => {
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);
    const [, setActiveIndex] = useState(1);
    return (
        <section className="stn-pad-x pb-6 md:pb-12 mb-0" id="commitment-sec">
            <div className="flex justify-between items-center mb-6 mob-md:items-end mob-sm:flex-col">
                <div className="flex flex-col">
                    <h2 className="stn-h2 text-purple-1">
                        Our Commitment
                    </h2>

                </div>

                {/* Custom Navigation Controls */}
                <div className="flex justify-center items-center gap-4 xl:pr-10">
                    <button
                        ref={prevRef}
                        className="flex items-center rounded-full justify-center bg-purple-1 text-white hover:bg-purple-2 p-3 transition"
                        aria-label="Previous Slide"
                    >
                        <ArrowLeft className="w-7 h-7 mob-lg:w-4 mob-lg:h-4" />
                    </button>


                    <button
                        ref={nextRef}
                        className="flex items-center rounded-full justify-center bg-purple-1 text-white hover:bg-purple-2 p-3 transition"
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
                        slidesPerView: 1,
                    },
                    1024: {
                        slidesPerView: 1,
                    },
                }}
                className="relative"
            >
                {data.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10  items-center">
                            <div className="col-span-6">
                                <div className="rounded-xl overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        width={577}
                                        height={486}
                                        className="h-auto w-full object-cover"
                                        priority
                                    />
                                </div>
                            </div>

                            <div className="col-span-6">
                                <div className="bg-white rounded-xl  border border-gray-4 p-6 w-full">
                                    <h3 className="text-xl md:text-2xl font-medium  mb-2 text-purple-2">
                                        {item.headed}
                                    </h3>
                                    <p className="text-lg text-black-1 mb-3">
                                        {item.contentOne}
                                    </p>
                                    <p className="text-base text-black-2 leading-relaxed">
                                        {item.contentTwo}
                                    </p>

                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}

            </Swiper>
        </section>
    );
};

export default OurCommitment;
