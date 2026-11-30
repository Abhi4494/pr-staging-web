'use client';
import React from 'react';
import Image from 'next/image';

const TransformOperation = () => {
    return (
        <section className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col">
            <h2 className="text-xl md:text-2xl stn-h2 text-center text-purple-1 font-normal mb-4">Transform your operations with our tool—helping you optimize costs, streamline processes, and achieve up to 3X savings</h2>
            <Image
                src="/complexity-reduction/trans-opr.webp"
                alt="Transformation Banner"
                width={960}
                height={600}
                className="w-full max-w-5xl h-auto mx-auto"
            />
        </section>
    )
}

export default TransformOperation