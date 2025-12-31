"use client";

import { ArrowRight } from "lucide-react";
import Button from "../../common/Button";
import CustomDropdown from "../../common/dropdowns/v1/DropDown";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { zoomPlugin } from "@react-pdf-viewer/zoom";
// Import styles
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import React from "react";
import "./style.css";

type Props = {
  fileUrl: string;
};

function CommodityNewsletter({ fileUrl }: Props) {
  const defaultLayoutPluginInstance = defaultLayoutPlugin();
  const zoomPluginInstance = zoomPlugin();
  //   const [pdfError, setPdfError] = React.useState<string | null>(null); // State to hold error messages
  //   const [isLoading, setIsLoading] = React.useState<boolean>(true);

  // Function to validate if the URL is a valid PDF file
  //   const validatePdfUrl = async (url: string) => {
  //     try {
  //       const response = await fetch(url, { method: "HEAD" });
  //       if (!response.ok) {
  //         throw new Error("Failed to fetch the PDF.");
  //       }

  //       const contentType = response.headers.get("Content-Type");
  //       if (!contentType || !contentType.includes("pdf")) {
  //         throw new Error("The file is not a valid PDF.");
  //       }
  //       return true;
  //     } catch (error) {
  //       setPdfError(error.message);
  //       return false;
  //     }
  //   };

  React.useEffect(() => {
    // Wait a frame so document is loaded
    if (zoomPluginInstance.zoomTo) {
      zoomPluginInstance.zoomTo(0.75); // 75% zoom
    }
  });

  const options = [
    {
      id: 1,
      label: "Week 14-15, 2025",
      value: "Week 14-15, 2025",
    },
    {
      id: 2,
      label: "Week 15-16, 2025",
      value: "Week 15-16, 2025",
    },
    {
      id: 3,
      label: "Week 16-17, 2025",
      value: "Week 16-17, 2025",
    },
  ];

  return (
    <>
      <section>
        <div className="stn-pad-x">
          <div className="grid lg:grid-cols-12 lg:p-4 gap-4">
            {/* column-1 */}
            <div className="lg:col-span-5 space-y-2 flex flex-col order-2 lg:order-1">
              <h2 className="text-purple-1 stn-h2-v2">Commodity Newsletter</h2>
              <div className="space-y-2">
                <p className="text-black-2">
                  Stay ahead with timely, in-depth updates on inflation trends,
                  market shifts, and price movements across key commodities. Our
                  newsletter provides real-time insights into your priority
                  commodities, helping you track market dynamics and make
                  informed procurement decisions.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-purple-1">
                  Find Older Version
                </p>
                <CustomDropdown options={options} />
              </div>
              <div className="lg:mt-auto mt-8">
                {/* <button className="text-purple-500">View All Newsletter</button> */}
                <Button
                  className="flex gap-2 w-fit group bg-purple-1 text-white rounded-xl p-2 lg:p-3 lg:scale-80 origin-left"
                  link="/"
                  label={"View All Newsletter"}
                  Icon={ArrowRight}
                  iconClassNames="-rotate-45 text-white"
                />
              </div>
            </div>
            {/* column-2 */}
            <div className="lg:col-span-7 lg:order-2">
              <Worker
                workerUrl={`https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`}
              >
                <div className="h-[350px]">
                  <Viewer
                    theme={{
                      theme: "dark",
                    }}
                    fileUrl={fileUrl ?? ""}
                    plugins={[defaultLayoutPluginInstance, zoomPluginInstance]}
                    renderError={(error) => (
                      <div className="flex items-center justify-center h-full">
                        <div className="bg-red-600 text-white rounded-md px-4 py-2 shadow-lg">
                          {/* Handle the message here as above */}
                          {error.message || "Cannot load the document"}
                        </div>
                      </div>
                    )}
                  />
                </div>
              </Worker>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default CommodityNewsletter;

// <div className="col-span-7 flex-1 p-6 bg-white">
//   <div className="w-full h-full border border-gray-300 p-6">
//     <h2 className="text-2xl font-bold mb-4">Sample PDF</h2>
//     <p className="text-lg">
//       This is a simple PDF file. Fun fun fun.
//     </p>
//     <div className="mt-4">
//       <p className="text-sm text-gray-500">
//         Lorem ipsum dolor sit amet, consectetur adipiscing elit.
//         Proin tristique odio et velit accumsan, quis cursus arcu
//         posuere. Donec facilisis sapien non justo varius, vel
//         efficitur erat facilisis.
//       </p>
//     </div>
//   </div>
// </div>
