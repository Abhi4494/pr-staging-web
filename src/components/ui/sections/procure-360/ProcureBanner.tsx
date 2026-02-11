"use client";
import { useStaticPageData } from "@/hooks/useStaticPageData";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

function ProcureBanner() {
  const apiBody = {
    slug: "procure-360",
  };
  const defaultH1Text = "Procure 360";
  const defaultBreadCrumb = "Procure 360";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );
  return (
    <>
      <section
        className={`bg-[url('/procure-360/banner.webp')] bg-blend-soft-light bg-no-repeat bg-cover bg-center`}
      >
        <div className="stn-pad-x py-[25px] md:pt-[50px] md:pb-[80px]">
          <div className="w-full lg:w-1/2">
            <h1 className="stn-h1 text-white mb-3">
              {h1Text || "Procure 360"}
            </h1>
            <p className="text-gray-5 mb-2">
              See Your Trade Data Like Never Before
            </p>
            <p className="text-gray-5 mb-6">
              Dive into country level product analytics, explore supplier and
              buyer trends, and uncover price-volume patterns with precision. A
              smarter way to manage sourcing and global trade decisions.{" "}
            </p>
            <BreadCrumbs>
              <BreadCrumb href="/" name="Home" isCurrent={false} />
              <BreadCrumb
                href="/procure-360"
                name={breadCrumb || "Procure 360"}
                isCurrent={true}
              />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProcureBanner;
