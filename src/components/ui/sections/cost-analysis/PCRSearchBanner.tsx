import Banner from "../../common/CustomBanner";

function PCRSearchBanner() {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Reports & Tools", isCurrent: true },
  ];

  return (
    <>
      <Banner
        sectionClassName={"pr-gradient-1 text-white mb-0"}
        defaultPadding={false}
        h1text="Reports"
        breadcrumbsList={breadcrumbsList}
        containerClassName="py-[25px]"
        headClassName="mb-1"
      ></Banner>
    </>
  );
}

export default PCRSearchBanner;
