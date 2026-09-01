"use client"; // Needs client-side interactivity: clicking the thumbnail opens the video popup.

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { Play, X } from "lucide-react";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";
import useScrollLock from "@/hooks/useScrollLock";
import Btn from "../../common/Btn";

// Procure360 "About Our Tool" showcase video.
// Implementation mirrors cost-model/AboutOurTool exactly (per request): the
// in-page thumbnail is a PERMANENT static poster — we never swap a <video>
// into the page flow (which would squish the 16:9 clip into the poster box and
// jerk the layout). Instead the play button opens the video in a fixed-position
// modal that plays the full 16:9 frame on a dark backdrop, so the in-page box
// can never shift (zero CLS) and the video is never scaled down.
//
// NOTE: UI here is intentionally just the working video for now — the bespoke
// procure-360 visual treatment will be layered on in a follow-up.
const AboutVideo = () => {
  // Whether the video popup is open.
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
    <>
      {/* Thumbnail (about-v2.webp) is a PERMANENT static poster — it never gets
          replaced in the page flow, so the box can never shift. The play button
          opens the video in a fixed-position popup instead. This sits in the
          right-hand slot of the About section's two-column layout and mirrors
          the presentation of the old static image (90% size, bottom-right
          aligned by the parent) so the section UI is unchanged. */}
      <div className="relative w-full h-full">
        <Image
          src="/procure-360/about-v2.webp"
          alt="Procure360 tool showcase"
          width={701}
          height={328}
          className="w-full h-full object-contain object-center"
          // Not above-the-fold (sits below banner + intro), so no `priority`.
          sizes="(max-width: 1024px) 100vw, 50vw"
        />

        {/* Play button overlay — fills the poster so the whole thumbnail is the
            click target. */}
        <Btn
          type="button"
          onClick={handleOpen}
          aria-label="Play video"
          pressScale={0.97}
          className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group"
        >
          {/* Play-control cluster — `relative` so the pulsing ring sits absolutely
              BEHIND the halo without taking layout space (never nudges the box). */}
          <span className="relative flex items-center justify-center">
            {/* Pulsing ring — Tailwind's compositor-only `animate-ping` (scale +
                opacity). Signals "playable media" at rest. Negligible INP/CPU,
                ZERO CLS. Purely decorative → aria-hidden. */}
            <span
              aria-hidden="true"
              className="absolute inline-flex w-16 h-16 md:w-20 md:h-20 rounded-full bg-purple-1/40 animate-ping"
            />
            {/* Outer translucent halo ring — soft dark shadow lifts the control
                off the poster so it never merges into it. Paint-only → ZERO CLS. */}
            <span className="relative flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-purple-1/25 backdrop-blur-sm shadow-2xl shadow-black-1/40 transition-transform duration-300 group-hover:scale-105">
              {/* Inner solid purple circle with glow (cost-blur-btn). */}
              <span className="cost-blur-btn flex items-center justify-center w-11 h-11 md:w-14 md:h-14 rounded-full bg-purple-1 bg-opacity-90 transition group-hover:bg-opacity-100">
                <Play className="w-5 h-5 md:w-7 md:h-7 text-white fill-white translate-x-0.5" />
              </span>
            </span>
          </span>

          {/* Hover tooltip — makes it obvious the thumbnail is a video. Sits just
              below the play circle, fades in on hover. pointer-events-none so it
              never blocks the click. */}
          <span
            role="tooltip"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-12 whitespace-nowrap rounded-md bg-black-1/80 px-3 py-1.5 text-xs md:text-sm font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            Watch the video
          </span>
        </Btn>
      </div>

      {/* Video popup — fixed overlay, so mounting/unmounting it does NOT shift
          any in-page content. Plays the full 16:9 video at its natural ratio
          (no squishing), centered on a dark backdrop. */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Procure360 showcase video"
        >
          <div ref={modalRef} className="relative w-full max-w-5xl">
            {/* Close button. At ≥1280px it sits just OUTSIDE the video's
                top-right edge (room to spare at max-w-5xl). Below 1280px the
                modal stretches near full-width, so we tuck it just INSIDE the
                top corner to avoid clipping off-screen. */}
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
                the same size from the instant it opens (poster showing) through
                playback — no resize snap. object-contain keeps the frame
                undistorted with letterbox gutters if the source isn't exactly
                16:9. */}
            <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-black">
              <video
                ref={videoRef}
                // Hosted on CloudFront (off-repo) → keeps the bundle/git history
                // light and serves via CDN with range-requests so playback
                // starts fast.
                src="https://d3jmviwbyolu2u.cloudfront.net/procurement/Procure360_show_case.mp4"
                poster="/procure-360/about-v2.webp"
                controls
                playsInline
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AboutVideo;
