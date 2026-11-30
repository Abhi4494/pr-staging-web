"use client";

import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper/types";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import Link from "next/link";
// see note 1

type BannerService = {
  index: number;
  name: string;
  img: string;
  url: string;
};

type Props = {
  bannerServices: BannerService[];
  // see note 2
  onReady?: () => void;
  // see note 3
  interactive: boolean;
};

// see note 4
function syncSlideFocusability(swiper: SwiperInstance, interactive: boolean) {
  swiper.slides.forEach((slideEl) => {
    const isActive =
      interactive && slideEl.classList.contains("swiper-slide-active");
    slideEl.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((link) => {
      if (isActive) {
        link.removeAttribute("tabindex");
        link.removeAttribute("aria-hidden");
      } else {
        link.setAttribute("tabindex", "-1");
        link.setAttribute("aria-hidden", "true");
      }
    });
  });
}

export default function HomePageBannerSwiper({
  bannerServices,
  onReady,
  interactive,
}: Props) {
  // see note 5
  const swiperRef = useRef<SwiperInstance | null>(null);

  // see note 6
  useEffect(() => {
    if (swiperRef.current) {
      syncSlideFocusability(swiperRef.current, interactive);
    }
  }, [interactive]);

  return (
    <Swiper
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
      }}
      onInit={(swiper) => {
        syncSlideFocusability(swiper, interactive);
        // see note 7
        setTimeout(() => onReady?.(), 300);
      }}
      onSlideChange={(swiper) => syncSlideFocusability(swiper, interactive)}
      onSlideChangeTransitionEnd={(swiper) =>
        syncSlideFocusability(swiper, interactive)
      }
      onBreakpoint={(swiper) => syncSlideFocusability(swiper, interactive)}
      loop={true}
      spaceBetween={30}
      slidesPerView={1}
      breakpoints={{
        767: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 2.9 },
      }}
      navigation={{
        prevEl: ".swiper-button-prev-custom-1",
        nextEl: ".swiper-button-next-custom-1",
      }}
      modules={[Navigation, Pagination]}
    >
      {bannerServices.map((item, idx) => (
        <SwiperSlide key={idx}>
          {item.img && (
            <Link
              href={item.url}
              // see note 8
              tabIndex={interactive && idx === 0 ? undefined : -1}
              aria-hidden={interactive && idx === 0 ? undefined : true}
              className="block relative w-full rounded-lg md:border border-white/20 aspect-[431/216] active:scale-[0.98] transition-transform duration-100"
            >
              <Image
                alt={item.name}
                src={item.img}
                fill
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 384px, 384px"
                priority={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                quality={75}
                className="w-full h-full rounded-lg object-cover"
              />
            </Link>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

/* NOTES

[1] Line 10 area, retired `useState` import.
    2026-05-08 — `useState` no longer used here; the swiperReady state moved
    up to the parent (`HomePageBanner.tsx`) as part of the skeleton-until-init
    CLS fix. The parent decides whether to render the static fallback or this
    swiper based on the same readiness signal that this component used to
    consume internally. Kept as a rollback pointer rather than deleted, per
    the "never delete old code" repo rule:

      import { useState } from "react";

[2] `onReady` prop (Props type).
    2026-05-08 — Optional readiness callback. Called once Swiper has
    finished its `onInit` cycle plus a 300 ms safety delay (matches the
    pre-existing internal timing — chosen empirically because Swiper's
    slide-translate transition can fire one more frame after onInit). The
    parent uses this to flip its `swiperReady` state, at which point the
    static fallback unmounts and this swiper takes over the visible carousel
    slot. Marked optional so any future caller that doesn't need the
    skeleton-until-init coordination can omit it.

[3] `interactive` prop (Props type).
    2026-09-10 — True once the parent's `swiperReady` is true, i.e. once
    this Swiper has actually taken over the visible carousel slot from
    `StaticCarouselFallback`. Before that, the real Swiper is mounted but
    sitting in the parent's absolute-positioned, opacity-0,
    pointer-events-none, aria-hidden wrapper purely so it can run its init
    cycle without affecting the visible layout (see HomePageBanner.tsx note
    12) — it is NOT the thing on screen yet, so nothing inside it should be
    keyboard-reachable either. `syncSlideFocusability` (note 4) uses this
    flag to force every slide link non-tabbable while `false`, closing a gap
    where a keyboard user tabbing in during that pre-ready window could
    reach this hidden Swiper's active-slide link as an invisible extra stop
    right after `StaticCarouselFallback`'s 3 visible cards (found via a
    held-open repro of the pre-ready window; a `ref`+`el.inert` attempt to
    fix it from the parent side didn't reliably apply in testing, so the
    fix was folded into this already-verified mechanism instead).

[4] `syncSlideFocusability` function.
    2026-09-10 — Only the slide Swiper currently considers "active" should
    be reachable via Tab, AND ONLY once this Swiper is `interactive` (note
    3) — otherwise every slide is forced non-tabbable. `loop: true` makes
    Swiper clone the real slides into extra DOM nodes
    (`swiper-slide-duplicate`) for seamless wraparound, and those clones
    live outside React's tree, so they can't be gated with a per-item React
    prop — they have to be walked via the live DOM each time the active
    slide (or `interactive`) changes. Every non-tabbable slide's link gets
    tabindex="-1" + aria-hidden, so Tab skips straight from the active
    slide's link to whatever follows the carousel in the page instead of
    cycling through every (duplicated) slide forever, and skips this Swiper
    entirely while it's still the hidden, pre-ready copy.

    Deliberately NOT using Swiper's `A11y` module for this: its
    `handleFocus` listener calls `swiper.slideToLoop(...)` whenever a
    non-active slide receives focus, which moves the carousel just from
    tabbing — the exact side effect being fixed here. `A11y` also never sets
    tabindex on slides itself (only on the prev/next nav buttons), so it
    doesn't solve the unbounded-tab-loop problem either.

[5] `swiperRef`.
    2026-09-10 — Holds the Swiper instance (set via `onSwiper`) so the
    `interactive`-change effect (note 6) can re-run `syncSlideFocusability`
    when the parent flips `swiperReady` — Swiper's own lifecycle events
    (`onSlideChange` etc.) don't fire just because the parent's readiness
    state changed, so this is the one case `syncSlideFocusability` needs to
    be invoked from outside a Swiper event callback.

[6] `useEffect` re-running `syncSlideFocusability` on `interactive` change.
    2026-09-10 — See note 5. Without this, a slide that was forced
    non-tabbable while `!interactive` would stay non-tabbable forever once
    `interactive` flips true, since nothing else would re-evaluate it.

[7] `onInit` — 300 ms `onReady` delay.
    2026-05-08 — Same 300 ms safety delay as before, but the signal is now
    propagated UP to the parent via `onReady` instead of mutating a local
    state. The parent uses it to swap from static fallback (in flow) to this
    swiper (also in flow) — see HomePageBanner.tsx for the swap mechanics
    and per-CWV impact rationale. Old code:

      setTimeout(() => setSwiperReady(true), 300);

[8] Slide `<Link>` `tabIndex`/`aria-hidden`.
    2026-09-10 — SSR-safe baseline before Swiper mounts and
    `syncSlideFocusability` (note 4) takes over: only the first real slide
    is tabbable, and only once `interactive`, matching the post-init state.

*/
