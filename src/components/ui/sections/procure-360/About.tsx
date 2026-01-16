import { ArrowUpRight } from "lucide-react";
import ImageComp from "../../common/defaults/ImageComp";

function About() {
  const style = {
    borderRadius: "12px",
    border: "1px solid var(--Grey-4, #EAEEFE)",
    background: "linear-gradient(0deg, #FFF 0%, #C9D7FF 55%, #F5E3FD 100%)",
  };

  return (
    <>
      <section>
        <div className="stn-pad-x pb-[25px] md:pb-[50px]">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            <div className="lg:w-1/2 h-auto flex flex-col gap-4">
              <div className="flex-grow-1 flex flex-col justify-center p-5 space-y-6 rounded-xl bg-[#FCF5FF] border border-gray-4">
                <h2 className="stn-h2 text-purple-1">About Our Tool</h2>
                <p className="text-black-1 leading-[30px]">
                  Procure360 is a comprehensive trade analytics platform built
                  to empower procurement teams, traders, category managers,
                  CXOs, and analysts with instant clarity across global markets.
                  Powered by detailed customs data, the tool brings together
                  price and volume trends, grade- and SKU-level visibility,
                  supplier-buyer mapping, opportunities identification, and even
                  shipping method insights—all in one intuitive interface.
                  Procure360 helps users save time, benchmark against the
                  market, navigate complex datasets effortlessly, and uncover
                  actionable opportunities with deeper, smarter insights at
                  every step.
                </p>
              </div>
              <div className="max-xl:lg:hidden font-heading font-medium rounded-xl py-3 md:py-6 lg:py-10 text-purple-2 text-lg md:text-2xl lg:text-3xl flex items-center justify-center gap-2 md:gap-3 lg:gap-6 bg-gray-4 border border-gray-4">
                <span>Take me to the Tool</span>
                <span>
                  <ArrowUpRight
                    className="size-8 md:size-12"
                    strokeWidth={1.5}
                  />
                </span>
              </div>
            </div>
            <div
              className="flex items-end justify-end xl:w-1/2"
              style={style}
            >
              <ImageComp
                src={"/procure-360/about.webp"}
                alt="about procure 360"
                width={500}
                height={500}
                defaultImageClassName="w-full h-full object-cover object-top-left"
                customClassName="w-[90%] h-[90%] max-lg:pt-[10%]"
              />
            </div>
          </div>
          <div className="xl:hidden max-lg:hidden font-heading font-medium rounded-xl py-3 md:py-6 lg:py-10 text-purple-2 text-lg md:text-2xl lg:text-3xl flex items-center justify-center gap-2 md:gap-3 lg:gap-6 bg-gray-4 border border-gray-4">
            <span>Take me to the Tool</span>
            <span>
              <ArrowUpRight size={50} strokeWidth={1} />
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
