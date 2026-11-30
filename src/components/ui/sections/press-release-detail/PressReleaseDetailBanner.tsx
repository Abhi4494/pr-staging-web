import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import ImageComp from "../../common/defaults/ImageComp";
import { usePressReleaseDetaiProps } from "./PressReleaseDetailContainer";

function PressReleaseDetailBanner() {

    const {Title:title, BreadCrumb:breadcrumb} = usePressReleaseDetaiProps();

  return (
    <>
      <section className="preseability-report-banner-section mb-0 relative overflow-hidden">
        <div className="banner-container pcr-banner-gradient py-[50px] px-[36px] tab-sm:p-4">
          <div className="flex flex-col-reverse md:flex-row xl:gap-28 gap-6">
            {/* Left Content */}
            <div className="text-left text-white lg:w-11/12 my-auto">
              <h1 className="stn-h1 font-medium mb-4 capitalize">
                {title}
              </h1>

              <BreadCrumbs>
                <BreadCrumb name="Home" href="/" />
                <BreadCrumb
                  name="Press Release"
                  href="/pressreleases"
                  separator={<span className={`mx-1 text-gray-2`}>/</span>}
                />
                <BreadCrumb
                  name={breadcrumb}
                  isCurrent={true}
                  classes="capitalize"
                />
              </BreadCrumbs>
            </div>

            {/* Right Image */}
            <div className="min-w-[250px] hidden justify-end lg:flex lg:w-1/12">
              <ImageComp
                src={"/press-release-detail/press_release_detail_banner_rightimg.webp"} // Replace with your actual path
                alt="Production Cost Report"
                width={500}
                height={500}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PressReleaseDetailBanner;
