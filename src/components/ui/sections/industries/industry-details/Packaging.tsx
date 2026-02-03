import React from "react";
// import Image from "next/image";
// import ImageComp from "@/components/ui/common/defaults/ImageComp";
import { useIndustryDetailProps } from "./IndustryDetailContainer";

import LoaderV7 from "@/components/ui/common/loader/LoaderV7";
import ImageCompV2 from "@/components/ui/common/defaults/ImageCompV2";

const Packaging = () => {
  const { CategoryName, CategoryImage, Description } = useIndustryDetailProps();
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true); // Set state to true after client-side mount
  }, []);

  return (
    <section className="stn-pad-x py-6 md:py-12">
      <div className="container mx-auto">
        {/* <h2 className="hidden stn-h2 text-purple-1 mb-6 md:mb-4">
          {CategoryName || ""}
        </h2> */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Image */}
          <div className="order-2 lg:order-1 w-full h-full">
            <div className="relative w-full h-full aspect-[4/3] rounded-xl overflow-hidden">
              <ImageCompV2
                // src="/industries/package.webp"
                src={CategoryImage}
                alt={CategoryName}
                customClassName="w-full h-full"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2 flex flex-col justify-center">
            {/* Description */}
            <div className="text-black leading-relaxed space-y-4">
              {isClient ? (
                <p
                  className="text-base leading-relaxed text-justify xl:text-lg space-y-2"
                  dangerouslySetInnerHTML={{ __html: Description }}
                />
              ) : (
                <div className="w-full ">
                  <LoaderV7 />
                </div> // Fallback content for SSR
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Packaging;
