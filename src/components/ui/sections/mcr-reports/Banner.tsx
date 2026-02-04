import { H1Text } from "@/interfaces";
import Banner from "../../common/CustomBanner";

function MCRReportsBanner({ h1Text }: H1Text) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Reports", isCurrent: true },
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
