import Image from "next/image";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

function PreseabilityReportBanner() {
  return (
    <>
      <section className="preseability-report-banner-section mb-0">
        <div className="banner-container pcr-banner-img py-[50px] px-[36px] tab-sm:p-4">
          <div className="flex flex-col-reverse md:flex-row xl:gap-28 md:gap-8 gap-2">
            {/* Left Content */}
            <div className="flex-1 text-left text-white">
              <h1 className="stn-h2 font-medium mb-4">1,1-Difluoroethane</h1>
              <p className="text-md text-gray-5 mb-4 ">
                The report provides a detailed analysis essential for
                establishing a 1,1-Difluoroethane manufacturing plant. It
                encompasses all critical aspects necessary for
                1,1-Difluoroethane production, including the cost of
                1,1-Difluoroethane production, 1,1-Difl...
              </p>
              <a
                href="#"
                className="text-white hover:underline inline-block mb-6"
              >
                Read More
              </a>

              <BreadCrumbs>
                <BreadCrumb name="Home" href="/" />
                <BreadCrumb
                  name="All Product"
                  separator={<span className={`mx-1 text-gray-2`}>/</span>}
                />
                <BreadCrumb name="1,1-Difluoroethane" isCurrent={true} />
              </BreadCrumbs>
            </div>

            {/* Right Image */}
            <div className="flex flex justify-center lg:justify-end">
              <div className="tab-sm:w-full">
                <Image
                  src={"/banner-right-img.webp"} // Replace with your actual path
                  alt="Production Cost Report"
                  width={500}
                  height={500}
                  className="w-full h-auto shadow-lg rounded-md"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PreseabilityReportBanner;
