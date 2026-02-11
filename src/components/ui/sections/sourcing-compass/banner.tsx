"use client";
import { useStaticPageData } from "@/hooks/useStaticPageData";
import Banner from "../../common/CustomBanner";

function SourcingCompassBanner() {
  const apiBody = {
    slug: "sourcing-compass",
  };
  const defaultH1Text = "Sourcing Compass";
  const defaultBreadCrumb = "Sourcing Compass";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );
  const breadCrumbs = [
    { id: 1, name: "Home", href: "/", isCurrent: false },
    { id: 2, name: breadCrumb || "Sourcing Compass", isCurrent: true },
  ];

  return (
    <>
      <Banner
        sectionClassName={`sourcing-compass-banner md:bg-[url('/sourcing-compass/banner.webp')] bg-cover bg-no-repeat text-white`}
        containerClassName={`lg:pb-[150px]`}
        h1text={h1Text || "Sourcing Compass"}
        paraText="Global trade is becoming increasingly complex, driven by constantly evolving tariff regimes, volatile freight markets and diverse tax structures. What may appear to be a cost-effective sourcing option at first glance often conceals hidden cost drivers that significantly impact true landed cost. As supply chains span multiple geographies and regulatory environments, gaining clear, end-to-end cost visibility has become essential for informed sourcing decisions."
        breadcrumbsList={breadCrumbs}
        leftColClassName="md:w-2/3 xl:w-1/2"
        paraclassName="md:max-lg:w-[600px] md:pr-8"
      />
    </>
  );
}

export default SourcingCompassBanner;
