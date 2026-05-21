"use client"; // Needs client-side interactivity: clicking the thumbnail swaps in the <video>.

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Play,
  // Pause,
  ArrowUpRight,
} from "lucide-react";
// import { useEffect, useRef, useState } from "react";

const AboutOurTool = () => {
  // Whether the user has clicked play — controls thumbnail-vs-video swap.
  const [isPlaying, setIsPlaying] = useState(false);
  // Ref to the <video> so we can kick off playback once it mounts.
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setIsPlaying(true);
    // The <video> mounts in the same render; play after the paint tick.
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {
        // Autoplay can be blocked by the browser; controls remain for manual play.
      });
    });
  };

  return (
    <section>
      <div className="stn-pad-x text-center cost-new pt-10 md:pt-16">
        <h2 className="stn-h2 text-purple-1  mb-4">About Our Tool</h2>
        <p className="text-black-2  text-base md:text-lg leading-relaxed mb-6 md:mb-10">
          The Digital Cost Model offers a clear view of how supplier prices are
          built, converting engineering and financial inputs into interactive
          cost breakdowns. It supports should-cost analysis, scenario
          comparison, and stronger negotiation decisions.
        </p>
        <div className="flex justify-center items-center leading-relaxed mb-6 md:mb-10">
          <Link href="/contact-us" className="w-fit cost-new-btn-v2">
            <span className="flex items-center justify-center w-full px-8 py-3.5 text-white md:text-lg  text-base transition-all ease-in-out duration-300 group">
              Schedule Your Demo Today
              <ArrowUpRight className="ml-2 w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-0" />
            </span>
          </Link>
        </div>
        {/* Thumbnail (about-v3.webp) doubles as the video poster. Clicking the
            play button swaps it for the actual <video>. */}
        <div className="max-w-5xl mx-auto">
          {/* Box is locked to the image's aspect ratio (929/293) so swapping
              the image for the video causes ZERO layout shift. The 16:9 video
              scales down to this height and is centered with side gutters. */}
          <div className="relative w-full aspect-[929/293] overflow-hidden rounded-lg">
            {!isPlaying ? (
              <>
                <Image
                  // src="/cost-model/about.webp"
                  src="/cost-model/about-v3.webp"
                  alt="About Our Tool"
                  width={929}
                  height={293}
                  className="w-full h-full object-contain"
                  priority
                />

                {/* Play button overlay — styled to match the purple button
                    baked into about-v2.webp (reference image). */}
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label="Play video"
                  className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group"
                >
                  {/* Outer translucent halo ring */}
                  <span className="flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-purple-1/25 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                    {/* Inner solid purple circle with glow (cost-blur-btn) */}
                    <span className="cost-blur-btn flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-purple-1 bg-opacity-90 transition group-hover:bg-opacity-100">
                      <Play className="w-7 h-7 md:w-8 md:h-8 text-white fill-white translate-x-0.5" />
                    </span>
                  </span>
                </button>
              </>
            ) : (
              <video
                ref={videoRef}
                src="/cost-model/digital_should_cost_showcase4.mp4"
                poster="/cost-model/about-v3.webp"
                controls
                playsInline
                // h-full + w-auto: scale 16:9 video down to the box height,
                // mx-auto centers it horizontally (gutters on the sides).
                className="h-full w-auto max-w-full mx-auto"
              />
            )}
          </div>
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
