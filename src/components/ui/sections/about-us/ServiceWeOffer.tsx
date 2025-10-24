import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useAboutUsProps } from './AboutUsContainer';

interface ServiceCardProps {
    title: string;
    desc: string;
    image: string;
    link: string;
}

const services: ServiceCardProps[] = [
    {
        title: "Category Compass",
        image: "/about/category.webp", // Replace with your image path
        desc: "Maximize your team's potential with expert FTE services designed to enhance productivity, streamline operations, and drive...",
        link: "/services/category-compass",
    },
    {
        title: "Commodity Compass",
        image: "/about/commodity.webp",
        desc: "Maximize your team's potential with expert FTE services designed to enhance productivity, streamline operations, and drive...",
        link: "/services/digital-solutions",
    },
    {

        title: "Digital Solutions",
        image: "/about/digital.webp",
        desc: "Maximize your team's potential with expert FTE services designed to enhance productivity, streamline operations, and drive...",
        link: "/services/category-compass-2",
    },
];


const fullWidthCards: ServiceCardProps[] = [
    {
        title: "Data Analytics and Automation",
        image: "/about/data.webp",
        desc: "Leverage market intelligence with tailored reporting and action points for global scale enterprises.",
        link: "/services/enterprise-insights",
    },
    {
        title: "Supplier Compass",
        image: "/about/supplier.webp",
        desc: "Transform business outcomes with advisory and implementation from industry-leading experts.",
        link: "/services/strategic-advisory",
    },
];

const ServiceCard = ({ title, desc, image, link }: ServiceCardProps) => {

    return (
        <div
            className={`bg-gray-1 rounded-xl overflow-hidden border border-gray-4 transition-transform duration-200 hover:shadow-lg hover:-translate-y-1`}>
            <div className="relative h-[180px] sm:h-[200px] md:h-[160px] lg:h-[180px]">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="p-4 rounded-xl"
                    sizes="(max-width: 600px) 100vw, 400px"
                />
            </div>
            <div className="p-4">
                <h3 className="text-lg main-inter text-purple-1 font-medium mb-1">{title}</h3>
                <p className="text-black-1 text-base mb-4 leading-relaxed">{desc}</p>
                <Link href={link} className="flex items-center gap-2 text-purple-3 font-medium group">
                    View More
                    <span className="ml-1 bg-purple-4 p-1 w-6 flex text-white justify-center h-6 items-center group-hover:translate-x-1 transition-transform duration-200">
                        <ChevronRight size={20} />
                    </span>
                </Link>
            </div>
        </div>
    );
};

const ServiceWeOffer = () => {
    const {serviceWeOfferRef} = useAboutUsProps();
    return (
        <section ref={serviceWeOfferRef} className="stn-pad-x pb-6 md:pb-12 mb-0" id="services-we-offer-sec">
            <h2 className="text-center text-4xl stn-h2 mb-8 text-purple-1">Service We Offer</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((item, idx) => (
                    <ServiceCard {...item} key={idx} />
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 gap-6 mt-6">
                {fullWidthCards.map((card, idx) => (
                    <div className="col-span-6" key={idx}>
                        <ServiceCard {...card} />
                    </div>
                ))}

            </div>
        </section>
    );
};

export default ServiceWeOffer;
