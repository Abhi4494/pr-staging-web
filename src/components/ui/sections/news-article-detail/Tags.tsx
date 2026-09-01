// 2026-06-25 — Tags sidebar overflow fix (mirrors blog-detail/Tags.tsx).
// Problem: the sidebar (`col-span-4`) rendered EVERY tag in a 2-col grid, so a
// short article with many tags made the right column dwarf the left content
// column. Fix = collapse to 3 tags behind a toggle (hard-caps initial height)
// + grid → flex-wrap (short tags share a row). Tooltip + truncation kept.
// This file already lives in a client tree (it reads context), so no new
// "use client" boundary is introduced by adding useState.
// Rollback backup: dummy/old-code/2026-06-25/news-article-detail_Tags.tsx.bak
import React, { useState } from "react";
import { useNewsArticleProps } from "./NewsArticleDetailContainer";
import ToolTip from "../../common/tooltips/v1/TooltipV1";
import Btn from "../../common/Btn";

// How many tags to show before the "+N more" toggle (user spec 2026-06-25: 3).
const COLLAPSED_COUNT = 3;

// 2026-06-25 — word-count sort layer REMOVED on user request (rolled back to
// unsorted / API tag order), mirroring blog-detail/Tags.tsx. Collapse-to-3 +
// flex-wrap (layer 1) intentionally kept. See memory
// `project_tags_sort_rollback.md` (sort shipped in merge 95a9dcd, reverted here).

function Tags() {
  const { tags: category } = useNewsArticleProps();
  // Expand/collapse state — false = collapsed (default), true = all tags shown.
  const [expanded, setExpanded] = useState(false);

  // Only render the toggle when there's actually something hidden.
  const isToggleable = category.length > COLLAPSED_COUNT;
  // Collapsed → first COLLAPSED_COUNT tags; expanded → the full list. Rendered
  // in original API order (no sort).
  const visibleTags = expanded ? category : category.slice(0, COLLAPSED_COUNT);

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
            const name = tag.TagName;
            return (
              <Btn
                href={`/news-and-articles/tag/${tag.TagUrl}`}
                key={index}
                pressScale={0.97}
                // max-w + truncate keeps very long tag names from blowing out a
                // row; the ToolTip below recovers the full name on hover.
                className="group relative bg-gray-1 backdrop-blur-[26.4px] text-purple-1 px-3 py-2 max-w-full overflow-hidden"
              >
                <span className="block truncate">#{name}</span>
                <ToolTip
                  placement="top"
                  label={`#${name}`}
                />
              </Btn>
            );
          })}
          {/* Toggle pill — styled like a tag but in the brand purple so it reads
              as an action. Toggles both ways (user spec 2026-06-25). */}
          {isToggleable && (
            <Btn
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              pressScale={0.97}
              className="bg-purple-1 text-white px-3 py-2 rounded-sm hover:opacity-90 transition-opacity"
              aria-expanded={expanded}
            >
              {expanded
                ? "Show less"
                : `+${category.length - COLLAPSED_COUNT} more`}
            </Btn>
          )}
        </div>
      </div>
    </>
  );
}

export default Tags;

{
  /* <div className="hidden absolute z-99 group-hover:hidden p-2 bg-black text-white right-[50%] bottom-10 whitespace-nowrap">
  {tag.CategoryName}
</div> */
}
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
