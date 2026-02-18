"use client";

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// Dynamic import - only loads DotLottie when 404 page is actually shown
const DotLottieReact = dynamic(
    () => import('@lottiefiles/dotlottie-react').then((mod) => mod.DotLottieReact),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-64 flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
            </div>
        ),
    }
);

const Error404 = () => {
    return (
        <section className="stn-pad-x bg-gray-1 md:pb-[30px] pb-[20px]">
            <div className="max-w-4xl mx-auto">
                <DotLottieReact
                    src="https://lottie.host/04e99b60-0877-41dd-9a7c-53e1821098f5/JtZN1nR01Q.lottie"
                    loop
                    autoplay
                />

                <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                    <Link href="/">
                        <span className="bg-[#8550fc] hover:bg-purple-2 text-white text-lg lg:text-lg px-6 py-2 md:px-6 md:py-2 lg:px-8 lg:py-3 rounded-xl font-normal transition-all inline-flex items-center justify-center cursor-pointer w-36">
                            Go Home
                        </span>
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="bg-[#8550fc] hover:bg-purple-2 text-white text-lg lg:text-lg px-6 py-2 md:px-6 md:py-2 lg:px-8 lg:py-3 rounded-xl font-normal transition-all inline-flex items-center justify-center w-36"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Error404;