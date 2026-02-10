"use client";
import Icon from "@/components/svgs";
import { ButtonItem, Buttons } from "../../common/ButtonsGroup";
import { ArrowUpRight } from "lucide-react";
import { ReportDetails } from "./MCRReportsContainerPage";
import React from "react";

const links = [
  {
    idx: 1,
    label: "Report Sample",
    popUpName: "",
    // href: "/",
    type: "button",
    // icon: <SquareMenu size={16} />,
    icon: <Icon name="sample" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 2,
    label: "Methodology",
    popUpName: "",
    href: "/methodology/manufacturing-plant-project-report",
    type: "link",
    icon: <Icon name="document" className="w-5 h-5" />,
    // icon: <Icon name="analytics" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 3,
    label: "Request Customisation",
    popUpName: "request-customisation",
    // href: "/",
    type: "button",
    icon: <Icon name="customize" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 4,
    label: "Ask an Analyst",
    popUpName: "ask-an-analyst",
    // href: "/",
    type: "button",
    icon: <Icon name="analytics" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 5,
    label: "How to Order Report",
    popUpName: "",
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

  const linkRefs = React.useRef(
    links.map(() => React.createRef<HTMLDivElement>())
  );

  function handleScrollIntoView(idx: number) {
    linkRefs.current[idx].current?.scrollIntoView({
      behavior: "smooth", // Smooth scrolling
      block: "center", // Center the tab vertically within the container
      inline: "center", // Center the tab horizontally
    });
  }
  return (
    <>
      <section className="external-links-section bg-gray-1 border-b border-gray-1 sticky top-0 z-50  mb-0">
        <div className="extlinks-container px-[36px] tab-sm:px-4">
          <Buttons
            className={
              "justify-evenly py-4 overflow-x-auto flex-nowrap! scrollbar-hide truncate"
            } //tab-sm:flex-col
          >
            {links.map((link, idx) => {
              return (
                <div
                  key={idx}
                  ref={linkRefs.current[idx]}
                  className={`${idx === 0 ? "hidden" : ""}`}
                >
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
                      if (link.type === "button") {
                        handleScrollIntoView(idx);
                      }
                      if (typeof link.onclick === "function") {
                        link.onclick(context?.handleHowToOrderReport);
                      } else {
                        context?.handlePopUp(link.popUpName);
                      }
                    }}
                  />
                </div>
              );
            })}
          </Buttons>
        </div>
      </section>
    </>
  );
}

export default AdditionalLinks;
