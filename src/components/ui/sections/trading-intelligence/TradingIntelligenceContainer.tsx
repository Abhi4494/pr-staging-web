"use client";

// ============================================================================
// TradingIntelligenceContainer  —  client section for /trading-intelligence
// ----------------------------------------------------------------------------
// Purpose (2026-05-22): a clean, presentation-ready landing page built to show
// a single product/marketing video to a client. The hero + video stage are the
// whole page; everything else is brand chrome.
//
// CDN SWAP POINT: the video file is hosted off-repo (CloudFront / CDN — link
// pending). When the link arrives, set `VIDEO_SRC` below to the full URL and
// (optionally) `POSTER_SRC` to a poster frame. That is the ONLY change needed —
// the component flips from the "coming soon" placeholder to a real <video>
// automatically. Until then it renders a static placeholder card so the page is
// already demo-able and the layout never shifts.
//
// CLS note: the video stage is locked to a 16:9 box (`aspect-video`) at all
// times — placeholder, poster, and playback all live inside the SAME reserved
// box, so the page geometry is fixed from first paint (zero layout shift).
// ============================================================================

import { useRef, useState } from "react";

// ── ONE-LINE SWAP POINTS ──────────────────────────────────────────────────
// Paste the CDN link here when it's shared. Empty string ("") keeps the
// placeholder showing.
const VIDEO_SRC =
  "https://d3jmviwbyolu2u.cloudfront.net/procurement/trade_intelligence.mp4";
// Optional poster frame (first-paint thumbnail before the video plays). Leave
// empty for a plain black stage.
const POSTER_SRC = "";
// ───────────────────────────────────────────────────────────────────────────

const TradingIntelligenceContainer = () => {
  // Ref to the <video> so the play button can kick off playback.
  const videoRef = useRef<HTMLVideoElement>(null);
  // Whether the user has pressed play (controls the poster/overlay state).
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    // Video mounts/updates in the same render — start playback after the tick.
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {
        // Autoplay can be blocked; native controls remain for manual play.
      });
    });
  };

  return (
    <section className="w-full mb-10">
      {/* ── Brand hero band. Subtle purple gradient using the site primary
          (#6B46C1). Text-only → no images to shift the layout. ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#6B46C1] via-[#5a37b0] to-[#3b2475]">
        {/* Decorative soft glow — purely cosmetic, absolutely positioned so it
            never affects flow. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 py-16 text-center tab-md:py-20 desk-sm:py-24">
          <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-wider text-white/90 backdrop-blur-sm">
            Procurement Resource
          </span>
          {/* Generic, video-agnostic copy — the video can be anything, so the
              heading/subheading deliberately say nothing about its subject. */}
          <h1 className="mx-auto mt-5 max-w-3xl font-lora text-4xl font-semibold leading-tight text-white tab-md:text-5xl">
            Watch the Video
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 tab-md:text-lg">
            Press play to view the video below.
          </p>
        </div>
      </div>

      {/* ── Video stage. Pulled up to overlap the hero for a polished, framed
          look. The reserved 16:9 box is the key to zero CLS. ── */}
      <div className="mx-auto -mt-10 max-w-5xl px-5 tab-md:-mt-14">
        <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-2xl">
          {/* 16:9 stage — locked at all times. */}
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            {VIDEO_SRC ? (
              // ── Real video (CDN link present) ──
              <>
                <video
                  ref={videoRef}
                  className="h-full w-full object-contain"
                  controls
                  playsInline
                  preload="metadata"
                  poster={POSTER_SRC || undefined}
                  src={VIDEO_SRC}
                />
                {/* Custom play overlay — hidden once the user starts playback.
                    Sits on top of the native <video>; pointer events pass to
                    the button only. */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handlePlay}
                    aria-label="Play video"
                    className="group absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/20"
                  >
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#6B46C1] shadow-lg transition-transform group-hover:scale-110">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="white"
                        aria-hidden
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                )}
              </>
            ) : (
              // ── Placeholder (CDN link pending). Same 16:9 box → no shift
              // when the real <video> later replaces it. ──
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1c1230] to-black text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#6B46C1]/90 shadow-lg">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="white"
                    aria-hidden
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <p className="mt-5 text-lg font-medium text-white">
                  Video coming soon
                </p>
                <p className="mt-1 text-sm text-white/60">
                  The video will appear here shortly.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Caption strip under the stage — generic, video-agnostic. */}
        <p className="my-4 text-center text-sm text-gray-500">
          Presented by Procurement Resource.
        </p>
      </div>
    </section>
  );
};

export default TradingIntelligenceContainer;
