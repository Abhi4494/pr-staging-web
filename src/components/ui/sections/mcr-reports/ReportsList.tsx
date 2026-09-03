// Old direct next/image import — no longer used here. Replaced 2026-04-30
// by ImageComp (below), which handles two failure modes the bare <Image>
// did not: (1) report.image being null/empty from the API, (2) runtime
// load errors (404 / decode / network) on a non-null URL. Both fall back
// to /mcr-book-image.webp via ImageComp's existing fallbackSrc prop.
// import Image from "next/image";
import React, { CSSProperties } from "react";
import Section from "../../containers/Section";
import { ArrowRight } from "lucide-react";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import Btn from "../../common/Btn";
// ImageComp = shared client island under common/defaults; supports
// `fallbackSrc` prop + onError swap. We use the no-loader version
// (ImageComp, not ImageCompV2) because these cards are above the fold
// and a loading skeleton would hurt LCP on first paint.
import ImageComp from "../../common/defaults/ImageComp";

type ReportDescription = {
  headline: string;
  summary: string;
};

type Report = {
  id: number;
  image: string;
  title: string;
  // category: string;
  // industry: string;
  badge?: string;
  discount?: number;
  price: number | string;
  url:string;
  // currency: string;
  // currency_sumbol: symbol;
  description: ReportDescription;
  // label: string;
  // date: string;
  // summary: string;
  // tag?: string;
};

type Props = {
  className?: string;
  style?: CSSProperties;
  reportList?: Report[];
};

const reportBoxShadow = {
  boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.05)",
};
function MCRReportsList({ className, style, reportList }: Props) {
  return (
    <Section id="mcr-reports-filter-list" className={`${className ?? ""}`} style={style}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportList && reportList.length > 0 ? (
          reportList.map((report) => {
            const { headline, summary } = report.description;
            return (
              <Btn
                key={report.id}
                href={`/reports/${report.url}`}
                pressScale={0.98}
                className="p-4 bg-white rounded-lg overflow-hidden hover:shadow-lg transition flex flex-col"
                style={reportBoxShadow}
              >
                <div className="relative">
                  {/* Old inline <Image>: did not handle `report.image === null`
                      from the MCR reports API or runtime load errors (404 /
                      decode / network). Replaced 2026-04-30 with <ImageComp>
                      which has both: src-falsy → fallbackSrc; onError →
                      fallbackSrc. Visual output preserved (h-48 wrapper, image
                      object-cover w-full h-full inside). Old code preserved
                      below per repo convention.
                  <Image
                    src={report.image}
                    width={500}
                    height={500}
                    alt={report.title}
                    className="w-full h-48 object-cover"
                  />
                  */}
                  <ImageComp
                    src={report.image}
                    width={500}
                    height={500}
                    alt={report.title}
                    // Wrapper div picks up these classes: ImageComp's
                    // defaultClassName ("flex") + this customClassName.
                    // Net wrapper: "flex w-full h-48" — same height the
                    // original inline Image enforced via its own classes.
                    // customClassName="w-full min-[1441px]:h-60 h-48"
                    customClassName="w-full h-48"
                    customImageClassName="object-center"
                    // Image inside the wrapper picks up customImageClassName
                    // + defaultImageClassName. We rely on the default
                    // ("object-cover w-full h-full") which fills the wrapper
                    // exactly the way the old inline Image did.
                    // Override fallback path — ImageComp's default is
                    // /no_image_available.jpg sitewide, but for MCR reports
                    // the user-facing convention is the book mock-up.
                    // fallbackSrc="/mcr-book-image.webp"
                    fallbackSrc="/procurement_book_mockup-v2.webp"
                  />
                  {
                    <span className="absolute top-2 left-2 bg-blue-2 text-white px-2 py-2 rounded text-xs">
                      {/* {report.badge} */}
                      Email Delivery
                    </span>
                  }

                  {report.discount !== 0 && (
                    <span className="absolute top-2 right-2 bg-red-badge text-white px-2 py-2 rounded text-xs">
                      {report.discount}% off
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-2 h-full flex flex-col">
                  <div className="flex gap-2 w-fit p-1 items-center text-sm text-purple-1 bg-gray-1 rounded">
                    <span>Starting From</span>
                    <span>
                      Price: ${" "}
                      {typeof report.price === "number"
                        ? report.price.toFixed(2)
                        : report.price}
                    </span>
                  </div>
                  <div className="flex flex-col h-full space-y-2">
                    <p className="text-lg font-semibold line-clamp-3 flex-1">
                      {headline}
                    </p>
                    <p className="text-black-2 line-clamp-5">{summary}</p>
                    <button
                      // href={`/reports/${report.url}`}
                      className="flex gap-2 text-purple-1 group w-fit"
                    >
                      Read More{" "}
                      <ArrowRight className=" transition group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </Btn>
            );
          })
        ) : (
            // <div className="py-5 text-center text-red-500 col-span-full">
            //   No Reports to Show!!!
            // </div>
          <div className="col-span-full flex justify-center"><NoSearchResults/></div>
        )}
      </div>
    </Section>
  );
}

export default MCRReportsList;
