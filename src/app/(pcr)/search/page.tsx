import PCRReportList from "@/components/ui/sections/pcr-reports-search/PCRReportList";
import PCRSearchBanner from "@/components/ui/sections/pcr-reports-search/PCRSearchBanner";

export default async function PCRSearchReport() {
  return (
    <>
      <PCRSearchBanner/>
      <PCRReportList/>
    </>
  );
}
