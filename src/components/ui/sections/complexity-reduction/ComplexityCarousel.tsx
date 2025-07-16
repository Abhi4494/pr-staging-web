'use client';

import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Navigation } from 'swiper/modules';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Icon from '../../../svgs/index';
import 'swiper/css';
import 'swiper/css/navigation';


const complexityData = [
    {
        title: 'Interactive Complexity Dashboards',
        description: 'Visualize your supply chain complexity across SKU count, supplier mapping, material overlaps, and packaging types using real-time dashboards built in Power BI.',
        icon: "squareBox",
    },
    {
        title: 'Automated Data Integration',
        description: 'Utilizes robust Python-based ETL pipelines to unify and clean data across ERPs, procurement systems, and BOM files—enabling live complexity scoring with zero manual effort.',
        icon: 'integration',
    },
    {
        title: 'Advanced Complexity Scoring Models',
        description: 'Applies weighted scoring to SKUs, materials, and suppliers based on volume, variability, strategic value, sourcing concentration and cost impact — helping prioritize high-effort, low return areas.',
        icon: 'automationNew',
    },
    {
        title: 'Variant Reduction Recommendations',
        description: 'Identifies SKUs, materials, and packaging formats with low margin and high operational burden to provide data-driven recommendations for rationalization and portfolio simplification.',
        icon: 'mapping',
    },
    {
        title: 'Supplier & Material Mapping',
        description: 'Maps the full flow from suppliers to finished products to detect overlaps, bottlenecks, and hidden inefficiencies across the supply chain.',
        icon: 'scoring',
    },

    {
        title: 'Supplier & Material Mapping',
        description: 'Maps the full flow from suppliers to finished products to detect overlaps, bottlenecks, and hidden inefficiencies across the supply chain.',
        icon: 'recommendation',
    },

    {
        title: 'Custom Views for Business Units',
        description: 'Enable procurement, supply chain, R&D, and finance teams to each access function-specific dashboards for targeted decision support.',
        icon: 'reduction',
    },

    {
        title: 'Flexible Deployment, Scalable Design',
        description: 'Built to scale across product categories, sourcing models, and industries. Customizable to meet unique business needs—no matter the complexity level.',
        icon: 'flexible',
    },

];

const ComplexityCarousel = () => {
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);

    return (
        <section className="relative bg-gray-1 new-custom-complextity-caro pt-14 overflow-hidden">
            {/* Heading */}
            <div className="max-w-7xl 2xl:w-full 2xl:px-10 2xl:max-w-none mx-auto px-4 relative md:pb-20 gap-2 flex items-center justify-between z-10">
                <h2 className="text-xl md:text-2xl stn-h2   text-purple-1 font-normal mb-8">
                    Key Features of Our Complexity Tool
                </h2>

                {/* Swiper Controls */}
                <div className="flex justify-end gap-3 mb-6 pr-2 md:pr-4 text-white">
                    <button ref={prevRef}  aria-label="Previous Slide" className="w-10 h-10 rounded-full bg-purple-1 hover:bg-purple-2 transition-all ease-in-out duration-200 flex items-center justify-center">
                        <ArrowLeft size={20} />
                    </button>
                    <button ref={nextRef}   aria-label="Next Slide" className="w-10 h-10 rounded-full bg-purple-1 hover:bg-purple-2 transition-all ease-in-out duration-200 flex items-center justify-center">
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>

            {/* Carousel with background image */}
            <div className="relative z-0 w-full">
                <div className="absolute inset-0 w-full">
                    <Image
                        src="/complexity-reduction/key-feature.webp"
                        alt="Background"
                        height={600}
                        width={1200}
                        className="pointer-events-none object-cover h-full w-full"
                    />
                </div>

                <div className="relative z-10 max-w-7xl 2xl:w-full 2xl:px-10 2xl:max-w-none py-4 md:py-0 px-4 xl:px-3 mx-auto md:bottom-18">
                    <Swiper
                        slidesPerView={1}
                        spaceBetween={10}
                        autoplay={{ delay: 3000 }}
                        breakpoints={{
                            640: { slidesPerView: 1},
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 5 },
                            1536: { slidesPerView: 5 },
                        }}
                        modules={[Navigation, Autoplay, Pagination]}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        onBeforeInit={(swiper) => {
                            if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }
                        }}
                    >
                        {complexityData.map((item, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="bg-white border-1 border-gray-5 rounded-xl p-5 xl:p-3 h-full  md:min-h-[450px] flex flex-col text-center">
                                    <div className="rounded-full flex items-center justify-center mb-4">
                                        <Icon name={item.icon} />
                                    </div>
                                    <p className="font-medium text-black-1 text-lg md:text-xl mb-3">
                                        {item.title}
                                    </p>
                                    <p className="text-base md:text-[17px] 2xl:text-lg text-black-2 leading-normal">{item.description}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default ComplexityCarousel;
