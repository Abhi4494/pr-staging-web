import React from "react";

type Props = {
  tags?: { id: string; name: string }[];
};

function Tags({ tags }: Props) {
  return (
    <>
      <div className="p-4 border border-gray-4 rounded bg-white">
        <h4 className="text-black-1 text-lg md:text-2xl capitalize font-semibold mb-5">Tags</h4>
        <div className="flex flex-wrap gap-3">
          {tags && tags.length > 0 ? (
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
          )}
        </div>
      </div>
    </>
  );
}

export default Tags;
