import { StaticPageData } from "@/interfaces";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

function Banner({
  h1Text = "Industrial Products Covered",
  breadCrumb = "Industrial Products Covered",
}: StaticPageData) {
  return (
    <>
      <section className="mb-0">
        <div className="stn-pad-x py-[25px] pr-gradient-1 text-white">
          <div>
            <h1 className="stn-h1">
              {h1Text || "Industrial Products Covered"}
            </h1>
            <BreadCrumbs>
              <BreadCrumb href="/" name="Home" />
              <BreadCrumb
                name={breadCrumb || "Industrial Products Covered"}
                isCurrent={true}
              />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </>
  );
}

export default Banner;
