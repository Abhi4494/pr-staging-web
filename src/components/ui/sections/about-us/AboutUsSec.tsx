import React from 'react'
import Image from 'next/image'
import { useAboutUsProps } from './AboutUsContainer';

const cardData = [
  {
    value: '200+',
    title: 'Experienced Team',
    content: 'With a diverse range of backgrounds and expertise, our team is committed.',
  },
  {
    value: '3000+',
    title: 'Competent Experts',
    content: 'Our seasoned analysts and consultants bring a wealth of experience and knowledge.',
  },
  {
    value: '8000',
    title: 'Industry Reports',
    content: 'Our databases cover a wide range of industries and verticals, ensuring in-depth insights.',
  },
  {
    value: '15+',
    title: 'Industry Domains',
    content: 'Our in-depth knowledge and experience enable us to deliver superior results.',
  },
];

const AboutUsSec = () => {

  const {aboutUsRef} = useAboutUsProps();

  return (
    <section ref={aboutUsRef} className="stn-pad-x py-6 md:py-12 mb-0" id="about-us-sec">
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-4xl stn-h2 text-purple-1 mb-4">About Us</h2>
        <p className="text-black-2 md:text-lg leading-relaxed">
         At Torvalds Inc, we&apos;re dedicated to nurturing talent and fostering professional journeys. Whether you&apos;re a seasoned expert or just beginning, discover how we empower growth and cultivate success.At Torvalds Inc, we&apos;re dedicated to nurturing talent and fostering professional journeys. Whether you&apos;re a seasoned expert or just beginning, discover how we empower growth and cultivate success.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cardData.map((card) => (
          <div key={card.title}
            className="relative overflow-hidden flex flex-col items-center justify-between py-4 px-5"
          >
            <Image
              src="/about/frame.webp"
              alt={card.title}
              fill
              sizes="(max-width: 600px) 100vw, 250px"
              className="absolute pointer-events-none"
            />
            <div className="relative z-10 flex flex-col items-start">
              <span className="text-xl md:text-2xl font-bold new-bg-about-us text-white  px-4 py-1 mb-4">{card.value}</span>
              <h4 className="text-lg font-semibold main-inter mb-1">{card.title}</h4>
              <p className=" text-black-2 leading-relaxed md:text-base">{card.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutUsSec;
