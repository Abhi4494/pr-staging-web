import Image from "next/image";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import Link from "next/link";

type props = {
  productName: string;
  h1Text?: string;
};

function PreseabilityReportBanner({ productName, h1Text="" }: props) {
  return (
    <>
      <section className="preseability-report-banner-section mb-0 relative overflow-hidden">
        <div className="banner-container pcr-banner-gradient py-[50px] px-[36px] tab-sm:p-4">
          <div className="flex flex-col-reverse md:flex-row xl:gap-28 gap-2">
            {/* Left Content */}
            <div className="text-left text-white lg:w-11/12 my-auto">
              <h1 className="stn-h1 font-medium mb-4 capitalize">
                {h1Text || `${productName} Production Cost Reports`} 
              </h1>
              {/* <p className="text-md text-gray-5 mb-4 lg:pr-28 leading-8">
                The report provides a detailed analysis essential for
                establishing a 1,1-Difluoroethane manufacturing plant. It
                encompasses all critical aspects necessary for
                1,1-Difluoroethane production, including the cost of
                1,1-Difluoroethane production, 1,1-Difl...
              </p> */}
              <Link
                href="/cost-analysis"
                className="py-3 px-5 relative z-50 font-light text-white inline-block mb-6 bg-white/16 hover:bg-white hover:text-black border border-white rounded-xl"
                >
                View All Reports
              </Link>

              <BreadCrumbs>
                <BreadCrumb name="Home" href="/" />
                <BreadCrumb
                  name="All Product"
                  href="/industrial-products-list"
                  separator={<span className={`mx-1 text-gray-2`}>/</span>}
                  />
                <BreadCrumb
                  name={productName}
                  isCurrent={true}
                  classes="capitalize"
                />
              </BreadCrumbs>
            </div>

            {/* Right Image */}
            <div className="min-w-[250px] hidden lg:flex lg:w-1/12">
              <Image
                src={"/banner-right-img.webp"} // Replace with your actual path
                alt="Production Cost Report"
                width={500}
                height={500}
                // className="w-full xl:w-[85%] h-auto shadow-lg rounded-md"
                priority
                />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PreseabilityReportBanner;

{/* <div className="absolute w-[60%] desk-xl:bottom-[-350px] bottom-[-300px] xl:left-[-50px] hidden xl:hidden">
  <Image
    src={"/banner-left-img.png"}
    width={500}
    height={500}
    alt={"white waves"}
    className="w-full h-full object-contain"
  />
</div> */}