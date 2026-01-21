import About from "@/components/ui/sections/procure-360/About";
import CaseStudyProcure from "@/components/ui/sections/procure-360/CaseStudy";
import FaqsProcure from "@/components/ui/sections/procure-360/FaqsProcure";
import KeyFeatures from "@/components/ui/sections/procure-360/KeyFeatures";
import Methodology from "@/components/ui/sections/procure-360/Methodology";
import ProcureBanner from "@/components/ui/sections/procure-360/ProcureBanner";
import ScheduleADemoProcure from "@/components/ui/sections/procure-360/ScheduleADemoProcure";
// import Statistics from "@/components/ui/sections/procure-360/Statistics";
import TestimonialsProcure from "@/components/ui/sections/procure-360/TestimonialsProcure";

function Procure360() {
  return (
    <>
      <ProcureBanner/>
      <About/>
      <KeyFeatures/>
      {/* <Statistics/> */}
      <CaseStudyProcure/>
      <ScheduleADemoProcure/>
      <Methodology/>
      <TestimonialsProcure/>
      <FaqsProcure/>
    </>
  );
}

export default Procure360;
