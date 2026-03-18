"use client";
import Banner from '../../components/ui/sections/newsletter-home/Banner';
import React from 'react'
import PrCommodityNewsletter from '@/components/ui/sections/newsletter-home/PrCommodityNewsletter';
import EsgNewsletter from '@/components/ui/sections/newsletter-home/EsgNewsletter';
import JoinNewsletter from '@/components/ui/sections/newsletter-home/JoinNewsletter';
import { notFound } from 'next/navigation';

const NewsletterHome = () => {

    if(true){
        return notFound();
    }

    return (
        <>
            <Banner/>
            <section className="stn-pad-x bg-gray-1  border border-gray-4 space-y-7 md:py-[50px] py-[25px]">
             <PrCommodityNewsletter/>
             <EsgNewsletter/>
             <JoinNewsletter/>
            </section>
        </>
    );
};

export default NewsletterHome;