"use client";
import Image from "next/image";
import { useState } from "react";
import Section from "../../containers/Section";
import { H2, H3 } from "../../containers/Header";
import Row from "../../containers/Row";
import Button from "../../common/Button";
import { ArrowRight } from "lucide-react";

function CaseStudyProcure() {
  const contentData = {
    title: "Case Study",
    navs: [
      {
        id: 1,
        label: "",
        isActive: true,
        href: "",
        content: {
          header: "Mastering the Philippines Betaines Market through Data-Driven Sourcing",
          subDescription:
            "",
          description: [
            "In the complex landscape of personal-care manufacturing, visibility into competitor movement and pricing is often the difference between market leadership and stagnant growth. Recently, a leading global manufacturer utilized the Procure360 platform to conduct a comprehensive audit of the Betaines (CAPB) market in the Philippines. By analyzing trade data from 2021 to 2024, the study revealed that the client successfully captured a dominant 45% share of the total import volume, effectively doubling the reach of their nearest competitor. Beyond volume, the platform provided a critical 'price-check' against the broader market, validating that the client had secured the most competitive unit pricing from top-tier suppliers like Guangzhou Tinci in China.",
          ],
          image: "/mcr-images/case-study.webp",
          buttonText: "View More",
        },
      },
    ],
  };

  const { title, navs } = contentData;
    const [navContent, setNavContent] = useState(navs);
    const [activeTab, setActiveTab] = useState(navs.find((nav) => nav.isActive));

  return (
    <>
      <Section className={`bg-white py-6 md:py-12 mb-0`}>
      <H2 color="text-purple-1" className="capitalize text-center mb-5">
        {title}
      </H2>
      <div className="space-y-10">
        <nav className={` justify-center mt-4 hidden`}>
          <ul
            className={`flex flex-col w-full md:w-auto md:flex-row gap-2`}
          >
            {navContent.map(
              (nav) =>
                nav.label !== "" && (
                  <li
                    key={nav.id}
                    className={`cursor-pointer text-center px-4 py-2 rounded-lg transition-colors  ${
                      nav.isActive
                        ? "bg-purple-1 border border-transparent text-white"
                        : "bg-gray-1 border-1 border-gray-5 text-black"
                    }`}
                  >
                    <Button
                      label={nav.label}
                      classNames="w-full flex items-center justify-center"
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
            <Row className="flex flex-wrap xl:flex-nowrap justify-between w-full gap-8">
              {/* Left Content */}
              <div className="w-full xl:w-1/2 px-4">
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
                      className={`leading-8 text-base md:text-[17px] 2xl:text-lg mb-3`}
                      dangerouslySetInnerHTML={{ __html: para }}
                    >
                      {/* {para} */}
                    </p>
                  ))}

                {activeTab.href !== "" && (
                  <Button
                    label={activeTab.content.buttonText}
                    link={activeTab.href}
                    classNames="mt-4 flex w-fit text-purple-1 mt-4 md:mt-8 xl:mt-5 rounded-xl bg-white/13 hover:bg-purple-1 hover:text-white transition-all ease-in-out border border-purple-1 px-6 py-2"
                    Icon={ArrowRight}
                    iconClassNames="origin-center -rotate-45 ml-2"
                  />
                )}
              </div>

              {/* Right Image */}
              <div className="w-full xl:w-1/2 flex justify-center xl:justify-end px-4">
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
    </>
  );
}

export default CaseStudyProcure;
