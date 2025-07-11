import Banner from "../../common/CustomBanner";

function MCRReportsBanner() {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Reports", isCurrent: true },
  ];

  return (
    <>
      <Banner
        defaultPadding={false}
        h1text="Reports"
        breadcrumbsList={breadcrumbsList}
        containerClassName="md:py-[25px]"
      ></Banner>
    </>
  );
}

export default MCRReportsBanner;
