"use client";

import Icon from "@/components/svgs";
import { ButtonItem, Buttons } from "../../common/ButtonsGroup";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import React from "react";
import { usePathname } from "next/navigation";

type Props = {
  handleHowToOrderReport?: () => void;
  handlePopUpOpen?: (popUpName: string) => void;
  requestSampleLink?: string;
};

const links = [
  // {
  //   idx: 1,
  //   label: "Download Free Sample",
  //   popUpName: "",
  //   // href: "/",
  //   type: "button",
  //   // icon: <SquareMenu size={16} />,
  //   icon: <Icon name="sample" className="w-5 h-5" />,
  //   onclick: {},
  // },
  {
    idx: 1,
    label: "Request Sample",
    popUpName: "",
    href: "/",
    type: "link",
    // icon: <SquareMenu size={16} />,
    icon: <Icon name="sample" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 2,
    label: "Ask an Analyst",
    popUpName: "ask-an-analyst",
    // href: "/",
    type: "button",
    icon: <Icon name="analytics" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 3,
    label: "Inquiry Before Buying",
    popUpName: "inquiry-before-buying",
    // href: "/",
    type: "button",
    icon: <Icon name="inquiry" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 4,
    label: "Request Customization",
    popUpName: "request-customisation",
    // href: "/",
    type: "button",
    icon: <Icon name="customize" className="w-5 h-5" />,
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

function ExtLinks({
  handleHowToOrderReport,
  handlePopUpOpen,
  requestSampleLink = "#",
}: Props) {
  const pathname = usePathname();
  const isOnRequestSample = pathname.endsWith("/request-sample");

  const linkRefs = React.useRef(
    links.map(() => React.createRef<HTMLDivElement>()),
  );

  // Compute the back link (remove /request-sample from path)
  const backToProductLink = pathname.replace("/request-sample", "");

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
              "justify-evenly py-4 overflow-x-auto flex-nowrap! scrollbar-hide truncate" //tab-sm:flex-col
            }
          >
            {links.map((link, idx) => {
              return (
                (
                  <div
                    key={idx}
                    ref={linkRefs.current[idx]}
                    // className={`${idx === 0 ? "hidden" : ""}`}
                  >
                    <ButtonItem
                      // key={idx}
                      type={link.type}
                      label={
                        idx === 0 && isOnRequestSample
                          ? "Back to Product Details"
                          : link.label
                      }
                      href={
                        idx === 0
                          ? isOnRequestSample
                            ? backToProductLink
                            : requestSampleLink
                          : undefined
                      }
                      icon={
                        idx === 0 && isOnRequestSample ? (
                          <ArrowLeft size={20} />
                        ) : (
                          link.icon
                        )
                      }
                      className={`${
                        idx === 0 && !isOnRequestSample && "animated-gradient"
                      } bg-blue-5 text-white rounded-sm items-center lg:flex-1 justify-center whitespace-nowrap`}
                      onClick={() => {
                        if (link.type === "button") {
                          handleScrollIntoView(idx);
                        }
                        if (typeof link.onclick === "function") {
                          link.onclick(handleHowToOrderReport);
                        } else {
                          handlePopUpOpen?.(link.popUpName);
                        }
                      }}
                    />
                  </div>
                )
              );
            })}
          </Buttons>
        </div>
      </section>
    </>
  );
}

export default ExtLinks;
