import Image from "next/image";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import Link from "next/link";
// Author Module NOT yet wired on this route (pending API). Reused here
// purely for its standalone "Last Updated <date>" line: when `authors`
// is null/empty WrittenBySection renders ONLY that line (no byline pill),
// and self-hides entirely if the date is also blank. When the PCR
// product author API lands, pass `authors` here too — no other change.
import WrittenBySection from "../../common/WrittenBySection";

type props = {
  productName: string;
  h1Text?: string;
  // API `ModifiedDate` (pre-formatted human string, e.g. "August, 2024"),
  // threaded from PCRPageContainer → productDetails. Optional/nullable so
  // failure paths compile and the line just self-hides.
  lastUpdated?: string | null;
};

function PreseabilityReportBanner({ productName, h1Text="", lastUpdated = null }: props) {
  return (
    <>
      <section className="preseability-report-banner-section mb-0 relative overflow-hidden">
        <div className="banner-container pcr-banner-gradient py-[50px] px-[36px] tab-sm:p-4">
          <div className="flex flex-col-reverse md:flex-row xl:gap-28 gap-2">
            {/* Left Content */}
            <div className="flex flex-col text-left text-white lg:w-11/12">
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
                className="py-3 px-5 w-fit relative z-50 font-light text-white inline-block mb-6 bg-white/16 hover:bg-white hover:text-black border border-white rounded-xl"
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

              {/* "Last Updated <date>" line (2026-05-18). Author byline is
                  not wired on this route yet, so WrittenBySection renders
                  this line standalone (authors null → no pill). Sits at
                  the bottom of the left banner content, mirroring the
                  MCR / cost-analysis banner placement. `pt-4` gives it
                  rhythm below the breadcrumbs. */}
              <WrittenBySection
                authors={null}
                lastUpdated={lastUpdated}
                className="pt-4 mt-auto"
              />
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