import React from 'react'
import Image from 'next/image'

const Packaging = () => {
    return (
        <section className="stn-pad-x py-6 md:py-12">
            <div className="container mx-auto">
                <h2 className="stn-h2 text-purple-1 mb-6 md:mb-4">
                    Packaging
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                    {/* Left Side - Image */}
                    <div className="order-2 lg:order-1 w-full">
                        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                            <Image
                                src="/industries/package.webp"
                                alt="Packaging - Food and Healthcare"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority
                            />
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="order-1 lg:order-2 flex flex-col justify-center">
                    
                        {/* Description */}
                        <div className="text-black leading-relaxed space-y-4">
                            <p className="text-base leading-relaxed text-justify md:text-lg">
                                Packaging serves sectors like food and healthcare, fueled by e-commerce growth and sustainability. We provide Product Innovation Insights, Environmental Impact Assessment, and Demand Forecasting. Our offerings include Trend Analysis, Consumer Behavior Mapping, and Sustainability Benchmarking. With Distribution Channel Optimization, Competitor Benchmarking, and Market Entry Strategies, we help companies streamline operations, minimize waste, and meet eco-friendly consumer demands in a dynamic market.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Packaging;
