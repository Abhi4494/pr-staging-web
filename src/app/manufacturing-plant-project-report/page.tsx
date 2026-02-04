import SearchSection from "@/components/ui/sections/mcr/SearchSection";
import CaseStudy from "@/components/ui/sections/mcr/CaseStudy";
import OurClientsPcr from "@/components/ui/sections/pcr/OurClientsPcr";
import MCRBanner from "@/components/ui/sections/mcr/Banner";
// import KeyFeatures from "@/components/ui/sections/mcr/KeyFeatures";
import WhyProcurement from "@/components/ui/sections/mcr/WhyProcurement";
import ReportInclusionsCarousel from "@/components/ui/sections/mcr/ReportInclusionsCarousel";
import MethodologySection from "@/components/ui/sections/pcr/MethodologySection";
import { fetchSeoData } from "@/lib/seo-data/api";
import { seoImage, seoImageObj } from "@/utils/helpers";
import { usePageH1Text } from "@/hooks/usePageH1Text";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const apiBody = {
    slug: "manufacturing-plant-project-report",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined) return;

  return {
    title: seoData.MetaTitle || "Procurement Resource",
    description: seoData.MetaDescription,
    alternates: {
      canonical: seoData.CanonicalUrl,
    },
    keywords: seoData.MetaKeywords,
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags,
      breadcrumb: seoData.BreadCrumb,
    },
    openGraph: {
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      url: seoData.CanonicalUrl,
      siteName: "Procurement Resource",
      type: "website",
      images: [seoImageObj],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.MetaTitle || "Procurement Resource",
      description: seoData.MetaDescription,
      images: [seoImage],
      site: "@cliqtax",
    },
  };
}

function MCRHomePage() {

  const apiBody = {
    slug: "manufacturing-plant-project-report",
  };

  const defaultH1Text = "Manufacturing Plant Project Report";

  const { h1Text } = usePageH1Text(apiBody, defaultH1Text);

  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Reports", isCurrent: true },
  ];

  const stats = ["Reports", "Customers", "Industries"];

  const bannerContent = {
    h1: h1Text || "Manufacturing Plant Project Report",
    para: "Gain access to detailed, research-backed plant project reports that outline complete process flows, capital costs, operating expenses, and financial outcomes to support informed project planning and investment decisions.",
  };

  const caseStudyContent = {
    title:
      "Real-World Plant Project Case Studies That Guide Strategic Decisions",
    description:
      "These case studies highlight how our plant project reports have empowered organisations to navigate complex decisions, optimise plant setups, and drive cost efficiencies, ensuring they take the right path forward.",
    navs: [
      {
        id: 1,
        label: "case study 1",
        isActive: true,
        href: "/case-study-1",
        content: {
          header:
            " Linear Alkyl Benzene (LAB) - Manufacturing Plant Feasibility",
          description:
            "Procurement Resource conducted a comprehensive plant project report for an FMCG company, evaluating the technical and economic feasibility of setting up a LAB production facility, leading to more informed strategic decisions.",
          image: "/mcr-images/case-study-1.webp",
          buttonText: "View More",
        },
      },
      {
        id: 2,
        label: "case study 2",
        isActive: false,
        href: "/case-study-1",
        content: {
          header: "FMCG Company - Manufacturing Cost Breakdown & Optimization",
          description:
            "Procurement Resource provided a detailed manufacturing cost analysis for an FMCG company’s production line, identifying areas for cost optimization and helping them reduce costs by 15% while improving operational efficiency.",
          image: "/mcr-images/case-study-2.webp",
          buttonText: "View More",
        },
      },
      {
        id: 3,
        label: "case study 3",
        isActive: false,
        href: "/case-study-1",
        content: {
          header:
            "Fortified Staples & Premixes - Plant Setup Feasibility in India",
          description:
            "Procurement Resource conducted a detailed plant feasibility study for a fortified staples facility in India, analyzing production requirements, cost structures, and supply chain dynamics to support the client’s long-term investment decisions.",
          image: "/mcr-images/case-study-3.webp",
          buttonText: "View More",
        },
      },
      // {
      //   id: 4,
      //   label: "case study 4",
      //   isActive: false,
      //   href: "/case-study-1",
      //   content: {
      //     header: "Optimizing LAB Procurement & Plant Setup for FMCG Company",
      //     description:
      //       "Procurement Resource helped an FMCG client optimize LAB procurement costs and assess plant setup feasibility. The study included cost breakdowns and operational insights, leading to 15% procurement savings and better supplier negotiations.",
      //     image: "/mcr-images/case-study-4.webp",
      //     buttonText: "View More",
      //   },
      // },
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
      <ReportInclusionsCarousel />
      <CaseStudy content={caseStudyContent} />
      <MethodologySection
        description="Our Plant Project Report methodology combines process mapping, detailed cost analysis, and market research to evaluate project feasibility. It includes assessing raw material requirements, capital investments, and operating costs."
        buttonText="View More"
        bottomBgcolor="bg-gray-4"
        path="/methodology/manufacturing-plant-project-report"
      />
      {/* <KeyFeatures /> */}
      <WhyProcurement />
      <OurClientsPcr />
    </div>
  );
}

export default MCRHomePage;
