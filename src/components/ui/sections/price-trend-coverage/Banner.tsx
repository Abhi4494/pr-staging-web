import { StaticPageData } from "@/interfaces";
import Banner from "../../common/CustomBanner";

function PriceTrendCoverageBanner({
  h1Text = "Price Trend Coverage",
  breadCrumb = "Resource Center",
}: StaticPageData) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: breadCrumb || "Resource Center", isCurrent: true },
  ];

  return (
    <>
      <Banner
        defaultPadding={false}
        h1text={h1Text || "Price Trend Coverage"}
        headClassName="mb-0"
        breadcrumbsList={breadcrumbsList}
        containerClassName="py-[25px]"
      ></Banner>
    </>
  );
}

export default PriceTrendCoverageBanner;
