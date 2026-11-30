import { StaticPageData } from "@/interfaces";
import Banner from "../../common/CustomBanner";

function MCRReportsBanner({ h1Text, breadCrumb = "Reports" }: StaticPageData) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: breadCrumb || "Reports", isCurrent: true },
  ];

  return (
    <>
      <Banner
        defaultPadding={false}
        h1text={h1Text || "Reports"}
        breadcrumbsList={breadcrumbsList}
        containerClassName="py-[25px]"
      ></Banner>
    </>
  );
}

export default MCRReportsBanner;
