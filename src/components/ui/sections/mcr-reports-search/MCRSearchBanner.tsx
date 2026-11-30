import { StaticPageData } from "@/interfaces";
import Banner from "../../common/CustomBanner";

function MCRSearchBanner({
  h1Text = "Reports & Tools",
  breadCrumb = "Reports & Tools",
}: StaticPageData) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: breadCrumb || "Reports & Tools", isCurrent: true },
  ];

  return (
    <>
      <Banner
        sectionClassName={"pr-gradient-1 text-white mb-0"}
        defaultPadding={false}
        h1text={h1Text || "Reports & Tools"}
        breadcrumbsList={breadcrumbsList}
        containerClassName="py-[25px]"
        headClassName="mb-1"
      ></Banner>
    </>
  );
}

export default MCRSearchBanner;
