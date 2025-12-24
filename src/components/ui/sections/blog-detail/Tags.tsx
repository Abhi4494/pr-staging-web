import Link from "next/link";
import React from "react";
import ToolTip from "../../common/tooltips/v1/TooltipV1";
import { HashTagList } from "@/interfaces";

type Props = {
  tags?: HashTagList[];
};

function Tags({ tags }: Props) {
  if (!tags) {
    return null;
  }

  return (
    <>
      <div className="p-4 border border-gray-4 rounded bg-white">
        <h4 className="text-black-1 text-lg md:text-2xl capitalize font-semibold mb-5">
          Tags
        </h4>
        <div className="grid md:grid-cols-2 gap-3">
          {tags.map((tag, index) => {
            const hashTag = tag.TagName;
            return (
              <Link
                key={index}
                href={`/blogs/tag/${tag.TagUrl}`}
                className="group relative bg-gray-1 backdrop-blur-[26.4px] text-purple-1 p-3 mob-md:overflow-hidden"
              >
                {/* #{tag.name} */}
                <span className="block break-words md:truncate">#{hashTag}</span>
                <ToolTip
                  placement="top"
                  label={`#${hashTag}`}
                />
              </Link>
            );
          })}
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
