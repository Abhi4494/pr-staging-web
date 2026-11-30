"use client";
import React, {
  createRef,
  RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import OurClients from "../homepage/OurClients";
import { data } from "./AboutUsPageData";
import AboutUsSec from "./AboutUsSec";
import Banner from "./Banner";
import NeedSolutions from "./NeedSolutions";
import OurCommitment from "./OurCommitment";
import ServiceWeOffer from "./ServiceWeOffer";
import StickyLinks from "./StickyLinks";
import WhyChoose from "./WhyChoose";
import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import { API_COUNTER_TYPE, SetState } from "@/types";
import WorkWithUs from "./WorkWithUs";

interface Tab {
  id: number;
  ref: RefObject<HTMLLIElement | null>;
  label: string;
  href: string;
}
interface Card {
  id: number;
  value: number;
  title: string;
  content: string;
}

interface Props extends API_COUNTER_TYPE {
  tabs: Tab[];
  cardData: Card[];
  activeTab: Tab | null;
  setActiveTab: SetState<Tab | null>;
  navContainerRef: RefObject<HTMLDivElement | null>;
  aboutUsRef: RefObject<HTMLDivElement | null>;
  ourCommitmentRef: RefObject<HTMLDivElement | null>;
  serviceWeOfferRef: RefObject<HTMLDivElement | null>;
  needSolutionsRef: RefObject<HTMLDivElement | null>;
  workWithUsRef: RefObject<HTMLDivElement | null>;
  whyChooseRef: RefObject<HTMLDivElement | null>;
  handleScrollIntoView: (tab: Tab) => void;
}

export const [AboutUsPropsProvider, useAboutUsProps] =
  createPropsContext<Props>();

function AboutUsContainer({
  counterValues,
  h1Text="Reliable Research for Real Procurement Decisions",
}: {
  counterValues: API_COUNTER_TYPE;
  h1Text?:string,
}) {
  const { stickyNavTabs, cardData } = data;
  const [activeTab, setActiveTab] = useState<Tab | null>(null);
  const [isHandleScrollClicked, setIsHandleScrollClicked] = useState(false);
  const tabsRefs = useRef(stickyNavTabs.map(() => createRef<HTMLLIElement>()));
  const sectionRefs = useRef(
    stickyNavTabs.map(() => createRef<HTMLDivElement>())
  );
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  const navTabs = stickyNavTabs.map((tab, index) => {
    return {
      ...tab,
      ref: tabsRefs.current[index],
    };
  });

  const scrollNavTabIntoView = (tab: Tab) => {
    const tabEl = navTabs.find((t) => t.id === tab.id)?.ref.current;
    if (!tabEl) return;

    const parent = tabEl.parentElement;
    if (!parent) return;

    const tabCenter = tabEl.offsetLeft + tabEl.offsetWidth / 2;
    const parentCenter = parent.offsetWidth / 2;
    // Scroll so that the tab's center aligns with the parent's center
    const scrollPos = tabCenter - parentCenter;

    // If the tab is hidden to the left
    parent.scrollTo({ left: scrollPos, behavior: "smooth" });
  };

  const handleScrollIntoView = (tab: Tab) => {
    setIsHandleScrollClicked(true);
    setActiveTab(tab);
    // Calculate the position of the target element
    const targetElement = sectionRefs.current[tab.id - 1]?.current;
    if (targetElement) {
      const elementTop =
        targetElement.getBoundingClientRect().top + window.scrollY; // Position relative to the top of the document
      const navHeight = navContainerRef.current?.clientHeight || 0;

      // Scroll to the position with offset
      window.scrollTo({
        top: elementTop - navHeight,
        behavior: "smooth",
      });
    }

    // Reset after ~600ms to allow IntersectionObserver to resume
    setTimeout(() => setIsHandleScrollClicked(false), 600);
  };

  // IntersectionObserver to detect active section
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    navTabs.forEach((tab, index) => {
      const section = sectionRefs.current[index]?.current;
      if (!section) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isHandleScrollClicked) {
              setActiveTab(tab);
              scrollNavTabIntoView(tab);
            }
          });
        },
        {
          root: null,
          rootMargin: "-50% 0px -50% 0px", // trigger when element crosses the middle of viewport
          threshold: 0,
        }
      );

      observer.observe(section);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <>
      <AboutUsPropsProvider
        {...{
          ...counterValues,
          ...{
            tabs: navTabs,
            cardData,
            activeTab,
            setActiveTab,
            handleScrollIntoView,
            navContainerRef,
            aboutUsRef: sectionRefs.current[0],
            ourCommitmentRef: sectionRefs.current[1],
            serviceWeOfferRef: sectionRefs.current[2],
            needSolutionsRef: sectionRefs.current[3],
            workWithUsRef: sectionRefs.current[4],
            whyChooseRef: sectionRefs.current[5],
          },
        }}
      >
        <Banner h1Text={h1Text} />
        <StickyLinks />
        <AboutUsSec />
        <OurCommitment />
        <ServiceWeOffer />
        <OurClients />
        <NeedSolutions />
        <WorkWithUs />
        <WhyChoose />
      </AboutUsPropsProvider>
    </>
  );
}

export default AboutUsContainer;
