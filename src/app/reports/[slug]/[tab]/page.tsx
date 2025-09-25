"use client";
import { ReportDetails } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
// import { fetchMCRReportTOC } from "@/lib/mcr/api";
// import { ReportSummary } from "@/components/ui/sections/mcr-reports-detail/MCRReportsContainerPage";
import React from "react";

function ReportTab({ params }: { params: Promise<{ tab: string }> }) {
  const { tab } = React.use(params);
  if (false) console.log(tab);
  const context = React.useContext(ReportDetails);
  // const [tabContent, setTabContent] = React.useState("");
  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    mobile: "",
    company: "",
    country: "",
    customization: "",
    request: "",
  });

  if (tab === "toc")
    return (
      <>
        <div className="mcr-report-toc rounded-xl border border-gray-4  bg-white p-6">
          <div
            dangerouslySetInnerHTML={{
              __html: context?.tocContent as TrustedHTML,
            }}
          ></div>
        </div>
      </>
    );

  if (tab === "request-sample") {
    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log("Submitted", formData);
    };

    return (
      <>
        <form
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
        </form>
      </>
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
