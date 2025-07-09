"use client";

import { useState } from "react";
import Button from "../../common/Button";
import { H2, H3 } from "../../containers/Header";
import Section from "../../containers/Section";
import Row from "../../containers/Row";
import { Col } from "../../containers/Col";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

type ContentType = {
  title: string;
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
  const { title, navs } = content;
  const [navContent, setNavContent] = useState(navs);
  const [activeTab, setActiveTab] = useState(navs.find((nav) => nav.isActive));
  // const
  return (
    <>
      <Section className="mcr-case-study-gradient py-6 md:py-12 ">
        <H2 color={"text-white"} className="capitalize text-center mb-5">
          {title}
        </H2>
        <div className="space-y-10">
          <nav className="flex justify-center mt-4">
            <ul className={`flex gap-2 ${className}`}>
              {navContent?.map((nav) => (
                <li
                  key={nav.id}
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-colors text-gray-01 ${
                    nav.isActive
                      ? "bg-nav-active border border-white"
                      : "bg-nav-item border border-white/12"
                  }`}
                >
                  <Button
                    label={nav.label}
                    classNames="flex items-center"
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
          <div className="bg-active-tab p-20 rounded-3xl">
            {activeTab && (
              <Row className="justify-between">
                <Col md={6} className="">
                  <H3 color="text-gray-01" className="stn-h3 mb-4">
                    {activeTab?.content.header}
                  </H3>
                  <p className="text-gray-5 leading-8">
                    {activeTab?.content.description}
                  </p>
                  <Button
                    label={activeTab?.content.buttonText}
                    link={activeTab?.href}
                    classNames="mt-4 flex w-fit text-white mt-20 rounded-xl bg-white/13 hover:bg-white/20 border border-white px-6 py-2"
                    Icon={ArrowRight}
                    iconClassNames="origin-center -rotate-45 ml-2"
                  />
                </Col>
                <Col md={6} className="flex justify-end">
                  <Image
                    src={activeTab?.content.image}
                    width={500}
                    height={500}
                    alt={activeTab?.content.header}
                    className="w-auto rounded-md"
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
