"use client"
import React from 'react'
import AboutUsSec from '@/components/ui/sections/about-us/AboutUsSec';
import Banner from '@/components/ui/sections/about-us/Banner';
import StickyLinks from '@/components/ui/sections/about-us/StickyLinks';
import OurCommitment from '@/components/ui/sections/about-us/OurCommitment';
import ServiceWeOffer from '@/components/ui/sections/about-us/ServiceWeOffer';
import OurClients from '@/components/ui/sections/homepage/OurClients';
import WorkWithUs from '@/components/ui/sections/homepage/WorkWithUs';
import NeedSolutions from '@/components/ui/sections/about-us/NeedSolutions';
import WhyChoose from '@/components/ui/sections/about-us/WhyChoose';


const AboutUs = () => {
    return (
        <div>
            <Banner />
            <StickyLinks />
            <AboutUsSec />
            <OurCommitment />
            <ServiceWeOffer/>
            <OurClients />
            <NeedSolutions/>
            <WorkWithUs/>
            <WhyChoose/>
        </div>
    );
};

export default AboutUs;