import MethodologySection from "@/components/ui/sections/industrial-products-covered/MethodologySection";
import SearchSection from "@/components/ui/sections/mcr/SearchSection";
import CaseStudy from "@/components/ui/sections/mcr/CaseStudy";
import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
import MCRBanner from "@/components/ui/sections/mcr/Banner";
import KeyFeatures from "@/components/ui/sections/mcr/KeyFeatures";
import WhyProcurement from "@/components/ui/sections/mcr/WhyProcurement";
import ReportInclusionsCarousel from "@/components/ui/sections/mcr/ReportInclusionsCarousel";

function MCRHomePage() {
  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Reports", isCurrent: true },
  ];

  const stats = ["Reports", "Customers", "Industries"];

  const bannerContent = {
    h1: "Plant Project Reports",
    para: "Stay ahead of the competition with our comprehensive press releases. Become our partner to change insightful analysis to actionable strategic decision that drive business growth",
  };

  const caseStudyContent = {
    title: "One solution for each use case",
    navs: [
      {
        id: 1,
        label: "case study 1",
        isActive: true,
        href: "/case-study-1",
        content: {
          header: "Industrial Product ",
          description:
            "Procurement Resource's Production Cost Analysis Reports examine costs associated with the industrial production of a specified location-based plant and the continuing costs associated with its daily operation. Our platform provides production cost reports and prefeasibility reports for around 400+ products. The reports are available in different versions according to the customers’ needs",
          image: "/mcr-images/case-study.webp",
          buttonText: "View More",
        },
      },
      {
        id: 2,
        label: "case study 2",
        isActive: false,
        href: "/case-study-1",
        content: {
          header: "Case Study 2",
          description:
            "Procurement Resource's Production Cost Analysis Reports examine costs associated with the industrial production of a specified location-based plant and the continuing costs associated with its daily operation. Our platform provides production cost reports and prefeasibility reports for around 400+ products. The reports are available in different versions according to the customers’ needs",
          image: "/mcr-images/case-study.webp",
          buttonText: "View More",
        },
      },
      {
        id: 3,
        label: "case study 3",
        isActive: false,
        href: "/case-study-1",
        content: {
          header: "Case Study 3",
          description:
            "Procurement Resource's Production Cost Analysis Reports examine costs associated with the industrial production of a specified location-based plant and the continuing costs associated with its daily operation. Our platform provides production cost reports and prefeasibility reports for around 400+ products. The reports are available in different versions according to the customers’ needs",
          image: "/mcr-images/case-study.webp",
          buttonText: "View More",
        },
      },
    ],
  };

  return (
    <div>
      <MCRBanner
        content={bannerContent}
        stats={stats}
        breadCrumbsList={breadcrumbs}
      />
      <SearchSection />
      <ReportInclusionsCarousel/>
      <CaseStudy content={caseStudyContent} />
      <MethodologySection
        description="Throughout 2024, the Asian acetoin market experienced fluctuating trends with regional variations. Q1 began with moderate price increases driven by supply constraints from Chang Chun Plastics' maintenance shutdown in Taiwan. "
        buttonText="View More"
        bottomBgcolor="bg-gray-4"
      />
        <KeyFeatures />
        <WhyProcurement />
        <OurClientsPcr />
    </div>
  );
}

export default MCRHomePage;
