"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import Link from "next/link";
import LinkPendingIndicator from "@/components/ui/common/LinkPendingIndicator";
// 2026-05-08 — `useState` no longer used here; the swiperReady state moved
// up to the parent (`HomePageBanner.tsx`) as part of the skeleton-until-init
// CLS fix. The parent decides whether to render the static fallback or this
// swiper based on the same readiness signal that this component used to
// consume internally. Import kept commented for the single-line rollback
// path rather than deleted, per the "never delete old code" repo rule.
// import { useState } from "react";

type BannerService = {
  index: number;
  name: string;
  img: string;
  url: string;
};

type Props = {
  bannerServices: BannerService[];
  // 2026-05-08 — Optional readiness callback. Called once Swiper has
  // finished its `onInit` cycle plus a 300 ms safety delay (matches the
  // pre-existing internal timing — chosen empirically because Swiper's
  // slide-translate transition can fire one more frame after onInit).
  // The parent uses this to flip its `swiperReady` state, at which
  // point the static fallback unmounts and this swiper takes over the
  // visible carousel slot. Marked optional (no `?` semantics — it's
  // typed `?` below) so that any future caller that doesn't need the
  // skeleton-until-init coordination can omit it.
  onReady?: () => void;
};

export default function HomePageBannerSwiper({
  bannerServices,
  onReady,
}: Props) {
  // 2026-05-08 — Local `swiperReady` state + the `max-w-[431px]
  // max-h-[216px]` band-aid on each <Link> RETIRED.
  //
  // Why retired:
  //   The local state existed to gate a className-based size cap that
  //   tried to constrain the slides during the brief pre-init window
  //   when Swiper hadn't yet computed slidesPerView widths — the
  //   slides would otherwise stack vertically at full container width
  //   and balloon the carousel container's height (root cause of the
  //   2-step CLS jump fixed in this commit). The band-aid was visually
  //   tolerable but didn't prevent the layout shift, since the cap
  //   itself was 216 px tall × 5 stacked slides ≈ 1080 px — still much
  //   taller than the fallback's ~160 px.
  //
  //   The new parent-side skeleton-until-init pattern eliminates the
  //   problem at the source: this swiper now renders inside an
  //   absolute-positioned + invisible wrapper during the entire pre-
  //   init window, so its geometry never participates in layout. With
  //   the geometry isolated, neither the local state nor the size cap
  //   serve any purpose.
  //
  // Old code kept commented for rollback:
  //
  //   const [swiperReady, setSwiperReady] = useState(false);
  //
  //   ...inside the Link className:
  //     `... ${!swiperReady ? "max-w-[431px] max-h-[216px]" : ""}`

  return (
    <Swiper
      onInit={() => {
        // 2026-05-08 — Same 300 ms safety delay as before, but the
        // signal is now propagated UP to the parent via `onReady`
        // instead of mutating a local state. The parent uses it to
        // swap from static fallback (in flow) to this swiper (also
        // in flow) — see HomePageBanner.tsx for the swap mechanics
        // and per-CWV impact rationale.
        //
        // Old:
        //   setTimeout(() => setSwiperReady(true), 300);
        // New:
        setTimeout(() => onReady?.(), 300);
      }}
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
              className="block relative w-full rounded-lg md:border border-white/20 aspect-[431/216] active:scale-[0.98] transition-transform duration-100"
            >
              <LinkPendingIndicator overlay />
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
