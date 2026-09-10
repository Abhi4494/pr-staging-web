"use client";

import { useState } from "react";
import Button from "../../common/Button";
import { H2, H3 } from "../../containers/Header";
import Section from "../../containers/Section";
import Row from "../../containers/Row";
import { Col } from "../../containers/Col";
import Image from "next/image";
// import { ArrowRight } from "lucide-react";

type ContentType = {
  title: string;
  description: string;
  navs: Array<{
    id: number;
    label: string;
    isActive: boolean;
    content: {
      header: string;
      description: string;
      image: string;
      buttonText: string;
      icon?: React.ElementType; // Optional icon
    };
    href: string;
  }>;
};

type Props = {
  className?: string;
  content: ContentType; // Adjust type as needed
};

function CaseStudy({ className, content }: Props) {
  const { title, description, navs } = content;
  const [navContent, setNavContent] = useState(navs);
  const [activeTab, setActiveTab] = useState(navs.find((nav) => nav.isActive));
  // const
  return (
    <>
      <Section className="mcr-case-study-gradient py-6 md:py-12 ">
        <H2 color={"text-white"} className="capitalize text-center mb-2">
          {title}
        </H2>
        <p className="text-center text-white max-w-4xl mx-auto mb-5 leading-7 md:leading-8">
          {description}
        </p>
        <div className="space-y-10">
          <nav className="flex justify-center mt-4">
            <ul
              className={`flex flex-col w-full md:w-auto md:flex-row gap-2 ${className}`}
            >
              {navContent?.map((nav) => (
                <li
                  key={nav.id}
                  // see note 1
                  className={`cursor-pointer text-center rounded-lg transition-colors text-gray-01 ${
                    nav.isActive
                      ? "bg-nav-active border border-white"
                      : "bg-nav-item border border-white/12"
                  }`}
                >
                  <Button
                    label={nav.label}
                    classNames="w-full flex items-center justify-center px-4 py-2"
                    labelclassName="capitalize"
                    onClick={() => {
                      setNavContent((prev) =>
                        prev.map((tab) => {
                          if (tab.id === nav.id) {
                            setActiveTab(tab);
                            return { ...tab, isActive: true };
                          }
                          return { ...tab, isActive: false }; // or keep original state
                        })
                      );
                    }}
                  />
                </li>
              ))}
            </ul>
          </nav>
          <div className="bg-active-tab py-4 md:p-10 xl:p-20 rounded-lg md:rounded-3xl">
            {activeTab && (
              <Row className="flex-wrap justify-between space-y-8">
                <Col lg={6} className="px-4 lg:w-6/12">
                  <H3 color="text-gray-01" className="stn-h3 mb-4">
                    {activeTab?.content.header}
                  </H3>
                  <p className="text-gray-5 leading-8">
                    {activeTab?.content.description}
                  </p>
                  {/* <Button
                    label={activeTab?.content.buttonText}
                    link={activeTab?.href}
                    classNames="hidden! mt-4 flex w-fit text-white mt-4 md:mt-10 xl:mt-20 rounded-xl bg-white/13 hover:bg-white/20 border border-white px-6 py-2"
                    Icon={ArrowRight}
                    iconClassNames="origin-center -rotate-45 ml-2"
                  /> */}
                </Col>
                <Col lg={6} className="lg:w-6/12 flex justify-end px-4 ">
                  <Image
                    src={activeTab?.content.image}
                    width={500}
                    height={500}
                    alt={activeTab?.content.header}
                    className="w-full lg:w-auto rounded-md"
                  />
                </Col>
              </Row>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}

export default CaseStudy;

/* NOTES
[1] Padding (px-4 py-2) moved from the <li> onto the inner <Button> (2026-09-10). The Button
    is w-full inside the li, so with padding on the li the button's own hit area was inset from
    the pill's visible edges — clicks near the edge of the pill could miss it. Padding now lives
    on the Button itself so the whole visible pill is clickable. Same change applied identically
    in common/case-study/CaseStudy.tsx, sections/complexity-reduction/CaseStudyComplexity.tsx,
    and sections/procure-360/CaseStudy.tsx.
*/
