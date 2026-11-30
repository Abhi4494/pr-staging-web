"use client"; // Needs client-side interactivity: the play button + "Watch How It Works" pill open a video popup.

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, ArrowRight, X } from "lucide-react";
import { useInView } from "react-intersection-observer";
import Counter from "../../common/Counter";
// Shared SVG registry — the stat-card glyphs (sourcing-ports / -categories /
// -countries) now live in src/components/svgs/index.tsx and are pulled in by
// name (replaces the old /sourcing-compass/*.webp icons that had a black-corner
// fringe). See that file for the glyph defs.
import Icon from "@/components/svgs";
// ImageComp no longer used here — the stat icons are now inline SVG glyphs on a
// CSS-drawn purple box (see below). Kept the import commented per never-delete
// rule in case the webp-icon approach is ever restored.
// import ImageComp from "../../common/defaults/ImageComp";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";
import useScrollLock from "@/hooks/useScrollLock";
import Btn from "../../common/Btn";
// import { API_COUNTER_TYPE } from "@/types";
// import { fetchCounterValues } from "@/lib/common/api";

function AboutOurTool() {
  // ── Video popup state (ported from cost-model/AboutOurTool.tsx) ──────────────
  // The in-page thumbnail (about-thumbnail.webp) is PERMANENT as an APPROACH:
  // we never swap a <video> into the page flow. Instead
  // the video plays at full 16:9 inside a fixed-position modal, so the page box
  // never shifts (zero CLS) and the video is never scaled down to fit the
  // thumbnail's box. (The image asset itself can be re-arted; the modal pattern
  // is what stays fixed.)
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

  // ── Stat counters (unchanged from previous implementation) ──────────────────
  const { ref, inView } = useInView({
    triggerOnce: true, // run only the first time it comes into view
    threshold: 0.1, // how much of it must be visible
  });

  const sectionBGStyle = {
    background: "linear-gradient(90deg, #F7F5FF 0%, #FFF 100%)",
  };

  const style = {
    borderRadius: "12.262px",
    border: "0.701px solid #F3E8FF",
    background: "#FFF",
  };

  // `iconName` keys into the shared SVG registry (src/components/svgs). The old
  // `icon` webp paths are kept (commented) per the never-delete rule.
  const counter = [
    {
      id: 1,
      label: "Ports",
      value: 500,
      iconName: "sourcing-ports",
      // icon: "/sourcing-compass/port.webp",
    },
    {
      id: 2,
      label: "Categories",
      // value: counterValues?.total_industries,
      value: 3000,
      iconName: "sourcing-categories",
      // icon: "/sourcing-compass/catogories.webp",
    },
    {
      id: 1,
      label: "Countries",
      // value: counterValues?.total_countries,
      value: 150,
      iconName: "sourcing-countries",
      // icon: "/sourcing-compass/country.webp",
    },
  ];

  return (
    <section style={sectionBGStyle} className={`mb-0 py-[50px]`}>
      {/* Figma layout: content on the LEFT, video thumbnail on the RIGHT.
          `items-center` vertically centers the thumbnail against the taller
          content column on desktop. Copy + counters are KEPT from the previous
          implementation — only the layout/video are new. */}
      <div className="stn-pad-x grid xl:grid-cols-2 gap-6 xl:gap-10 items-center">
        {/* ── LEFT: heading, copy, counters, "Watch How It Works" button ── */}
        <div className="text-black-2">
          <h2 className="stn-h2 text-purple-1">About Our Tool</h2>
          <p className="text-justify leading-8">
            <strong>Sourcing Compass</strong> is an end-to-end sourcing
            intelligence platform that gives organizations complete visibility
            into true landed costs across global supply chains. It brings
            together tariffs, freight, logistics, taxes, and port handling
            charges to deliver clear, comparable cost insights—helping
            procurement teams choose the best sourcing options.
          </p>
          <p className="text-justify leading-8">
            Designed for real-world procurement needs, Sourcing Compass
            consolidates fragmented data, highlights hidden cost drivers, and
            uncovers optimization opportunities. It turns supply chain
            complexity into clarity, enabling teams to improve cost efficiency,
            agility, and resilience across sourcing operations.
          </p>
          <div className="flex gap-2 flex-wrap max-md:flex-col justify-between mt-2 max-xl:mt-4">
            {counter.map((count, index) => {
              const { label, value, iconName } = count;
              return (
                <div
                  key={index}
                  ref={ref}
                  style={style}
                  className="p-4 flex items-stretch gap-4"
                >
                  {/* Icon box: CSS-drawn purple rounded square + white inline-SVG
                      glyph centered inside.
                      ── Definitive black-corner fix (2026-06-22) ─────────────────
                      Previous approach used /sourcing-compass/*.webp through Next's
                      <Image>. Even with a lossless source the optimizer could
                      re-encode to a lossy alpha format, reintroducing a dark fringe
                      at the rounded corners. Here the purple box is a CSS gradient
                      (NO image, NO alpha channel) and the glyph is a vector stroke,
                      so dark corners are physically impossible at any width/DPR.
                      `shrink-0` keeps the flex row from squeezing it; `self-center`
                      vertically centers it against the (taller) counter text. The
                      gradient purples are sampled from the original artwork
                      (#9D6FF3 → #7948DD) to preserve the intended look. */}
                  <div
                    className="w-12 h-12 shrink-0 self-center flex items-center justify-center rounded-[12px]"
                    style={{
                      background:
                        "linear-gradient(135deg, #9D6FF3 0%, #7948DD 100%)",
                    }}
                    aria-label={label}
                  >
                    <Icon name={iconName} />
                  </div>
                  <div>
                    <Counter
                      className="text-black-1"
                      target={value}
                      duration={1000}
                      content="+"
                      active={inView}
                    />
                    <p className="text-black-2">{label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* "Watch How It Works" pill — opens the SAME video modal as the play
              button. Outlined purple pill per Figma; hover fills purple. */}
          <Btn
            type="button"
            onClick={handleOpen}
            aria-label="Watch how it works"
            pressScale={0.97}
            className="group mt-6 max-xl:mt-8 inline-flex items-center gap-2 rounded-[20px] border border-[#CCB2F2] px-6 py-3 text-xs font-medium uppercase tracking-wide text-purple-2 transition-colors duration-300 bg-[#EDE5FF] hover:bg-purple-1 hover:text-white"
          >
            Watch How It Works
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Btn>
        </div>

        {/* ── RIGHT: video thumbnail + play overlay ── */}
        <div>
          {/* Outer frame per Figma: 16px radius, 1.5px #E0D9ED border, #F2F0FA
              fill, soft shadow. Padding lets the fill show as a frame around the
              thumbnail. */}
          <div
            className="p-3 sm:p-4"
            style={{
              borderRadius: "16px",
              border: "1.5px solid #E0D9ED",
              background: "#F2F0FA",
              boxShadow: "0 6px 24px 0 rgba(26, 13, 64, 0.10)",
            }}
          >
            {/* Box is locked to the thumbnail's NATIVE aspect ratio (671/481).
                The video lives in a modal (not here), so this box is fully static
                → ZERO layout shift.
                ── 2026-06-22: bumped 600/430 → 671/481 ──────────────────────────
                The new thumbnail is natively 671×481. Declaring width/height as
                600×430 made next/image generate a 600px-wide source, which the
                browser then UP-SCALED to the real box width → visible blur.
                Matching the intrinsic 671×481 ships a 1:1 source = crisp.
                Ratio is unchanged (1.395), so this is NOT a layout shift. */}
            <div className="relative w-full aspect-[671/481] overflow-hidden rounded-xl">
            {/* OLD (pre 2026-06-22, kept per never-delete rule):
                <div className="relative w-full aspect-[600/430] overflow-hidden rounded-xl"> */}
            {/* ── 2026-06-22: re-art thumbnail at native 1190×853 ──────────────
                User supplied a new thumbnail. It briefly shipped as a .png while
                we eye-tested for blur; the final asset is a same-dimension WEBP
                (1190×853, 84KB) — lighter than the 378KB png with no visible blur.
                Ratio is 1.395 — IDENTICAL to the old 671×481 (1.395) — so the box
                ratio (aspect-[671/481]) is unchanged → ZERO layout shift. Declaring
                width/height at the intrinsic 1190×853 lets next/image emit a 1:1
                source for the box width = crisp (no up-scale blur). */}
            <Image
              src="/sourcing-compass/about-thumbnail.webp"
              alt="About Sourcing Compass"
              width={1190}
              height={853}
              className="w-full h-full object-contain"
            />
            {/* OLD (kept per never-delete rule):
                src=".../about-thumbnail.png" (blur-test asset, 2026-06-22);
                earlier src=".../about-thumbnail.webp" width={671} height={481};
                and earliest width={600} height={430} */}

            {/* Play button overlay — reused from cost-model/AboutOurTool.tsx
                (pulsing ring + translucent halo + inner purple circle). */}
            <Btn
              type="button"
              onClick={handleOpen}
              aria-label="Play video"
              pressScale={0.97}
              className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group"
            >
              <span className="relative flex items-center justify-center">
                {/* Pulsing ring — compositor-only animate-ping (no layout/paint
                    churn) → negligible INP/CPU and ZERO CLS. Decorative. */}
                <span
                  aria-hidden="true"
                  className="absolute inline-flex w-20 h-20 md:w-24 md:h-24 rounded-full bg-purple-1/40 animate-ping"
                />
                {/* Outer translucent halo ring with soft drop shadow so the
                    control lifts off the poster (paint-only → ZERO CLS). */}
                <span className="relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-purple-1/25 backdrop-blur-sm shadow-2xl shadow-black-1/40 transition-transform duration-300 group-hover:scale-105">
                  {/* Inner solid purple circle with glow (cost-blur-btn). */}
                  <span className="cost-blur-btn flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-purple-1 bg-opacity-90 transition group-hover:bg-opacity-100">
                    <Play className="w-7 h-7 md:w-8 md:h-8 text-white fill-white translate-x-0.5" />
                  </span>
                </span>
              </span>

              {/* Hover tooltip — makes it obvious the thumbnail is a video. */}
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
            {/* Close button. ≥1280px sits just OUTSIDE the top-right edge; below
                1280px (desk-md) it tucks just INSIDE to avoid clipping. */}
            <Btn
              type="button"
              onClick={handleClose}
              aria-label="Close video"
              pressScale={0.9}
              className="absolute top-0 right-[-3rem] desk-md:top-2 desk-md:right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-purple-1 shadow-lg ring-1 ring-black/10 transition hover:bg-gray-100 hover:scale-105"
            >
              <X className="h-6 w-6" />
            </Btn>
            {/* Wrapper locked to 16:9 (aspect-video) so the modal box is the
                same size from open (poster) through playback — no resize snap. */}
            <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-black">
              <video
                ref={videoRef}
                // Sourcing Compass showcase, hosted on CloudFront (off-repo) so
                // the bundle/git history stays light and playback streams via
                // CDN range-requests.
                src="https://d3jmviwbyolu2u.cloudfront.net/procurement/sourcing_compass_showcase_video_procurement_resource.mp4"
                // 2026-06-22: poster matches the in-page thumbnail — final
                // asset is the new same-dimension webp (briefly a .png for a
                // blur eye-test). OLD: about-thumbnail.png
                poster="/sourcing-compass/about-thumbnail.webp"
                controls
                playsInline
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AboutOurTool;

// ─────────────────────────────────────────────────────────────────────────────
// PREVIOUS IMPLEMENTATION (pre-video, image-left/content-right) — kept for
// reference per the "never delete old code" rule. Replaced by the Figma layout
// + video modal above.
// ─────────────────────────────────────────────────────────────────────────────
// function AboutOurTool() {
//   const shadow =
//     "shadow-[5.611px_11.221px_16.832px_5.611px_rgba(238, 238, 238, 0.57)]";
//
//   const { ref, inView } = useInView({
//     triggerOnce: true, // run only the first time it comes into view
//     threshold: 0.1, // how much of it must be visible
//   });
//
//   const style = {
//     borderRadius: "14px",
//     border: "0.8px solid #F3E8FF",
//     background:
//       "linear-gradient(135deg, #FFF 0%, rgba(250, 245, 255, 0.00) 100%)",
//   };
//
//   const counter = [
//     { id: 1, label: "Ports", value: 500, icon: "/sourcing-compass/port.webp" },
//     { id: 2, label: "Categories", value: 3000, icon: "/sourcing-compass/catogories.webp" },
//     { id: 1, label: "Countries", value: 150, icon: "/sourcing-compass/country.webp" },
//   ];
//
//   return (
//     <>
//       <section>
//         <div className="stn-pad-x grid xl:grid-cols-2 gap-4">
//           <div>
//             <ImageComp
//               src={"/sourcing-compass/about.webp"}
//               alt="About us Sourcing Compass"
//               width={500}
//               height={500}
//               customClassName={`w-full h-full rounded ${shadow}`}
//               defaultImageClassName={`w-full h-full object-contain`}
//             />
//           </div>
//           <div>
//             <h2 className="stn-h2 text-purple-1">About Our Tool</h2>
//             <p className="text-justify leading-8">...</p>
//             <p className="text-justify leading-8">...</p>
//             <div className="flex gap-2 flex-wrap max-md:flex-col justify-between mt-2 max-xl:mt-4">
//               {counter.map((count, index) => { ... })}
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// const [counterValues, setCounterValues] =
//   React.useState<API_COUNTER_TYPE | null>(null);

// React.useEffect(() => {
//   fetchCounterValues()
//     .then((res) => setCounterValues(res.data))
//     .catch((err) => {
//       setCounterValues(null);
//       return err;
//     });
// }, []);
