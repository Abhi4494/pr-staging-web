// import ReportSample from "@/components/ui/sections/report-sample/ReportSample";
import RequestSample from "@/components/ui/sections/report-sample/RequestSample";
import { notFound } from "next/navigation";
import React from "react";

function PCRTabSection({ params }: { params: Promise<{ tab: string }> }) {
  const { tab } = React.use(params);

  if (tab === "requestsample") {
    return (
      <>
        <RequestSample className="bg-white px-4 py-4 rounded-b-xl rounded-tr-xl border border-gray-4" />
    </>
    );
  } else {
    return notFound();
  }
}

export default PCRTabSection;

// <>
// <ReportSample
//   className="bg-white px-4 py-4 rounded-b-xl border border-gray-4"
// />
// </>