import Icon from "@/components/svgs";
import { CostAnalysisReportListType } from "./PCRReportList";
// import ImageComp from "../../common/defaults/ImageComp";
import ImageCompV2 from "../../common/defaults/ImageCompV2";
import Btn from "../../common/Btn";

type Props = {
  report: CostAnalysisReportListType;
};

function PCRReport({ report }: Props) {
  const {
    name,
    description,
    url,
    date,
    tags,
    // CHANGED: country no longer used — the "based plant" details line that consumed
    // country.name is commented out below (kept for future re-enable)
    // country,
    price,
    strikePrice,
    discount,
  } = report;

  return (
    <>
      <div className="relative overflow-clip bg-white rounded-lg space-y-4 flex py-4 xl:pt-8 xl:pb-0 report-gradient">
        {!!Number(discount) && (
          <div className="absolute z-2 top-5 -left-4 -rotate-45 bg-trend-down text-white text-sm px-2 xl:px-4 py-2 rounded-lg">
            {Number(discount)}% OFF
          </div>
        )}
        <div className="h-full xl:min-w-[190px] mob-md:max-w-[90px]">
          {
            <ImageCompV2
              // src={"/report-sec-img.webp"}
              src={"/report-detail-img-without-shadow-v2.webp"}
              width={500}
              height={500}
              alt="Report Cover"
              defaultImageClassName="w-full h-full object-contain"
            />
          }
        </div>
        <div className="flex flex-col flex-1 pr-4">
          <div>
            {/* <h2 className="text-lg font-medium text-purple-1 hover:text-indigo-800">
              {name}
            </h2> */}
            <h3 className="text-lg font-medium text-purple-1 hover:text-indigo-800">
              {name}
            </h3>
            <p className="mt-2 text-black-2 text-base">{description}</p>
          </div>
          <div className="mt-2 flex flex-col lg:flex-row gap-2 justify-between">
            <div className="flex flex-col gap-1 justify-between pb-2">
              {/* <p className="text-purple-2 mt-1">{report.details}</p> */}
              <div className="flex text-purple-1 lg:p-2 pl-0">
                {/* <p>Details : Germany - based plant Q1 2025</p> */}
                <p>
                  {/* CHANGED: dropped the "Details : {country.name} - based plant" prefix — */}
                  {/* now render only the quarter value (country/plant text no longer shown here) */}
                  {/* Details : {country.name} - based plant{" "} */}
                  {report.quater as string}
                </p>
              </div>
              {
                <div className="bg-white/11 sm:self-baseline lg:p-2 rounded flex flex-col">
                  <span className="text-black">
                    {/* {report.tag} */}
                    {/* Basic Report From */}
                    {"Basic"} Report From
                  </span>
                  <div className="text-lg  flex gap-3">
                    {!!Number(strikePrice) && (
                      <span className="line-through text-trend-down mr-1 mob-sm:block">
                        {/* {report.price.old}$ 2499.00 USD */}${strikePrice}
                      </span>
                    )}
                    {!!Number(price) && (
                      <span className="mob-sm:block">
                        {/* {report.price.current}$ 2499.00 USD */}${price}
                      </span>
                    )}
                  </div>
                </div>
              }
            </div>
            <div className="self-end flex md:items-start flex-col md:flex-row gap-2">
              <Btn
                href={`/cost-analysis/${url}/requestsample`}
                pressScale={0.97}
                className="px-2 flex justify-center items-start gap-2 py-3 sm:px-5 bg-white hover:bg-purple-1 rounded-xl text-purple-1 hover:text-white hover:border-white border border-purple-1"
              >
                {" "}
                {/* <Icon name="downloadDocument" className="translate-y-1" />{" "} */}
                <span>Request Free Sample</span>
              </Btn>
              <Btn
                href={`/cost-analysis/${url}`}
                pressScale={0.97}
                className="text-center py-3 px-5 bg-purple-1 hover:bg-white rounded-xl text-white hover:text-purple-1 hover:border-purple-1 border border-transparent"
              >
                View More
              </Btn>
            </div>
          </div>
          {false && (
            <div className="flex gap-2">
              <span className="flex gap-1 p-[4px_8px] bg-gray-1 backdrop-blur-[2px] rounded text-sm text-black-2">
                <Icon name="clock1" />
                {date}
              </span>
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="block p-[4px_8px] bg-gray-1 backdrop-blur-[2px] rounded text-sm text-black-2"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default PCRReport;
