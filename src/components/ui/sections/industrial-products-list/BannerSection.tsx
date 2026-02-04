import { H1Text } from "@/interfaces";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

function bannerSection({
  h1Text = "Our Production Cost Report Catalogue",
}: H1Text) {
  return (
    <>
      <section className="mb-0">
        <div className="stn-pad-x pr-gradient-1 py-[25px]">
          <div>
            <h1 className="stn-h1 text-white">
              {h1Text || "Our Production Cost Report Catalogue"}
            </h1>
            <p className="text-gray-5 mb-2 opacity-90">
              Find product-specific cost reports instantly.
            </p>
            <BreadCrumbs>
              <BreadCrumb
                name="Home"
                classes="text-gray-2/100"
                href="/"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb name="Industrial Products Covered" isCurrent={true} />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </>
  );
}

export default bannerSection;
