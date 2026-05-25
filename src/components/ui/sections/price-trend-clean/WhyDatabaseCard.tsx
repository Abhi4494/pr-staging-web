"use client";

// ============================================================================
// WhyDatabaseCard — interactive card for the "Why Procurement Database"
// carousel on /price-trends/[slug].
// ----------------------------------------------------------------------------
// Mirror of the ProcurementDatabase SlideCard pattern, adapted for the
// price-trend-clean section here:
//   • Sections.tsx is a SERVER file (no "use client") — this card is the
//     client island it renders inside PtCarousel for each WHY_DB_CARDS item.
//   • PtCarousel already pauses autoplay on container mouse-enter (see
//     pausedRef in PtCarousel.tsx), so we don't need to plumb an
//     onOpenChange autoplay-pause callback here for desktop. (Mobile taps
//     don't move PtCarousel's autoplay; the portaled tooltip's position
//     listener re-runs on scroll so the popup follows the card even if the
//     track scrolls underneath.)
//
// Behavior:
//   • Title (line-clamp-1) and content (line-clamp-4) are individually
//     interactive when actually clipped: hover (desktop) or tap (mobile)
//     reveals the full text in a portaled tooltip.
//   • A purple "Read more" pill renders at the bottom-right of the card
//     whenever EITHER the title or content is currently clipped — gives
//     mobile users (who don't see cursor-help) a clear affordance and
//     reveals title + content together in one tooltip.
// ============================================================================

import React, { useState } from "react";
import Image from "next/image";
import {
  TruncatableText,
  ReadMorePill,
} from "@/components/ui/common/TruncatableText";

type WhyDatabaseCardItem = {
  image: string;
  title: string;
  content: string;
};

type Props = {
  item: WhyDatabaseCardItem;
};

const WhyDatabaseCard: React.FC<Props> = ({ item }) => {
  // Per-card truncation flags — flip whenever the line-clamp engages /
  // disengages (e.g. on resize). The pill renders only when at least one
  // of them is true, so cards with short copy stay clean.
  const [titleTruncated, setTitleTruncated] = useState(false);
  const [contentTruncated, setContentTruncated] = useState(false);
  const showPill = titleTruncated || contentTruncated;

  return (
    <div className="w-[88%] shrink-0 snap-start p-2 sm:w-[48%] lg:w-[40%]">
      <div className="relative mb-3 h-[300px] w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 88vw, (max-width: 1024px) 48vw, 40vw"
          className="rounded-md object-cover"
        />
        <div className="absolute bottom-0 left-0 w-[70%] rounded-tr-2xl bg-white py-2 pr-6 md:w-[75%]">
          {/* Original (kept for reference — replaced by TruncatableText): */}
          {/* <h3 className="text-lg font-medium text-purple-1 md:text-2xl">
            {item.title}
          </h3> */}
          <TruncatableText
            as="h3"
            text={item.title}
            lineClamp={1}
            className="text-lg font-medium text-purple-1 md:text-2xl"
            onTruncatedChange={setTitleTruncated}
          />
        </div>
      </div>

      {/* Original (kept for reference — replaced by TruncatableText): */}
      {/* <p className="line-clamp-4 text-justify text-base leading-relaxed text-black-1">
        {item.content}
      </p> */}
      <TruncatableText
        as="p"
        text={item.content}
        lineClamp={4}
        className="text-justify text-base leading-relaxed text-black-1"
        onTruncatedChange={setContentTruncated}
      />

      {/* Pill slot — ALWAYS rendered (with min-h reserving the pill's height)
          so the card's outer dimensions never change between SSR and
          post-hydration. Previously this whole wrapper was inside
          `{showPill && (...)}`, so a card that turned out to be truncated
          grew by ~30+12 px during hydration — pushing PtCarousel's controls
          (which sit below the track) down and triggering the layout shift
          the user reported. The pill itself stays conditional inside the
          slot, so short-copy cards don't render an unused button. */}
      <div className="mt-3 flex justify-end min-h-[30px]">
        {showPill && (
          <ReadMorePill title={item.title} content={item.content} />
        )}
      </div>
    </div>
  );
};

export default WhyDatabaseCard;
