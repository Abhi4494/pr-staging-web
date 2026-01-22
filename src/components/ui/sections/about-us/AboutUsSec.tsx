import React from "react";
import Image from "next/image";
import { useAboutUsProps } from "./AboutUsContainer";
import Counter from "../../common/Counter";

const AboutUsSec = () => {
  const {
    aboutUsRef,
    cardData,
    total_pcr_reports,
    total_mrr_reports,
    total_industries,
  } = useAboutUsProps();
  const modifiedCardData = cardData.map((card) => {
    if (card.id === 1) {
      return {
        ...card,
      };
    }
    if (card.id === 2) {
      return {
        ...card,
      };
    }
    if (card.id === 3) {
      return {
        ...card,
        value: total_pcr_reports + total_mrr_reports,
      };
    }
    if (card.id === 4) {
      return {
        ...card,
        value: total_industries,
      };
    }
    return {
      ...card,
    };
  });

  return (
    <section
      ref={aboutUsRef}
      className="stn-pad-x py-6 md:py-12 mb-0"
      id="about-us-sec"
    >
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-4xl stn-h2 text-purple-1 mb-4">About Us</h2>
        <p className="text-black-2 md:text-lg leading-relaxed">
          At Procurement Resource, you get research built for clarity and
          accuracy. We specialise in cost models, detailed pricing data,
          production cost breakdowns, and extensive manufacturing plant reports
          across a wide range of commodities. Our workflow is designed to give
          you reliable numbers, structured analysis, and practical insights you
          can use without second-guessing.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {modifiedCardData.map((card) => (
          <div
            key={card.title}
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
              <span className="text-xl md:text-2xl font-bold new-bg-about-us text-white  px-4 py-1 mb-4">
                {/* {card.value} */}
                <Counter
                  start={Math.floor(card.value / 2)}
                  target={card.value}
                  duration={1000}
                  content="+"
                />
              </span>
              <h3 className="text-lg font-medium main-inter mb-1">
                {card.title}
              </h3>
              <p className=" text-black-2 leading-relaxed md:text-base">
                {card.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutUsSec;

// const cardData = [
//   {
//     value: '200+',
//     title: 'Experienced Team',
//     content: 'With a diverse range of backgrounds and expertise, our team is committed.',
//   },
//   {
//     value: '3000+',
//     title: 'Competent Experts',
//     content: 'Our seasoned analysts and consultants bring a wealth of experience and knowledge.',
//   },
//   {
//     value: '8000',
//     title: 'Industry Reports',
//     content: 'Our databases cover a wide range of industries and verticals, ensuring in-depth insights.',
//   },
//   {
//     value: '15+',
//     title: 'Industry Domains',
//     content: 'Our in-depth knowledge and experience enable us to deliver superior results.',
//   },
// ];

{
  /* At Torvalds Inc, we&apos;re dedicated to nurturing talent and
fostering professional journeys. Whether you&apos;re a seasoned expert
or just beginning, discover how we empower growth and cultivate
success.At Torvalds Inc, we&apos;re dedicated to nurturing talent and
fostering professional journeys. Whether you&apos;re a seasoned expert
or just beginning, discover how we empower growth and cultivate
success. */
}
