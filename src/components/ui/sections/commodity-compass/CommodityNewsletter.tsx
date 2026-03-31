"use client";

import { ArrowRight } from "lucide-react";
import Button from "../../common/Button";
import CustomDropdown from "../../common/dropdowns/v1/DropDown";
// import { Viewer, Worker } from "@react-pdf-viewer/core";
// import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
// import { zoomPlugin } from "@react-pdf-viewer/zoom";
// Import styles
// import "@react-pdf-viewer/core/lib/styles/index.css";
// import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import React from "react";
import Image from "next/image";
import "./style.css";

type Props = {
  fileUrl: string;
};

function CommodityNewsletter({ fileUrl }: Props) {
  if (false) {
    console.log(fileUrl);
  } // to avoid unused variable warning, since PDF viewer is currently commented <output>  </output>
  // const defaultLayoutPluginInstance = defaultLayoutPlugin();
  // const zoomPluginInstance = zoomPlugin();

  // React.useEffect(() => {
  //   if (zoomPluginInstance.zoomTo) {
  //     zoomPluginInstance.zoomTo(0.75);
  //   }
  // });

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
          <div className="grid md:grid-cols-12 lg:p-4 gap-4">
            {/* column-1 */}
            <div className="lg:col-span-8 md:col-span-7 space-y-2 flex flex-col order-2 md:order-1">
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
                <Button
                  className="flex gap-2 w-fit group bg-purple-1 text-white rounded-xl p-2 lg:p-3 lg:scale-80 origin-left"
                  link="/"
                  label={"View All Newsletters"}
                  Icon={ArrowRight}
                  iconClassNames="-rotate-45 text-white"
                />
              </div>
            </div>
            {/* column-2 */}
            <div className="lg:col-span-4 md:col-span-5 md:order-2">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/commodity-sec-img.webp"
                  width={700}
                  height={350}
                  alt="Commodity Newsletter"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            </div>

            {/* PDF viewer — commented out, replaced with image above */}
            {/* <div className="lg:col-span-7 lg:order-2">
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
                          {error.message || "Cannot load the document"}
                        </div>
                      </div>
                    )}
                  />
                </div>
              </Worker>
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
}

export default CommodityNewsletter;
