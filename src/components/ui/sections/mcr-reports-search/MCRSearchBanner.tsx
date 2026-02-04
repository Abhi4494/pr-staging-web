import { H1Text } from "@/interfaces";
import Banner from "../../common/CustomBanner";

function MCRSearchBanner({ h1Text = "Reports & Tools" }: H1Text) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Reports & Tools", isCurrent: true },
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
