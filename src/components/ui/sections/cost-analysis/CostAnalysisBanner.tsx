import Banner from "../../common/CustomBanner";

function CostAnalysisBanner() {
  const breadcrumbs = [
    {
      name: "home",
      href: "/",
      isCurrent: false,
    },
    {
      name: "Cost Analysis",
      href: "/cost-analysis",
      isCurrent: true,
    },
  ];
  return (
    <>
      <Banner
        sectionClassName={"pr-gradient-1 text-white mb-0"}
        h1text="Cost Analysis"
        breadcrumbsList={breadcrumbs}
        defaultPadding={false}
        containerClassName="py-[25px]"
        headClassName="mb-1"
      />
    </>
  );
}

export default CostAnalysisBanner;
