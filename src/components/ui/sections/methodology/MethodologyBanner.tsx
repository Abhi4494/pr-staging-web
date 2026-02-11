import { StaticPageData } from "@/interfaces";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

function MethodologyBanner({
  h1Text = "Methodology",
  breadCrumb = "",
}: StaticPageData) {
  return (
    <>
      <section className="mb-0">
        <div className="stn-pad-x pr-gradient-1 py-[25px]">
          <div>
            <h1 className="stn-h1 text-white mb-2">
              {h1Text || "Methodology"}
            </h1>
            <p className="text-white mb-2 hidden">
              Discover the methodologies behind our tools, designed to optimise
              procurement, sourcing, and supplier management.
            </p>
            <BreadCrumbs>
              <BreadCrumb
                name="Home"
                href="/"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb name={breadCrumb || "Methodology"} isCurrent={true} />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </>
  );
}

export default MethodologyBanner;
