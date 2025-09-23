"use client";
import { ReportSummary } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import React from "react";

function ReportTab({ params }: { params: Promise<{ tab: string }> }) {
  const { tab } = React.use(params);

  const context = React.useContext(ReportSummary);

  React.useEffect(() => {
    if (!context || !context.setActiveTab) return;
    context?.setActiveTab(tab);
  }, []);

  return <div>Report tab</div>;
}

export default ReportTab;
