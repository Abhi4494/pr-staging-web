import Icon from "@/components/svgs";
import { ButtonItem, Buttons } from "../../common/ButtonsGroup";
import { ArrowUpRight } from "lucide-react";
import { ReportDetails } from "./MCRReportsContainerPage";
import React from "react";

const links = [
  {
    idx: 1,
    label: "Report Sample",
    href: "/",
    type: "link",
    // icon: <SquareMenu size={16} />,
    icon: <Icon name="sample" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 2,
    label: "Methodology",
    href: "/",
    type: "link",
    icon: <Icon name="analytics" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 3,
    label: "Request Customisation",
    href: "/",
    type: "link",
    icon: <Icon name="inquiry" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 4,
    label: "Ask an Analyst",
    href: "/",
    type: "link",
    icon: <Icon name="customize" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 5,
    label: "How to Order Report",
    // href: "/",
    type: "button",
    icon: <ArrowUpRight size={22} />,
    onclick: function (func?: () => void) {
      if (func) func();
    },
  },
];

function AdditionalLinks() {
  const context = React.useContext(ReportDetails);

  return (
    <>
      <section className="external-links-section bg-gray-1 border-b border-gray-1 sticky lg:top-[0px] z-50  mb-0">
        <div className="extlinks-container px-[36px] tab-sm:px-4">
          <Buttons className={"justify-evenly tab-sm:flex-col py-4"}>
            {links.map((link, idx) => {
              return (
                <ButtonItem
                  key={idx}
                  type={link.type}
                  label={link.label}
                  href={link.href}
                  icon={link.icon}
                  className={`${
                    idx === 0 && "animated-gradient"
                  } bg-blue-5 text-white rounded-sm items-center lg:flex-1 justify-center`}
                  onClick={() => {
                    if (typeof link.onclick === "function") {
                      link.onclick(context?.handleHowToOrderReport);
                    }
                  }}
                />
              );
            })}
          </Buttons>
        </div>
      </section>
    </>
  );
}

export default AdditionalLinks;
