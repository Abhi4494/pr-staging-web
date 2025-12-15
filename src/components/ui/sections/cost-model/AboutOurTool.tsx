import React from "react";
import Image from "next/image";
import Link from "next/link";

import {
  //  Play, Pause,
   ArrowUpRight } from "lucide-react";
// import { useEffect, useRef, useState } from "react";

const AboutOurTool = () => {

  return (
    <section>
      <div className="stn-pad-x text-center cost-new pt-10 md:pt-16">
        <h2 className="stn-h2 text-purple-1  mb-4">About Our Tool</h2>
        <p className="text-black-2  text-base md:text-lg leading-relaxed mb-6 md:mb-10">
          Our Complexity Tool is a powerful analytics solution designed to help
          organizations uncover hidden inefficiencies across products,
          packaging, raw materials, and suppliers. Built on a foundation of
          real-world business cases, the tool visualizes complexity drivers,
          quantifies their impact, and highlights actionable opportunities for
          simplification and cost reduction
        </p>
        <div className="flex justify-center items-center leading-relaxed mb-6 md:mb-10">
          <Link href="/schedule-demo" className="w-fit cost-new-btn-v2">
            <span className="flex items-center justify-center w-full px-8 py-3.5 text-white md:text-lg  text-base transition-all ease-in-out duration-300 group">
              Schedule Your Demo Today
              <ArrowUpRight className="ml-2 w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-0" />
            </span>
          </Link>
        </div>
        <div className="max-w-5xl mx-auto">
          <Image
            src="/cost-model/about.webp"
            alt="About Our Tool"
            width={929}
            height={293}
            layout="responsive"
            className="w-full h-auto"
          />
        </div>
      </div>
      {/* <VideoPlayer />
      <CounterSection /> */}
    </section>
  );
};

export default AboutOurTool;

// const VideoPlayer = () => {
//   const [isPlaying, setIsPlaying] = useState(false);

//   const togglePlayPause = () => {
//     setIsPlaying(!isPlaying);
//   };

//   return (
//     <div className="bg-white stn-pad-x pt-10 md:pt-16 max-w-6xl mx-auto">
//       {/* Video Card */}

//       <div className="w-full py-4">
//         <Link href="/schedule-demo" target="_blank" rel="noopener noreferrer">
//           <div className="inline-flex cost-new-btn items-center justify-center w-full px-8 py-3.5 text-white md:text-lg  text-base transition-all ease-in-out duration-300 shadow cursor-pointer group">
//             Schedule Your Demo Today
//             <ArrowUpRight className="ml-2 w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-0" />
//           </div>
//         </Link>
//       </div>
//       {/* Video Container with Thumbnail */}
//       <div className="relative w-full  border border-gray-1 bg-white overflow-hidden   rounded-lg">
//         <Image
//           src="/cost-model/vid.webp"
//           alt="About Our Tool"
//           width={1077}
//           height={563}
//           layout="responsive"
//           className="w-full h-auto "
//         />

//         {/* Play/Pause Button */}
//         <div
//           className="absolute z-20  inset-0 flex justify-center items-center cursor-pointer"
//           onClick={togglePlayPause}
//         >
//           <div className="flex align-center cost-blur-btn justify-center w-16 h-16 bg-purple-1 rounded-full bg-opacity-75 hover:bg-opacity-90 transition ">
//             <button className="text-white text-4xl">
//               {isPlaying ? <Pause /> : <Play />}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// interface CounterProps {
//   end: number;
//   label: string;
// }

// const Counter = ({ end, label }: CounterProps) => {
//   //   const [count, setCount] = useState(0);
//   const [count, setCount] = useState(Math.floor(end / 2));
//   const ref = useRef<HTMLDivElement>(null);
//   const [started, setStarted] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (!ref.current) return;
//       const top = ref.current.getBoundingClientRect().top;
//       if (top < window.innerHeight && !started) {
//         setStarted(true);
//       }
//     };
//     window.addEventListener("scroll", handleScroll);
//     handleScroll();
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [started]);

//   useEffect(() => {
//     if (!started) return;
//     // let start = 0;
//     const start = Math.floor(end / 2);
//     const duration = 1300;
//     const startTime = performance.now();

//     function animate(now: number): void {
//       const progress = Math.min((now - startTime) / duration, 1);
//       setCount(Math.floor(progress * (end - start) + start));
//       if (progress < 1) requestAnimationFrame(animate);
//       else setCount(end);
//     }
//     requestAnimationFrame(animate);
//   }, [started, end]);

//   return (
//     <div
//       ref={ref}
//       className="flex flex-col text-center xl:text-start items-center justify-center"
//     >
//       <span className="text-white font-semibold text-3xl md:text-5xl leading-none">
//         {count}+
//       </span>
//       <span className="mt-3 text-white text-lg md:text-xl font-normal">
//         {label}
//       </span>
//     </div>
//   );
// };

// const CounterSection = () => (
//   <div className="w-full bg-purple-2 py-6 md:py-12 my-10 md:my-16">
//     <div className="max-w-7xl stn-pad-x mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-12">
//       {[1, 2, 3].map((_, i) => (
//         <Counter key={i} end={3133} label="Best Report in the market" />
//       ))}
//     </div>
//   </div>
// );
