import Icon from "@/components/svgs";
import { Phone } from "lucide-react";
import Image from "next/image";

type Props = {
  displayImage?: boolean;
  imageUrl?: string;
  footer1?: boolean;
  footer2?: boolean;
};

function NeedMoreHelpSection({
  displayImage = true,
  imageUrl,
  footer1 = true,
  footer2 = false,
}: Props) {
  const innerDivStyle = {
    borderRadius: "16px",
    border: "1px solid var(--gray-2, #EBEBEB)",
    background: "linear-gradient(180deg, #EAEEFE 0%, #FFF0FF 100%)",
    boxShadow: "1px 2px 4px 0 #EBEFFF",
  };

  return (
    <>
      <div className="bg-gray-1 stn-pad-x py-6">
        <div className="p-2 md:p-6 bg-gray-2" style={innerDivStyle}>
          {/* <h3 className="stn-h3 text-purple-1">Need more help?</h3> */}
          <p className="stn-h3 text-purple-1 font-heading">Need more help?</p>
          <div className="flex flex-col lg:flex-row gap-4">
            <div
              className={`${
                displayImage
                  ? "left-area lg:w-1/2 w-full order-2 lg:order-1"
                  : "w-full"
              }`}
            >
              <ul className="list-disc pl-6 py-4 text-black-1 flex flex-col justify-between gap-4 h-full">
                <li>
                  Get plant-level economics customised to your capacity,
                  technology route, location shortlist, financing assumptions,
                  and expansion plans.
                </li>
                <li>
                  We offer interactive Excel cost models and dashboards so you
                  can test scenarios on feedstock, utilities, prices, and
                  margins in seconds.
                </li>
                <li>
                  Work directly with expert Procurement Resource analysts for
                  insights on recent market trends, technology shifts, best
                  practices, key risks, pricing, margins, ROI, and relevant
                  standards and regulations.
                </li>
                <li>
                  Strengthen your competitive position by using these insights
                  to optimise operations, sharpen sourcing strategies, and
                  maximise profitability.
                </li>
                <li>
                  For further assistance, share your requirements with our
                  analysts using the options below, and we will quickly come
                  back with tailored solutions and recommended next steps.
                </li>
              </ul>
            </div>
            {displayImage && (
              <div className="right-area lg:w-1/2 w-full lg:max-h-[450px] order-1 lg:order-2">
                <Image
                  src={imageUrl ?? "/report-help-img.webp"}
                  width={600} // Replace with your actual path
                  height={600} // Replace with your actual path
                  alt="call center"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
          {/* footer design 1 */}
          {footer1 && (
            <div className="flex flex-col lg:flex-row justify-between lg:items-center rounded-lg bg-blue-4 text-white">
              <div className="var-fsize flex items-center tab-lg:h-20 tab-lg:mb-2">
                {/* semi-circle */}
                <div className="mr-2 tab-lg:overflow-hidden tab-lg:rotate-45">
                  <Icon name="disc" className="" />
                  {/* <span className="h-15 w-15 rounded-full bg-blue-4"></span> */}
                </div>
                <p>Still Need Help ?</p>
              </div>
              <div className="flex flex-col md:flex-row gap-3 md:gap-6 md:items-center self-center tab-lg:pb-5 md:mr-8 mob-sm:text-sm">
                <span className="flex gap-2 bg-indigo-9 p-3 rounded-lg items-center">
                  <Phone size={18} />
                  +1 307 363 1045
                </span>
                <span className="text-center md:text-left">Or</span>
                <span className="flex gap-2 bg-indigo-9 p-3 rounded-lg">
                  <Icon name="mail" />
                  sales@procurementresource.com
                </span>
              </div>
            </div>
          )}
          {/* footer design 2 */}
          {footer2 && (
            <div className="flex flex-col gap-2 min-[1281px]:flex-row justify-between min-[1281px]:items-center rounded-lg bg-blue-4 text-white py-4">
              <div className="var-fsize flex items-center desk-sm:h-20 desk-sm:mb-2">
                {/* semi-circle */}
                <div className="mr-2 desk-sm:overflow-hidden desk-sm:rotate-45 rotate-7">
                  <Icon name="disc" className="" />
                  {/* <span className="h-15 w-15 rounded-full bg-blue-4"></span> */}
                </div>
                <p className="-translate-x-10 bg-blue-4 py-1/2 truncate">
                  Still Need Help ?
                </p>
              </div>
              <div className="flex flex-col xl:flex-row gap-4 xl:-translate-x-5 xl:items-center xl:self-center desk-sm:px-4 tab-lg:pb-5 xl:mr-8 mob-sm:text-sm mob-sm:p-2">
                <div className="flex flex-col xl:flex-col md:flex-row md:justify-between gap-2 bg-indigo-9 p-3 rounded-lg">
                  <span className="flex gap-2">Europe & Africa</span>
                  <span className="flex gap-2">
                    <Phone size={18} />
                    +1 307 363 1045
                  </span>
                  <span className="flex gap-2 truncate">
                    <Icon name="mail" />
                    Sales@procurementresource.com
                  </span>
                </div>
                <div className="flex flex-col xl:flex-col md:flex-row md:justify-between gap-2 bg-indigo-9 p-3 rounded-lg">
                  <span className="flex gap-2">USA & Canada</span>
                  <span className="flex gap-2">
                    <Phone size={18} />
                    +1 307 363 1045
                  </span>
                  <span className="flex gap-2 truncate">
                    <Icon name="mail" />
                    Sales@procurementresource.com
                  </span>
                </div>
                <div className="flex flex-col xl:flex-col md:flex-row md:justify-between gap-2 bg-indigo-9 p-3 rounded-lg">
                  <span className="flex gap-2 xl:w-auto lg:w-[13%] md:w-[20%]">
                    APAC
                  </span>
                  <span className="flex gap-2">
                    <Phone size={18} />
                    +91 8850629517
                  </span>
                  <span className="flex gap-2 truncate">
                    <Icon name="mail" />
                    Sales@procurementresource.com
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default NeedMoreHelpSection;
