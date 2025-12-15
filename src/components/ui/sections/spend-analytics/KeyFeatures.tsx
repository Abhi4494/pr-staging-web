import ImageComp from "../../common/defaults/ImageComp";
import { spendData } from "./SpendData";

function KeyFeatures() {
  const data = spendData;

  return (
    <section className="relative new-custom-complextity-caro pt-14 overflow-hidden">
      <div className="stn-pad-x">
        {/* Heading */}
        <h2 className="text-xl md:text-2xl stn-h2 text-purple-1 font-normal mb-8">
          Key Features of Our Spend Analytics Tool
        </h2>

        {/* Carousel with background image */}
        <div className="relative z-0 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {data.map((item, idx) => {
            const { title, description, icon } = item;
            return (
              <div key={idx}>
                <div className="bg-white border-1 border-gray-5 rounded-xl p-5 xl:p-3 h-full flex flex-col text-left">
                  <div className="rounded-full flex mb-4">
                    <ImageComp
                      src={icon}
                      alt="Background"
                      height={600}
                      width={1200}
                      defaultImageClassName="pointer-events-none object-contain h-full w-full"
                      defaultClassName="h-16"
                    />
                  </div>
                  <p className="font-medium text-black-1 text-lg mb-3">
                    {title}
                  </p>
                  <p className="text-base text-black-2 leading-normal">
                    {description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default KeyFeatures;
{
  /* <div className="relative z-10 max-w-7xl 2xl:w-full 2xl:px-10 2xl:max-w-none py-4 md:py-0 px-4 xl:px-3 mx-auto md:bottom-18">
    </div> */
}
{
  /* <div className="max-w-7xl 2xl:w-full 2xl:px-10 2xl:max-w-none mx-auto px-4 relative md:pb-20 gap-2 flex items-center justify-between z-10">
</div> */
}

{
  /* <div className="absolute inset-0 w-full">
                  <ImageComp
                    src="/complexity-reduction/key-feature.webp"
                    alt="Background"
                    height={600}
                    width={1200}
                    className="pointer-events-none object-cover h-full w-full"
                  />
                </div> */
}
