import { CSSProperties } from "react";
import ImageComp from "../../common/defaults/ImageComp";

// types.ts
export type Industry = {
  id: number;
  name: string;
  productCount: string;
  icon: React.ReactNode | string; // You can use <img>, SVGs or Icon components
  alt?: string;
  isActive?: boolean;
};

type Props = {
  industryList: Industry[];
  className?: string;
  style?: CSSProperties;
  onIndustrySelect: (id: number, name: string, value: boolean) => void;
};

function BrowseIndustry({
  industryList,
  className,
  style,
  onIndustrySelect,
}: Props) {
  // const colSpan = industryList.length === 9 ? 8 : 6

  return (
    <>
      <section className={`relative py-6 ${className ?? ""}`}>
        {/* Background Blur effect */}
        <div className="absolute z-0 inset-0" style={style}></div>
        <div className="relative z-1 stn-pad-x grid grid-cols-12 gap-4">
          <div className="col-span-12 sm:col-span-6 lg:col-span-full xl:col-span-6">
            <h2 className="stn-h2 text-purple-1">Browse by Industry</h2>
            <p className="text-black-2">
              Explore Production Cost Reports across major sectors, each
              offering clear insights into manufacturing routes and cost
              components.{" "}
            </p>
          </div>
          {industryList && industryList.length > 0 ? (
            industryList.map(
              ({ id, name, productCount, icon, alt, isActive }, idx) => {
                return (
                  <div
                    key={name}
                    className={`${
                      idx === 0 && "xl:col-start-7"
                    } col-span-12 sm:col-span-6 lg:col-span-4 xl:col-span-3 flex justify-between ${
                      isActive ? "bg-dark-purple-1" : "bg-white/33"
                    } border-2 border-white rounded-xl cursor-pointer`}
                    onClick={() => onIndustrySelect(id, name, !isActive)}
                  >
                    <div className="p-2 space-y-2 w-2/3">
                      <p
                        className={`${
                          isActive ? "text-white" : "text-black-1"
                        } font-semibold`}
                      >
                        {name}
                      </p>
                      <p
                        className={`${
                          isActive ? "text-gray-5" : "text-gray-6"
                        }`}
                      >
                        {productCount}
                      </p>
                    </div>
                    {typeof icon === "string" ? (
                      <ImageComp
                        defaultClassName=""
                        customClassName={"p-2 w-1/3"}
                        src={icon}
                        width={500}
                        height={500}
                        alt={alt ?? "no image available"}
                      />
                    ) : (
                      icon
                    )}
                  </div>
                );
              }
            )
          ) : (
            <div className="p-4 text-center col-span-full">Loading...</div>
          )}
        </div>
      </section>
    </>
  );
}

export default BrowseIndustry;

// ${IS_ENV_LOCAL ? "p-2 w-1/3" : " h-[80%] self-end"}
{
  /* <div
  className={`p-2 w-1/3`}
  >
  // <Image
  //   src={icon}
  //   width={500}
  //   height={500}
  //   alt={alt ?? ""}
  //   className="w-full h-full object-cover"
  //   onError={(e) => {
  //     const target = e.target as HTMLImageElement;
  //     target.src = "/no_image_available.jpg";
  //   }}
  // />
  </div> */
}
