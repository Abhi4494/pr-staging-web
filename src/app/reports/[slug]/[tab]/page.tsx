"use client";
import ErrorPage from "@/components/ui/sections/error-404/ErrorPage";
import NoSearchResults from "@/components/ui/common/defaults/NoSearchResults";
import {
  SkeletonContainer,
  UlSkeleton,
} from "@/components/ui/common/loader/LoaderV8";
import { ReportDetails } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import RequestSample from "@/components/ui/sections/mcr-reports-detail/RequestSample";
import { fetchMCRReportTOC } from "@/lib/mcr/api";
// import { fetchMCRReportTOC } from "@/lib/mcr/api";
// import { ReportSummary } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";

import React from "react";

function ReportTab({ params }: { params: Promise<{ tab: string }> }) {
  const { tab } = React.use(params);
  const context = React.useContext(ReportDetails);

  // const [reportToc, setReportToc] = React.useState<TrustedHTML | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!context) return;

    const body = {
      url: context.slug,
    };
    async function loadReportSummary() {
      if (context?.reportToc !== null) return;
      try {
        setLoading(true);
        const response = await fetchMCRReportTOC(body);
        if (response && response.statusCode === 200) {
          const { data } = response;
          context?.setReportToc(data.TableOfContent);
        } else {
          throw new Error("No Data Found");
        }
      } catch (err) {
        context?.setReportToc(null);
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    loadReportSummary();
  }, []);

  if (tab === "toc")
    return (
      <>
        <div className="mcr-report-toc rounded-xl border border-gray-4 bg-white p-6">
          {!loading ? (
            context?.reportToc ? (
              <div
                dangerouslySetInnerHTML={{
                  __html: context?.reportToc || "",
                  // __html: context?.tocContent as TrustedHTML,
                }}
              ></div>
            ) : (
              <div className="flex justify-center py-6 bg-gray-3">
                <NoSearchResults placeholder="No Report table of content found for given criteria." />
              </div>
            )
          ) : (
            <>
              <SkeletonContainer className="flex flex-col gap-2 space-y-4">
                <UlSkeleton line={4} className="" ulHeading={true}>
                  <UlSkeleton line={4}></UlSkeleton>
                </UlSkeleton>
                <UlSkeleton line={4} ulHeading={true}></UlSkeleton>
                <UlSkeleton line={4} ulHeading={true}>
                  <UlSkeleton line={4}></UlSkeleton>
                </UlSkeleton>
                <UlSkeleton line={4} ulHeading={true}></UlSkeleton>
                <UlSkeleton line={4} ulHeading={true}></UlSkeleton>
              </SkeletonContainer>
            </>
          )}
        </div>
      </>
    );

  if (tab === "request-sample") {
    return (
      <>
        <RequestSample className="rounded-xl border border-gray-4 bg-white p-6" />
      </>
    );
  }

  if(["toc", "request-sample"].includes(tab)) {
    return (
      <ErrorPage />
    );
  }
}

export default ReportTab;

// React.useEffect(() => {
//   if (!context || !context.slug || tab !== "toc") return;

//   const body = {
//     url: context.slug,
//   };
//   async function loadTabData() {
//     const response = await fetchMCRReportTOC(body);
//     if (response.statusCode === 200 && typeof response !== "string") {
//       console.log(response.data, "fdc");
//       setTabContent(response.data.TableOfContent);
//     }
//   }
//   loadTabData();
// }, []);

{
  /* <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-gray-4  bg-white p-6"
          >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
          <label className="block text-black-2 mb-1">Full Name</label>
          <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
          />
          </div>
          <div>
          <label className="block text-black-2 mb-1">Business E-mail</label>
          <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
          />
          </div>
          <div>
          <label className="block text-black-2 mb-1">Mobile Number</label>
          <input
          type="tel"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
          />
          </div>
          <div>
          <label className="block text-black-2 mb-1">Company Name</label>
          <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
          />
          </div>
          <div>
          <label className="block text-black-2 mb-1">Country</label>
          <input
          type="text"
          name="country"
          value={formData.country}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
          />
          </div>
          <div>
          <label className="block text-black-2 mb-1">Job Title</label>
          <input
          type="text"
          name="job_title"
          value={formData.customization}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
          />
          </div>
  </div>

  <div className="mt-4">
  <label className="block text-black-2 mb-1">
  Any Specific Request
  </label>
  <textarea
  name="request"
  value={formData.request}
  onChange={handleChange}
  rows={4}
  className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
  ></textarea>
  </div>
  
  <button
  type="submit"
  className="mt-6 w-full bg-purple-3 text-white py-3 rounded hover:bg-purple-43 transition"
  >
  Send Message
  </button>
  </form> */
}
// const handleChange = (
//   e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
// ) => {
//   const { name, value } = e.target;
//   setFormData((prev) => ({ ...prev, [name]: value }));
// };

// const handleSubmit = (e: React.FormEvent) => {
//   e.preventDefault();
//   console.log("Submitted", formData);
// };
// const [tabContent, setTabContent] = React.useState("");
// const [formData, setFormData] = React.useState({
//   fullName: "",
//   email: "",
//   mobile: "",
//   company: "",
//   country: "",
//   customization: "",
//   request: "",
// });
