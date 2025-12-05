import React from 'react'
import Image from 'next/image'
import { Users, Award, Building2, Target, Database } from 'lucide-react'
import { useAboutUsProps } from './AboutUsContainer';


const cardData = [
  {
    icon: Users,
    number: '200+',
    label: 'EXPERT ANALYSTS',
    title: 'Experienced Team',
    content: 'Analysts with strong technical grounding in cost structures, pricing dynamics, and manufacturing processes.',
    image: '/about/why-bg.png',
    badges: [
      { text: '9+ Years', color: 'why-small-btn' },
      { text: 'Certified', color: 'why-small-btn-2' }
    ]
  },
  {
    icon: Award,
    title: 'Competent Experts',
    content: 'Researchers with long-standing exposure to global commodity markets and procurement workflows.',
    image: '/about/why-bg.png',
    stats: [
      { value: '98%', label: 'SUCCESS' },
      { value: '500+', label: 'PROJECTS' }
    ]
  },
  {
    icon: Building2,
    title: 'Wide Industry Coverage',
    content: 'Extensive coverage across major sectors, supported by detailed data and consistent methodology.',
    image: '/about/why-bg.png',
    badge: { text: '50+ Industries', icon: true }
  },
  {
    icon: Database,
    number: '100K+',
    label: 'RECORDS AVAILABLE',
    title: 'Access to Databases',
    content: 'Direct access to organised, regularly updated datasets covering prices, costs, and production metrics.',
    image: '/about/why-bg.png',
  },
];

const WhyChoose = () => {
  const { whyChooseRef } = useAboutUsProps();
  
  return (
    <section ref={whyChooseRef} className="stn-pad-x py-6 md:py-12 mb-0" id="why-choose-sec">
      <h2 className="text-center text-3xl md:text-4xl stn-h2 mb-8 md:mb-10 text-purple-1 font-semibold">
        Why Choose Us
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-4">
        {cardData.map((card, i) => {
          const IconComponent = card.icon;
          
          return (
            <div 
              key={i}
              className="relative  why-choose-bg overflow-hidden rounded-2xl h-[328px] lg:h-[328px] group"
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0"></div>
              </div>

              {/* Content Container */}
              <div className="relative z-10  flex flex-col justify-between p-6">
                {/* Top Section */}
                <div className="flex flex-col items-start">
                  {/* Icon */}
                  <div className="w-14 h-14 md:w-12 md:h-12 rounded-2xl why-choose-icon flex items-center justify-center text-white mb-4">
                    <IconComponent size={24} strokeWidth={2} />
                  </div>

                  {/* Number and Label */}
                  {card.number && (
                    <div className="mb-3">
                      <h3 className="text-xl md:text-3xl font-normal text-purple-1 main-inter leading-none mb-1">
                        {card.number}
                      </h3>
                      <p className="text-xs font-normal why-choose-short tracking-wide">
                        {card.label}
                      </p>
                    </div>
                  )}

                  {/* Title */}
                  <h4 className="text-lg md:text-xl font-normal text-black mb-2 main-inter">
                    {card.title}
                  </h4>

                  {/* Description */}
                  <p className="text-sm  text-black-2 leading-relaxed">
                    {card.content}
                  </p>
                </div>

                {/* Bottom Section - Badges/Stats */}
                <div className="mt-4">
                  {/* Badges (for first card) */}
                  {card.badges && (
                    <div className="flex gap-2 flex-wrap">
                      {card.badges.map((badge, idx) => (
                        <span
                          key={idx}
                          className={`${badge.color} text-white text-xs font-normal px-4 py-2 rounded-full`}
                        >
                          {badge.text}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Stats (for second card) */}
                  {card.stats && (
                    <div className="flex gap-4">
                      {card.stats.map((stat, idx) => (
                        <div key={idx} className="text-center border bg-white rounded-xl border-gray-4 p-4">
                          <p className="text-2xl md:text-3xl font-medium why-choose-short">
                            {stat.value}
                          </p>
                          <p className="text-xs font-normal why-choose-short tracking-wide">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Badge with icon (for third card) */}
                  {card.badge && (
                    <div className="inline-flex items-center gap-2 why-small-btn text-white text-xs px-4 py-2 ">
                      <Target size={16} strokeWidth={2} />
                      {card.badge.text}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChoose;

