"use client";

import { useState } from "react";
import Button from "../../common/Button";
import { H2, H3 } from "../../containers/Header";
import Section from "../../containers/Section";
import Row from "../../containers/Row";
import Image from "next/image";
// import { ArrowRight } from "lucide-react";

type ContentType = {
  title: string;
  navs: Array<{
    id: number;
    label: string;
    isActive: boolean;
    content: {
      header: string;
      subDescription?: string;
      description: string[];
      desClass?: string;
      image: string;
      buttonText: string;
      icon?: React.ElementType;
    };
    href: string;
  }>;
};

type Props = {
  sectionClassName?: string;
  className?: string;
  navClassName?: string;
  content: ContentType;
};

const CaseStudy = ({
  sectionClassName = "",
  navClassName = "",
  className,
  content,
}: Props) => {
  const { title, navs } = content;
  const [navContent, setNavContent] = useState(navs);
  const [activeTab, setActiveTab] = useState(navs.find((nav) => nav.isActive));

  return (
    <Section className={`bg-white py-6 md:py-12 ${sectionClassName || ""}`}>
      <H2 color="text-purple-1" className="capitalize text-center mb-5">
        {title}
      </H2>
      <div className="space-y-10">
        <nav className={`flex justify-center mt-4 ${navClassName || ""}`}>
          <ul
            className={`flex flex-col w-full md:w-auto md:flex-row gap-2 ${
              className || ""
            }`}
          >
            {navContent.map(
              (nav) =>
                nav.label !== "" && (
                  <li
                    key={nav.id}
                    // see note 1
                    className={`cursor-pointer text-center rounded-lg transition-colors  ${
                      nav.isActive
                        ? "bg-purple-1 border border-transparent text-white"
                        : "bg-gray-1 border-1 border-gray-5 text-black"
                    }`}
                  >
                    <Button
                      label={nav.label}
                      classNames="w-full flex items-center justify-center px-4 py-2"
                      labelclassName="capitalize"
                      onClick={() => {
                        setNavContent((prev) =>
                          prev.map((tab) => ({
                            ...tab,
                            isActive: tab.id === nav.id,
                          }))
                        );
                        setActiveTab(nav);
                      }}
                    />
                  </li>
                )
            )}
          </ul>
        </nav>

        <div className="bg-gray-1 py-4 md:p-10 xl:p-18 rounded-lg md:rounded-3xl">
          {activeTab && (
            <Row className="flex flex-wrap min-[911px]:flex-nowrap justify-between w-full gap-8">
              {/* Left Content */}
              <div className="w-full min-[911px]:w-1/2 px-4">
                <H3 color="text-purple-1" className="stn-h3 mb-4">
                  {activeTab.content.header}
                </H3>

                {activeTab.content.subDescription && (
                  <h4 className="text-purple-1 text-xl mb-4">
                    {activeTab.content.subDescription}
                  </h4>
                )}

                {Array.isArray(activeTab.content.description) &&
                  activeTab.content.description.map((para, idx) => (
                    <p
                      key={idx}
                      className={`leading-8 text-base md:text-[17px] 2xl:text-lg mb-3 ${
                        activeTab.content.desClass || ""
                      }`}
                      dangerouslySetInnerHTML={{ __html: para }}
                    >
                      {/* {para} */}
                    </p>
                  ))}

                {/* {activeTab.href !== "" && (
                  <Button
                    label={activeTab.content.buttonText}
                    link={activeTab.href}
                    classNames="hidden! mt-4 flex w-fit text-purple-1 mt-4 md:mt-8 xl:mt-5 rounded-xl bg-white/13 hover:bg-purple-1 hover:text-white transition-all ease-in-out border border-purple-1 px-6 py-2"
                    Icon={ArrowRight}
                    iconClassNames="origin-center -rotate-45 ml-2"
                  />
                )} */}
              </div>

              {/* Right Image */}
              <div className="w-full min-[911px]:w-1/2 flex justify-center min-[911px]:justify-end px-4">
                <Image
                  src={activeTab.content.image}
                  width={300}
                  height={300}
                  alt={activeTab.content.header}
                  className="w-full max-w-[500px] h-auto rounded-md object-contain"
                />
              </div>
            </Row>
          )}
        </div>
      </div>
    </Section>
  );
};

export default CaseStudy;

/* NOTES
[1] Padding (px-4 py-2) moved from the <li> onto the inner <Button> (2026-09-10). The Button
    is w-full inside the li, so with padding on the li the button's own hit area was inset from
    the pill's visible edges — clicks near the edge of the pill could miss it. Padding now lives
    on the Button itself so the whole visible pill is clickable. Same change applied identically
    in sections/complexity-reduction/CaseStudyComplexity.tsx, sections/mcr/CaseStudy.tsx, and
    sections/procure-360/CaseStudy.tsx.
*/
