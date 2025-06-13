import Icon from "@/components/svgs";
import { ButtonItem, Buttons } from "../../common/ButtonsGroup";
import { ArrowUpRight } from "lucide-react";

const links = [
  {
    idx: 1,
    label: "Download Free Sample",
    href: "/",
    type: "link",
    // icon: <SquareMenu size={16} />,
    icon: <Icon name="sample" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 2,
    label: "Ask an Analysts",
    href: "/",
    type: "link",
    icon: <Icon name="analytics" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 3,
    label: "Inquiry Before Buying",
    href: "/",
    type: "link",
    icon: <Icon name="inquiry" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 4,
    label: "Request Customization",
    href: "/",
    type: "link",
    icon: <Icon name="customize" className="w-5 h-5" />,
    onclick: {},
  },
  {
    idx: 5,
    label: "How to Order Report",
    href: "/",
    type: "link",
    icon: <ArrowUpRight size={22} />,
    onclick: {},
  },
];

function ExtLinks() {
  return (
    <>
      <section className="external-links-section sticky lg:top-[0px] z-50  mb-0">
        <div className="extlinks-container bg-gray-1 border-b border-gray-1 px-[36px] tab-sm:px-4">
          <Buttons className={"justify-evenly tab-sm:flex-col"}>
            {/* <ButtonItem
              type="link"
              label={"lwnd"}
              href="/"
              className={"bg-blue-5 text-white rounded-sm"}
            /> */}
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
                  } bg-blue-4 text-white rounded-sm items-center lg:flex-1 justify-center`}
                />
              );
            })}
          </Buttons>
        </div>
      </section>
    </>
  );
}

export default ExtLinks;
