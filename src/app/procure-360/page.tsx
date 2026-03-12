import About from "@/components/ui/sections/procure-360/About";
import CaseStudyProcure from "@/components/ui/sections/procure-360/CaseStudy";
import FaqsProcure from "@/components/ui/sections/procure-360/FaqsProcure";
import KeyFeatures from "@/components/ui/sections/procure-360/KeyFeatures";
import Methodology from "@/components/ui/sections/procure-360/Methodology";
import ProcureBanner from "@/components/ui/sections/procure-360/ProcureBanner";
import ScheduleADemoProcure from "@/components/ui/sections/procure-360/ScheduleADemoProcure";
// import Statistics from "@/components/ui/sections/procure-360/Statistics";
import TestimonialsProcure from "@/components/ui/sections/procure-360/TestimonialsProcure";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

async function Procure360() {
  const apiBody = { slug: "procure-360" };
  let h1Text = "Procure 360";
  let breadCrumb = "Procure 360";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Service", href: "service" },
    { name: breadCrumb, href: "procure-360" },
  ]);

  return (
    <>
      <JsonLdHead data={{ "@context": "https://schema.org", ...breadcrumbSchema }} />
      <ProcureBanner h1Text={h1Text} breadCrumb={breadCrumb} />
      <About />
      <KeyFeatures />
      {/* <Statistics/> */}
      <CaseStudyProcure />
      <ScheduleADemoProcure />
      <Methodology />
      <TestimonialsProcure />
      <FaqsProcure />
    </>
  );
}

export default Procure360;
