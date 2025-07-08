"use client";

import Counter from "@/components/ui/common/Counter";
import Banner from "@/components/ui/common/CustomBanner";
import MethodologySection from "@/components/ui/sections/industrial-products-covered/MethodologySection";
import SearchSection from "@/components/ui/sections/mcr/SearchSection";
import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";

function MCRHomePage() {
  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Reports", isCurrent: true },
  ];

  const stats = ["Reports", "Customers", "Industries"];

  const content = {
    h1: "Plant Project Reports",
    para: "Stay ahead of the competition with our comprehensive press releases. Become our partner to change insightful analysis to actionable strategic decision that drive business growth",
  };

  return (
    <div>
      <Banner
        sectionClassName="bg-[url(/mcr-images/banner.webp)] bg-no-repeat bg-cover text-white"
        h1text={content.h1}
        paraText={content.para}
        breadcrumbsList={breadcrumbs}
        paraclassName="text-gray-5"
        leftColProps={{ xs: 12, md: 6 }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left text-white max-w-4xl my-4 md:my-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-black-1/50 p-6 flex flex-col justify-center min-h-[138px]"
            >
              <Counter
                target={index === 0 ? 3133 : index === 1 ? 1000 : 79}
                duration={4000}
                content="+"
                className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
              />
              <p className="mt-1 opacity-60">{item}</p>
            </div>
          ))}
        </div>
      </Banner>
      <SearchSection />
      <MethodologySection
        onClick={() => console.log("Methodology Clicked")}
        description="Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. "
        buttonText="View More"
        bottomBgcolor="bg-gray-4"
      />
      <OurClientsPcr />
    </div>
  );
}

export default MCRHomePage;
