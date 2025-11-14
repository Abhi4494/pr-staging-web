'use client';
import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface OurMethodologyCompProps {
  imageSrc: string;
}

const OurMethodologyComp= ({ imageSrc }: OurMethodologyCompProps) => {
    return (
        <section className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col complex-our-method-gradient">
            <h2 className="text-xl md:text-2xl stn-h2 text-center text-[#ba99ff] font-normal mb-4">Our Methodology</h2>
            <Image
                // src="/complexity-reduction/method.webp"
                  src={imageSrc}
                alt="Transformation Banner"
                width={960}
                height={600}
                className="w-full max-w-6xl 2xl:max-w-7xl h-auto mx-auto"
            />
             <div className="w-full max-w-6xl 2xl:max-w-7xl mx-auto mt-6 md:text-right text-center">
                <Link
                    href="/complexity-reduction-methodology"
                    className="inline-flex items-center text-white underline hover:underline hover:text-[#ba99ff] text-base md:text-lg font-medium transition-all ease-in-out"
                >
                    View Detail Methodology
                    <ArrowUpRight size={25} className="ml-1  w-5 h-5 md:w-6 md:h-6" />
                </Link>
            </div>
        </section>
    )
}

export default OurMethodologyComp