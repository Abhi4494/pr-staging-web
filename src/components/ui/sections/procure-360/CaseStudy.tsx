"use client";
import Image from "next/image";
import { useState } from "react";
import Section from "../../containers/Section";
import { H2, H3 } from "../../containers/Header";
import Row from "../../containers/Row";
import Button from "../../common/Button";
// import { ArrowRight } from "lucide-react";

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
          header: "Winning the Philippines Betaines Market",
          subDescription:
            "",
          description: [
            "A global personal-care manufacturer leveraged the Procure360 platform to gain clear visibility into the Philippines Betaines (CAPB) market. Analysis of 2021-2024 trade data showed the client captured a dominant 45% share of total imports—nearly double that of the nearest competitor—while securing the most competitive unit pricing from leading suppliers. The study also revealed key market dynamics: 30% Active Matter remains the industry standard, accounting for 65% of imports, followed by 35%. Additionally, a shift from flexibags to 200-kg drums improved shelf-life protection and storage efficiency. These insights drove a 30-35% gain in sourcing efficiency and strengthened the client’s negotiating position across the supply chain.",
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

/* NOTES
[1] Padding (px-4 py-2) moved from the <li> onto the inner <Button> (2026-09-10). The Button
    is w-full inside the li, so with padding on the li the button's own hit area was inset from
    the pill's visible edges — clicks near the edge of the pill could miss it. Padding now lives
    on the Button itself so the whole visible pill is clickable. This nav is currently hidden
    (`hidden` on the <nav>, line 44) since there's only one non-empty-label tab, but the fix was
    applied here too for consistency with the other 3 case-study components. Same change applied
    identically in common/case-study/CaseStudy.tsx, sections/complexity-reduction/CaseStudyComplexity.tsx,
    and sections/mcr/CaseStudy.tsx.
*/
