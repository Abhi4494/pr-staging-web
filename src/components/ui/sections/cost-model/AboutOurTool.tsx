"use client"; // Needs client-side interactivity: clicking the thumbnail opens the video popup.

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Btn from "../../common/Btn";

import {
  Play,
  // Pause,
  ArrowUpRight,
  X,
} from "lucide-react";
// import { useEffect, useRef, useState } from "react";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";
import useScrollLock from "@/hooks/useScrollLock";

const AboutOurTool = () => {
  // Whether the video popup is open. The in-page thumbnail is now PERMANENT —
  // we no longer swap a <video> into the page flow (which forced the 16:9 clip
  // to squish into the 929/293 box and caused the jerk). Instead the video
  // plays at full 16:9 inside a fixed-position modal, so the page box never
  // shifts (zero CLS) and the video is never scaled down.
  const [isOpen, setIsOpen] = useState(false);
  // Ref to the <video> so we can kick off playback once the modal mounts.
  const videoRef = useRef<HTMLVideoElement>(null);
  // Ref to the modal panel for outside-click close.
  const modalRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {
    setIsOpen(true);
    // The <video> mounts in the same render; play after the paint tick.
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {
        // Autoplay can be blocked by the browser; controls remain for manual play.
      });
    });
  };

  const handleClose = () => {
    // Pause + rewind so reopening starts clean and audio doesn't keep playing.
    videoRef.current?.pause();
    setIsOpen(false);
  };

  // Close the popup with the Escape key (only while it's open).
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Click outside the video panel closes the popup.
  useOutsideClickV2(modalRef, handleClose);
  // Lock body scroll while the popup is open (preserves scrollbar gutter → no shift).
  useScrollLock(isOpen);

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
          <Btn href="/contact-us" pressScale={0.98} className="w-fit cost-new-btn-v2">
            <span className="flex items-center justify-center w-full px-8 py-3.5 text-white md:text-lg  text-base transition-all ease-in-out duration-300 group">
              Schedule Your Demo Today
              <ArrowUpRight className="ml-2 w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-0" />
            </span>
          </Btn>
        </div>
        {/* Thumbnail (about-v3.webp) is a PERMANENT static poster — it never
            gets replaced in the page flow, so the box can never shift. The
            play button opens the video in a fixed-position popup instead. */}
        <div className="max-w-5xl mx-auto">
          {/* Box is locked to the image's aspect ratio (929/293). Since the
              video now lives in a modal (not here), this box is fully static
              → ZERO layout shift. */}
          <div className="relative w-full aspect-[929/293] overflow-hidden rounded-lg">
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
            <Btn
              type="button"
              onClick={handleOpen}
              aria-label="Play video"
              pressScale={0.97}
              className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group"
            >
              {/* Play-control cluster (2026-05-21) — `relative` so the
                  pulsing ring can sit absolutely BEHIND the halo without
                  taking layout space (and so it never nudges the box → no
                  CLS). Previously the halo span below was the button's only
                  child; it's now wrapped so we can layer the ping ring. */}
              <span className="relative flex items-center justify-center">
                {/* Pulsing ring — Tailwind's built-in `animate-ping`
                    (transform: scale + opacity, looped). Motion is the
                    single clearest "this is playable media" signal at rest,
                    so it directly answers the "looks like an image"
                    feedback. animate-ping is compositor-only (no layout, no
                    paint of new pixels per frame) → negligible INP/CPU and
                    ZERO CLS. aria-hidden: purely decorative. */}
                <span
                  aria-hidden="true"
                  className="absolute inline-flex w-20 h-20 md:w-24 md:h-24 rounded-full bg-purple-1/40 animate-ping"
                />
                {/* Outer translucent halo ring — `shadow-2xl` +
                    `shadow-black-1/40` (2026-05-21) drops a soft dark shadow
                    beneath the control so it lifts off the (now dimmed)
                    poster and never visually merges into it. Shadow is a
                    paint-only effect → no layout change, ZERO CLS. */}
                <span className="relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-purple-1/25 backdrop-blur-sm shadow-2xl shadow-black-1/40 transition-transform duration-300 group-hover:scale-105">
                  {/* Inner solid purple circle with glow (cost-blur-btn) */}
                  <span className="cost-blur-btn flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-purple-1 bg-opacity-90 transition group-hover:bg-opacity-100">
                    <Play className="w-7 h-7 md:w-8 md:h-8 text-white fill-white translate-x-0.5" />
                  </span>
                </span>
              </span>

              {/* Hover tooltip — makes it obvious the thumbnail is a video.
                  Sits just below the play circle (translate-y past its radius),
                  fades in on hover. pointer-events-none so it never blocks the
                  click. The play button is `absolute inset-0`, so this is
                  positioned relative to the button (centered, then nudged down). */}
              <span
                role="tooltip"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-14 whitespace-nowrap rounded-md bg-black-1/80 px-3 py-1.5 text-xs md:text-sm font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              >
                Watch the video
              </span>
            </Btn>
          </div>
        </div>
      </div>

      {/* Video popup — fixed overlay, so mounting/unmounting it does NOT shift
          any in-page content. Plays the full 16:9 video at its natural ratio
          (no squishing), centered on a dark backdrop. */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="About Our Tool video"
        >
          <div ref={modalRef} className="relative w-full max-w-5xl">
            {/* Close button. At ≥1280px it sits just OUTSIDE the video's
                top-right edge (room to spare at max-w-5xl). Below 1280px
                (desk-md = max-width:1279px) the modal stretches near
                full-width, so we tuck it just INSIDE the top corner to avoid
                clipping off-screen. Solid high-contrast fill so it never
                merges into the video frame or the backdrop. */}
            <Btn
              type="button"
              onClick={handleClose}
              aria-label="Close video"
              pressScale={0.9}
              className="absolute top-0 right-[-3rem] desk-md:top-2 desk-md:right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-purple-1 shadow-lg ring-1 ring-black/10 transition hover:bg-gray-100 hover:scale-105"
            >
              <X className="h-6 w-6" />
            </Btn>
            {/* The WRAPPER is locked to 16:9 (aspect-video) so the modal box is
                the same size from the instant it opens (poster showing) right
                through playback — no resize snap. The <video> just fills this
                box; object-contain keeps the frame undistorted with letterbox
                gutters if the source isn't exactly 16:9. */}
            <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-black">
              <video
                ref={videoRef}
                // Hosted on CloudFront (off-repo) instead of the 62MB in-repo
                // file — keeps the bundle/git history light and serves via CDN
                // with range-requests so playback starts fast.
                // Old in-repo path (kept for reference):
                // src="/cost-model/digital_should_cost_showcase4.mp4"
                src="https://d3jmviwbyolu2u.cloudfront.net/procurement/digital_should_cost_showcase4.mp4"
                poster="/cost-model/about-v3.webp"
                controls
                playsInline
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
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
