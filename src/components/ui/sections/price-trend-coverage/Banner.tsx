import Banner from "../../common/CustomBanner";

function PriceTrendCoverageBanner() {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Industrial Products Covered", isCurrent: true },
  ];

  return (
    <>
      <Banner
        defaultPadding={false}
        h1text="Price Trend Coverage"
        headClassName="mb-0"
        breadcrumbsList={breadcrumbsList}
        containerClassName="py-[25px]"
      ></Banner>
    </>
  );
}

export default PriceTrendCoverageBanner;
