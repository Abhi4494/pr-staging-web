"use client";

import Image from "next/image";
import Section from "../../containers/Section";
import { H2 } from "../../containers/Header";
import { useInView } from "react-intersection-observer";
import { useEffect, useRef } from "react";

export default function KeyFeatures() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const LastCardRef = useRef<HTMLDivElement | null>(null);
  const [sectionRefFn, sectionInView] = useInView({
    triggerOnce: true,
    threshold: 1,
  });
  const [LastCardRefFn, lastCardInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (sectionInView) {
      sectionRef.current?.classList.add("sticky", "top-0");
    }
    if (lastCardInView) {
      sectionRef.current?.classList.remove("sticky", "top-0");
    }
  }, [sectionInView, lastCardInView]);

  return (
    <>
      <Section
        secRef={(node: HTMLDivElement | null) => {
          sectionRefFn(node);
          sectionRef.current = node;
        }}
        className="mcr-key-feature-gradient"
      >
        <div
          className={`relative transition-all duration-300 sticky top-0 z-40`}
        >
          <div className="bg-white-1 backdrop-blur-[10.25px] pt-12 pb-4">
            <H2 color="text-white">Key Features</H2>
          </div>

          <div className="rounded-xl shadow-xl w-full flex flex-col justify-between items-center gap-8 pt-0 p-4 md:p-8 lg:p-12 text-white h-[80vh] overflow-y-auto scroll-smooth scrollbar-hide">
            {[1, 2, 3, 1, 2, 3, 1, 2, 3, 1].map(
              (div: number, index: number) => {
                const isLastCard = index === 9;
                return (
                  <div
                    ref={(node: HTMLDivElement | null) => {
                      if (isLastCard) {
                        LastCardRefFn(node);
                        LastCardRef.current = node;
                      }
                    }}
                    // If this is the last card, we want to observe it for sticky behavior
                    key={index}
                    className="bg-key-feature-card backdrop-blur-[36px] border-[0.5px] border-white/10 rounded-[14px] w-full flex flex-col md:flex-row justify-between items-center gap-8 p-4 md:p-8 lg:p-12 text-white"
                  >
                    <div className="">
                      <p className="text-lg lg:text-2xl xl:text-3xl font-medium uppercase tracking-wide mb-2 ">
                        Cost Structure Breakdown
                      </p>
                      <p className="text-sm md:text-base leading-relaxed text-gray-300">
                        Lorem ipsum dolor sit amet consectetur. Congue dolor
                        donec dolor fermentum aliquam eget scelerisque. Nunc
                        viverra ut arcu rhoncus.
                      </p>
                    </div>
                    <div className="relative">
                      <Image
                        src={`/mcr-images/image-card-${div}.webp`}
                        alt="3D Cube"
                        width={500}
                        height={500}
                        className="w-full h-full object-contain"
                        priority
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
// This component renders a section with key features of the MCR platform.
