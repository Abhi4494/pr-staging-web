"use client"; // MUST be the first line — SWC ignores it under a leading comment block, which breaks the RSC boundary (useState leaf was a server comp; now a client leaf)

// 2026-06-25 — Tags sidebar overflow fix (blog + news share this pattern).
// Problem: the sidebar (`col-span-4`) rendered EVERY tag in a 2-col grid, so a
// short article with many tags made the right column dwarf the left content
// column (height race between the two grid columns). Fix = collapse to 3 tags
// behind a toggle (hard-caps the initial height regardless of tag count) and
// switch the grid → flex-wrap so short tags share a row instead of each eating
// a half-column. Tooltip + truncation kept so long tag names stay readable.
// Rollback backup: dummy/old-code/2026-06-25/blog-detail_Tags.tsx.bak

import Link from "next/link";
import React, { useMemo, useState } from "react";
import ToolTip from "../../common/tooltips/v1/TooltipV1";
import { HashTagList } from "@/interfaces";

type Props = {
  tags?: HashTagList[];
};

// How many tags to show before the "+N more" toggle (user spec 2026-06-25: 3).
const COLLAPSED_COUNT = 3;

// 2026-06-25 — pack-tighter sort: order tags by word count ascending so the
// shortest chips lead. flex-wrap fills a row left→right, so leading with short
// tags fits more per row and drops the total row count. Tie-break on raw
// character length (the real driver of chip width) so equal-word-count tags
// still pack by width. NOTE: this reorders tags, so any editorial "most
// important first" intent is dropped in favour of the layout win.
const wordCount = (s: string): number =>
  s.trim().split(/\s+/).filter(Boolean).length;
const byPackingOrder = (a: HashTagList, b: HashTagList): number =>
  wordCount(a.TagName) - wordCount(b.TagName) ||
  a.TagName.length - b.TagName.length;

function Tags({ tags }: Props) {
  // Expand/collapse state — false = collapsed (default), true = all tags shown.
  const [expanded, setExpanded] = useState(false);

  // Sort a COPY (never mutate the prop) by packing order. Memoised on `tags`
  // so toggling expand/collapse doesn't re-sort. `tags` may be undefined here,
  // so this hook runs before the early return below (Rules of Hooks).
  const sortedTags = useMemo(
    () => (tags ? [...tags].sort(byPackingOrder) : []),
    [tags]
  );

  if (!tags) {
    return null;
  }

  // Only render the toggle when there's actually something hidden.
  const isToggleable = sortedTags.length > COLLAPSED_COUNT;
  // Collapsed → first COLLAPSED_COUNT tags; expanded → the full list.
  const visibleTags = expanded
    ? sortedTags
    : sortedTags.slice(0, COLLAPSED_COUNT);

  return (
    <>
      <div className="p-4 border border-gray-4 rounded bg-white">
        <h4 className="text-black-1 text-lg md:text-2xl capitalize font-semibold mb-5">
          Tags
        </h4>
        {/* grid md:grid-cols-2 → flex flex-wrap: chips size to content and share
            rows, cutting the card height for the same tag count. */}
        <div className="flex flex-wrap gap-3">
          {visibleTags.map((tag, index) => {
            const hashTag = tag.TagName;
            return (
              <Link
                key={index}
                href={`/blogs/tag/${tag.TagUrl}`}
                // max-w + truncate keeps very long tag names from blowing out a
                // row; the ToolTip below recovers the full name on hover.
                className="group relative bg-gray-1 backdrop-blur-[26.4px] text-purple-1 px-3 py-2 max-w-full overflow-hidden"
              >
                {/* #{tag.name} */}
                <span className="block truncate">#{hashTag}</span>
                <ToolTip
                  placement="top"
                  label={`#${hashTag}`}
                />
              </Link>
            );
          })}
          {/* Toggle pill — styled like a tag but in the brand purple so it reads
              as an action. Toggles both ways (user spec 2026-06-25). */}
          {isToggleable && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="bg-purple-1 text-white px-3 py-2 rounded-sm hover:opacity-90 transition-opacity"
              aria-expanded={expanded}
            >
              {expanded
                ? "Show less"
                : `+${sortedTags.length - COLLAPSED_COUNT} more`}
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default Tags;

{/* <div className="hidden absolute z-99 group-hover:hidden p-2 bg-black text-white right-[50%] bottom-10 whitespace-nowrap">
  {tag.name}
</div> */}
{
  /* {tags && tags.length > 0 ? (
  tags.map((tag) => (
    <div
      key={tag.id}
      className=" bg-gray-1 backdrop-blur-[26.4px] text-purple-1 p-3"
    >
      #{tag.name}
    </div>
  ))
) : (
  <div>Loading...</div>
)} */
}
