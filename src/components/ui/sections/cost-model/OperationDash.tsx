'use client';
import React from 'react';
import Image from 'next/image';

const OperationDash = () => {
    return (
        <section className="stn-pad-x py-10 md:py-16 cost-tr-new">
            <h2 className="text-xl md:text-2xl stn-h2  text-center text-purple-1 font-normal mb-4 md:mb-12"> <span className="font-normal bg-purple-1  px-2 py-1 mr-2 text-white">
                Transform your operations </span> with our tool—helping you optimize costs, streamline processes, and achieve up to 3X savings</h2>
            <Image
                src="/cost-model/new-2.png"
                alt="Transformation Banner"
                width={960}
                height={600}
                className="w-full  h-auto "
            />
        </section>
    );
};

export default OperationDash;