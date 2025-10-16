"use client";
import React from 'react'
import Image from "next/image";

const CARD_DATA = [
    {
        image: "/industries/agriculture.webp",
        title: "Agriculture, Farming and Commodity",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
        large: true,
    },
    {
        image: "/industries/chemicals.webp",
        title: "Chemicals",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant...",
    },
    {
        image: "/industries/energy.webp",
        title: "Energy, Metals and Minerals",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant...",
    },
    {
        image: "/industries/food.webp",
        title: "Food and Beverages",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
    },
    {
        image: "/industries/healthcare.webp",
        title: "Healthcare",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs...",
    },
    {
        image: "/industries/flavors.webp",
        title: "Flavors and Fragrances",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
    },
    {
        image: "/industries/machinery.webp",
        title: "Machinery, Electronics and Durables",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
    },
    {
        image: "/industries/operating.webp",
        title: "Operating Costs, Logistics and Utilities",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant...",
    },
    {
        image: "/industries/packaging.webp",
        title: "Packaging",
        desc: "The appeal of a product's commercial or consumer packaging has a compelling impact on its success. Packaging is a significant source of material costs for companies in the Consumer-Packaged Goods industry.",
    },
];

const IndustriesGrid = () => {
    return (
        <section className="stn-pad-x mb-0 py-[25px] md:py-[40px] space-y-6">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 w-full">
                {/* Large main card */}
                <div className="relative col-span-1 md:col-span-2 h-[370px] md:h-[400px] rounded-xl overflow-hidden">
                    <Image
                        src={CARD_DATA[0].image}
                        alt={CARD_DATA[0].title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* <div className="absolute inset-0 bg-black/35 md:bg-black/30" /> */}
                    <div className="absolute bottom-7 left-7 right-7 z-10">
                        <h2 className="text-white stn-h2 main-inter mb-1">{CARD_DATA[0].title}</h2>
                        <p className="text-white/80 text-base md:text-lg text-justify leading-relaxed">{CARD_DATA[0].desc}</p>
                    </div>
                </div>

                {/* Left card */}
                <div className="relative h-[170px] md:h-[500px] rounded-xl overflow-hidden">
                    <Image
                        src={CARD_DATA[1].image}
                        alt={CARD_DATA[1].title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* <div className="absolute inset-0 bg-black/30" /> */}
                    <div className="absolute bottom-5 left-5 right-5">
                        <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl  mb-1">{CARD_DATA[1].title}</h3>
                        <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">{CARD_DATA[1].desc}</p>
                    </div>
                </div>

                {/* Right 2 stacked cards */}
                <div className="flex flex-col gap-4 md:h-full h-[340px]">
                    <div className="relative h-[85px] md:h-[400px] rounded-xl overflow-hidden flex-1">
                        <Image
                            src={CARD_DATA[2].image}
                            alt={CARD_DATA[2].title}
                            fill
                            className="object-cover"
                            priority
                        />
                        {/* <div className="absolute inset-0 bg-black/30" /> */}
                        <div className="absolute bottom-3 left-4 right-4">
                            <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">{CARD_DATA[2].title}</h3>
                            <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">{CARD_DATA[2].desc}</p>
                        </div>
                    </div>
                    <div className="relative h-[85px] md:h-[400px] rounded-xl overflow-hidden flex-1">
                        <Image
                            src={CARD_DATA[3].image}
                            alt={CARD_DATA[3].title}
                            fill
                            className="object-cover"
                            priority
                        />
                        {/* <div className="absolute inset-0 bg-black/30" /> */}
                        <div className="absolute bottom-3 left-4 right-4">
                            <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">{CARD_DATA[3].title}</h3>
                            <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">{CARD_DATA[3].desc}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
                {/* Left Card */}
                <div className="col-span-1 md:col-span-4 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
                    <Image
                        src={CARD_DATA[4].image}
                        alt={CARD_DATA[4].title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* <div className="absolute inset-0 bg-black/35" /> */}
                    <div className="absolute left-0 bottom-0 p-4 w-full">
                        <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                            {CARD_DATA[4].title}
                        </h3>
                        <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">
                            {CARD_DATA[4].desc}
                        </p>
                    </div>
                </div>
                {/* Right Card */}
                <div className="col-span-1 md:col-span-8 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
                    <Image
                        src={CARD_DATA[5].image}
                        alt={CARD_DATA[5].title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* <div className="absolute inset-0 bg-black/35" /> */}
                    <div className="absolute left-0 bottom-0 p-4 w-full">
                        <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                            {CARD_DATA[5].title}
                        </h3>
                        <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">
                            {CARD_DATA[5].desc}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
                <div className="col-span-1 md:col-span-8 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
                    <Image
                        src={CARD_DATA[6].image}
                        alt={CARD_DATA[6].title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* <div className="absolute inset-0 bg-black/35" /> */}
                    <div className="absolute left-0 bottom-0 p-4 w-full">
                        <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                            {CARD_DATA[6].title}
                        </h3>
                        <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">
                            {CARD_DATA[6].desc}
                        </p>
                    </div>
                </div>

                {/* Left Card */}
                <div className="col-span-1 md:col-span-4 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
                    <Image
                        src={CARD_DATA[7].image}
                        alt={CARD_DATA[7].title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* <div className="absolute inset-0 bg-black/35" /> */}
                    <div className="absolute left-0 bottom-0 p-4 w-full">
                        <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                            {CARD_DATA[7].title}
                        </h3>
                        <p className="text-white/90 text-base leading-relaxed text-justify line-clamp-2">
                            {CARD_DATA[7].desc}
                        </p>
                    </div>
                </div>
                {/* Right Card */}

            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
                <div className="col-span-1 md:col-span-12 rounded-xl overflow-hidden relative h-[170px] md:h-[160px] lg:h-[300px]">
                    <Image
                        src={CARD_DATA[8].image}
                        alt={CARD_DATA[8].title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* <div className="absolute inset-0 bg-black/35" /> */}
                    <div className="absolute left-0 bottom-0 p-4 w-full">
                        <h3 className="text-white font-semibold main-inter text-xl lg:text-2xl mb-1">
                            {CARD_DATA[8].title}
                        </h3>
                        <p className="text-white/80 text-base md:text-lg  leading-relaxed text-justify line-clamp-2">
                            {CARD_DATA[8].desc}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IndustriesGrid;
