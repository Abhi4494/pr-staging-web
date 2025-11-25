import React from "react";
import ImageComp from "../../common/defaults/ImageComp";
import { usePressReleaseDetaiProps } from "./PressReleaseDetailContainer";
import Link from "next/link";

function SimilarReleases() {
  const { similar_press_releases: releases } = usePressReleaseDetaiProps();

  console.log(releases);
  return (
    <>
      <div className="bg-gray-4 p-2 mt-3">
        <p className="text-purple-1 text-center mb-2">Similar Reports</p>
        <div className="flex flex-wrap gap-2">
          {releases?.map((release, index) => {
            return (
              <Link
                key={index}
                href={`${release.Url}`}
                className="flex flex-col group lg:w-auto md:w-[49%] gap-4 p-3 bg-white border border-gray-2 rounded-lg"
              >
                <div className="flex gap-2 bg-gray-1 border border-gray-4 rounded p-2 text-ellipsis ">
                  <ImageComp
                    customClassName="w-1/4 md:w-1/3"
                    src={release.Image}
                    alt={release.Title}
                  />
                  {/* <p>Price Starting From <br></br><span className="font-bold">${release.price}</span></p> */}
                  <p className="w-full text-purple-1 mob-md:line-clamp-3 md:line-clamp-3 group-hover:underline">
                    {release.Title}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default SimilarReleases;
