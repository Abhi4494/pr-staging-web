import React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import Btn from "../../common/Btn";
import { useAboutUsProps } from "./AboutUsContainer";

interface ServiceCardProps {
  title: string;
  desc: string;
  image: string;
  link: string;
  className?:string;
}

const services: ServiceCardProps[] = [
  {
    title: "Category Compass",
    image: "/about/category.webp", // Replace with your image path
    desc: "A structured view of industries and value chains to help you understand category behaviour and sourcing implications.",
    link: "category-compass",
  },
  {
    title: "Commodity Compass",
    image: "/about/commodity.webp",
    desc: "Clear, research-based profiles of commodities covering production routes, cost drivers, and market dynamics.",
    link: "/commodity-compass",
  },
  {
    title: "Digital Solutions",
    image: "/about/digital.webp",
    desc: "Integrated tools that organise cost, market, and supplier intelligence into accessible, easy-to-use digital workflows.",
    link: "/digital-solutions",
    className:"md:max-lg:translate-x-[50%]"
  },
];

const fullWidthCards: ServiceCardProps[] = [
  {
    title: "Data Analytics & Automation",
    image: "/about/data.webp",
    desc: "Dashboards and automated models that turn complex procurement data into timely, actionable insights.",
    link: "/data-analytics-automation",
  },
  {
    title: "Supplier Compass",
    image: "/about/supplier.webp",
    desc: "Concise intelligence on global suppliers—capabilities, locations, and certifications—to support sourcing decisions.",
    link: "/supplier-compass",
  },
];

const ServiceCard = ({ title, desc, image, link, className="" }: ServiceCardProps) => {

    return (
        <div
            className={`${className} bg-gray-1 rounded-xl overflow-hidden border border-gray-4 transition-transform duration-200 hover:shadow-lg hover:-translate-y-1`}>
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
                <Btn href={link} pressScale={0.97} className="flex items-center gap-2 text-purple-3 font-medium group">
                    View More
                    <span className="ml-1 bg-purple-4 p-1 w-6 flex text-white justify-center h-6 items-center group-hover:translate-x-1 transition-transform duration-200">
                        <ChevronRight size={20} />
                    </span>
                </Btn>
            </div>
        </div>
    );
};

const ServiceWeOffer = () => {
  const { serviceWeOfferRef } = useAboutUsProps();
  return (
    <section
      ref={serviceWeOfferRef}
      className="stn-pad-x pb-6 md:pb-12 mb-0"
      id="services-we-offer-sec"
    >
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-4xl stn-h2 mb-4 text-purple-1">
          Our Procurement-Focused Services
        </h2>
        <p className="text-black-2 md:text-lg leading-relaxed">
          A suite of procurement intelligence tools designed to support better
          costing, sourcing, and decision-making.
        </p>
      </div>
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
