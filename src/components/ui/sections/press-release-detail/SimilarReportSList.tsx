import React from "react";
import ImageComp from "../../common/defaults/ImageComp";
import { usePressReleaseDetaiProps } from "./PressReleaseDetailContainer";

function SimilarReleases() {

    const {similar_press_releases:releases} = usePressReleaseDetaiProps();

    console.log(releases);
  return (
    <>
      <div className="bg-gray-4 p-2 mt-3">
        <p className="text-purple-1 text-center mb-2">Similar Reports</p>
        <div className="flex flex-wrap gap-2">
          {releases?.map((release, index) => {
            return (
              <div
                key={index}
                className="flex flex-col lg:w-auto md:w-[49%] gap-4 p-3 bg-white border border-gray-2 rounded-lg"
              >
                <div className="flex gap-2 bg-gray-1 border border-gray-4 rounded p-2 text-ellipsis ">
                  <ImageComp
                    customClassName="w-1/4 md:w-1/3"
                    src={release.Image}
                    alt={release.Title}
                  />
                  {/* <p>Price Starting From <br></br><span className="font-bold">${release.price}</span></p> */}
                <p className="w-full text-purple-1 mob-md:line-clamp-3 md:line-clamp-3">
                  {release.Title}
                </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default SimilarReleases;
